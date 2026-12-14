/* Tiny async key-value store: IndexedDB first, localStorage fallback.
   Everything the app remembers (pairing database, parties, design image) lives here, on the device. */
(function () {
  const W = (window.WCP = window.WCP || {});
  const DB_NAME = "wine-cheese-planner";
  const STORE = "kv";
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function get(key) {
    const db = await open();
    if (db) {
      try {
        return await new Promise((res, rej) => {
          const r = db.transaction(STORE).objectStore(STORE).get(key);
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
        });
      } catch (e) {
        /* fall through */
      }
    }
    try {
      const raw = localStorage.getItem("wcp:" + key);
      return raw == null ? undefined : JSON.parse(raw);
    } catch (e) {
      return undefined;
    }
  }

  async function set(key, value) {
    const db = await open();
    if (db) {
      try {
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, "readwrite");
          tx.objectStore(STORE).put(value, key);
          tx.oncomplete = () => res();
          tx.onerror = () => rej(tx.error);
          tx.onabort = () => rej(tx.error);
        });
        return true;
      } catch (e) {
        /* fall through */
      }
    }
    try {
      localStorage.setItem("wcp:" + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn("Could not save", key, e);
      return false;
    }
  }

  async function del(key) {
    const db = await open();
    if (db) {
      try {
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, "readwrite");
          tx.objectStore(STORE).delete(key);
          tx.oncomplete = () => res();
          tx.onerror = () => rej(tx.error);
        });
      } catch (e) {
        /* ignore */
      }
    }
    try {
      localStorage.removeItem("wcp:" + key);
    } catch (e) {
      /* ignore */
    }
  }

  async function persist() {
    try {
      if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist();
    } catch (e) {
      /* ignore */
    }
    return false;
  }

  W.store = { get, set, del, persist };
})();
