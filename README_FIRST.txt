Pairing Party Planner - how to use this folder

Email systems block .js files, so every JavaScript file here has an extra ".txt" on the end
(for example js/app.js.txt and sw.js.txt). Remove that ".txt" from each of them before using the app.

Windows (PowerShell), run inside this folder:
  Get-ChildItem -Recurse -Filter *.js.txt | Rename-Item -NewName { $_.Name -replace '\.txt$','' }

Mac / Linux (Terminal), run inside this folder:
  find . -name "*.js.txt" -exec sh -c 'mv "$1" "${1%.txt}"' _ {} \;

After that you should have: index.html, sw.js, manifest.webmanifest, js/ (7 files ending in .js), and vendor/xlsx.full.min.js.

To try it: open index.html, or host the folder (GitHub Pages / Netlify).
