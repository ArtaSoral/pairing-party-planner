/*
 * Starter pairing database (compact text form).
 * It is expanded into rows at first launch and can be replaced at any time by
 * uploading an Excel workbook in the same format (see "Library" tab).
 *
 * Scores: 5 = classic / ideal, 4 = great, 3 = good.  Anything not listed = not recommended.
 * Order inside a list does not matter; the score does.
 */
window.SEED = {
  version: "starter-1",

  wines: `
Champagne (Brut) | Sparkling | Light | Dry | Toasty, crisp, fine bubbles
Prosecco | Sparkling | Light | Off-Dry | Fruity, soft bubbles, easy drinking
Cava | Sparkling | Light | Dry | Crisp, citrusy, mineral
Moscato d'Asti | Sparkling | Light | Sweet | Low-alcohol, peachy, lightly fizzy
Lambrusco | Sparkling | Medium | Off-Dry | Dark berry, savory, frizzante red
Sauvignon Blanc | White | Light | Dry | Grassy, zesty citrus, high acid
Pinot Grigio | White | Light | Dry | Clean, light, green apple
Albariño | White | Light | Dry | Salty, citrus and stone fruit
Grüner Veltliner | White | Light | Dry | Peppery, lime, white pepper
Dry Riesling | White | Light | Dry | Bright acid, lime and petrol, mineral
Off-Dry Riesling | White | Light | Off-Dry | Peach, apricot, balanced sweetness
Chenin Blanc | White | Medium | Off-Dry | Honeyed apple, quince, lively acid
Unoaked Chardonnay (Chablis) | White | Medium | Dry | Steely, citrus, mineral
Oaked Chardonnay | White | Full | Dry | Buttery, vanilla, baked apple
Viognier | White | Full | Dry | Floral, apricot, rich texture
Gewürztraminer | White | Medium | Off-Dry | Lychee, rose, spice
Dry Rosé | Rosé | Light | Dry | Strawberry, citrus, crisp
Beaujolais (Gamay) | Red | Light | Dry | Bright red fruit, juicy, low tannin
Pinot Noir | Red | Light | Dry | Cherry, earthy, silky
Sangiovese / Chianti | Red | Medium | Dry | Sour cherry, tomato leaf, savory
Merlot | Red | Medium | Dry | Plum, soft tannins
Grenache / Garnacha | Red | Medium | Dry | Ripe red fruit, warm spice
Tempranillo / Rioja | Red | Medium | Dry | Cherry, leather, vanilla
Zinfandel | Red | Full | Dry | Jammy, peppery, bold
Malbec | Red | Full | Dry | Blackberry, plum, cocoa
Syrah / Shiraz | Red | Full | Dry | Blackberry, pepper, smoky
Cabernet Sauvignon | Red | Full | Dry | Blackcurrant, firm tannins
Red Blend (Bordeaux-style) | Red | Full | Dry | Structured dark fruit and cedar
Nebbiolo / Barolo | Red | Full | Dry | Rose, tar, high tannin and acid
Fino / Manzanilla Sherry | Fortified | Light | Dry | Salty, nutty, almond, bone dry
Oloroso Sherry | Fortified | Full | Dry | Walnut, caramel, dried fruit
Ruby Port | Fortified | Full | Sweet | Dark berry, chocolate, sweet
Tawny Port | Fortified | Full | Sweet | Caramel, hazelnut, dried fig
Sauternes / Late Harvest | Dessert | Full | Sweet | Honey, apricot, botrytis
Pedro Ximénez Sherry | Dessert | Full | Very Sweet | Raisin, molasses, fig
`,

  cheeses: `
Fresh Chèvre | Goat | Fresh | Mild | France | Tangy, creamy, spreadable
Burrata | Cow | Fresh | Mild | Italy | Milky, creamy center
Fresh Mozzarella | Cow | Fresh | Mild | Italy | Milky, springy, clean
Feta | Sheep | Fresh | Medium | Greece | Briny, tangy, crumbly
Boursin-style Herbed Cheese | Cow | Fresh | Mild | France | Garlic and herb spread
Brie | Cow | Bloomy | Mild | France | Buttery, mushroomy rind
Camembert | Cow | Bloomy | Medium | France | Earthy, rich, more pungent than Brie
Triple Cream (Brillat-Savarin) | Cow | Bloomy | Mild | France | Decadent, buttery, lactic
Humboldt Fog | Goat | Bloomy | Medium | USA | Lemony, ash line, creamy
Époisses | Cow | Washed Rind | Strong | France | Pungent, spoonable, meaty
Taleggio | Cow | Washed Rind | Medium | Italy | Fruity, tangy, soft
Havarti | Cow | Semi-soft | Mild | Denmark | Buttery, mild, smooth
Fontina | Cow | Semi-soft | Medium | Italy | Nutty, earthy, melts well
Young Gouda | Cow | Semi-hard | Mild | Netherlands | Sweet, buttery, caramel
Raclette | Cow | Semi-soft | Medium | Switzerland | Pungent, creamy, great melted
Jarlsberg | Cow | Semi-hard | Mild | Norway | Sweet, nutty, mild
Gruyère | Cow | Hard | Medium | Switzerland | Nutty, savory, brown butter
Comté | Cow | Hard | Medium | France | Toasty, hazelnut, fruity
Emmental | Cow | Semi-hard | Mild | Switzerland | Mild, nutty, holey
Mild Cheddar | Cow | Semi-hard | Mild | USA | Creamy, mild, approachable
Aged Sharp Cheddar | Cow | Hard | Strong | England | Sharp, crystalline, bold
Smoked Gouda | Cow | Semi-hard | Medium | Netherlands | Smoky, creamy
Aged Gouda | Cow | Hard | Strong | Netherlands | Butterscotch, crunchy crystals
Manchego | Sheep | Semi-hard | Medium | Spain | Nutty, grassy, slightly tangy
Pecorino Toscano | Sheep | Semi-hard | Medium | Italy | Mild, nutty, sweet
Pecorino Romano | Sheep | Hard | Strong | Italy | Salty, sharp, tangy
Parmigiano-Reggiano | Cow | Hard | Strong | Italy | Nutty, salty, crystalline
Grana Padano | Cow | Hard | Medium | Italy | Milder, sweeter than Parmigiano
Asiago | Cow | Semi-hard | Medium | Italy | Sweet, nutty, tangy when aged
Provolone | Cow | Semi-hard | Medium | Italy | Smooth, mildly sharp
Piave Vecchio | Cow | Hard | Medium | Italy | Caramel, sweet, nutty
Mimolette | Cow | Hard | Medium | France | Orange, nutty, butterscotch
Ossau-Iraty | Sheep | Semi-hard | Medium | France | Nutty, sweet, grassy
Drunken Goat | Goat | Semi-soft | Medium | Spain | Wine-soaked rind, mild, fruity
Aged Goat Gouda | Goat | Hard | Medium | Netherlands | Caramel, sweet, nutty
Aged Chèvre (Crottin) | Goat | Semi-soft | Medium | France | Earthy, tangy, firmer
Roquefort | Sheep | Blue | Strong | France | Salty, tangy, sharp, creamy
Gorgonzola Dolce | Cow | Blue | Medium | Italy | Creamy, sweet, mild blue
Gorgonzola Piccante | Cow | Blue | Strong | Italy | Firmer, spicy, bold
Stilton | Cow | Blue | Strong | England | Rich, savory, crumbly
Maytag Blue | Cow | Blue | Strong | USA | Tangy, peppery, creamy
Cambozola | Cow | Blue | Mild | Germany | Brie meets blue, very mild
Appenzeller | Cow | Semi-hard | Medium | Switzerland | Fruity, herbal brine, pungent
Double Gloucester | Cow | Semi-hard | Medium | England | Mellow, tangy, orange
Wensleydale with Cranberries | Cow | Semi-hard | Mild | England | Crumbly, honeyed, fruity
`,

  condiments: `
Fig Jam | Preserve | Sweet, deep, jammy
Apricot Preserves | Preserve | Bright, sweet-tart
Cherry Preserves | Preserve | Tart, fruity
Orange Marmalade | Preserve | Bittersweet citrus
Quince Paste (Membrillo) | Preserve | Firm, floral, sliceable
Tomato Jam | Savory Jam | Sweet, tangy, smoky
Caramelized Onion Jam | Savory Jam | Sweet, jammy, savory
Pepper Jelly | Savory Jam | Sweet heat
Mango Chutney | Savory Jam | Sweet, spiced, tangy
Honey | Honey | Floral, pure sweetness
Hot Honey | Honey | Sweet with chili kick
Truffle Honey | Honey | Earthy, luxurious
Honeycomb | Honey | Waxy, floral, textural
Balsamic Glaze | Savory | Syrupy, tangy
Whole Grain Mustard | Savory | Tangy, grainy, sharp
Dijon Mustard | Savory | Smooth, sharp
Cornichons | Pickled | Crunchy, briny, tart
Pickled Red Onions | Pickled | Bright, tangy, crunchy
Castelvetrano Olives | Olives & Brine | Buttery, mild, green
Kalamata Olives | Olives & Brine | Rich, fruity, briny
Olive Tapenade | Olives & Brine | Salty, savory, spreadable
Marinated Artichokes | Olives & Brine | Tender, lemony, herby
Piquillo Peppers | Olives & Brine | Sweet, smoky, tender
Sun-Dried Tomatoes | Olives & Brine | Concentrated, sweet-tangy
Basil Pesto | Savory | Herby, garlicky, rich
Olive Oil & Flaky Salt | Savory | Fruity oil, crunchy salt
Fresh Grapes | Fresh Fruit | Juicy, fresh, sweet-tart
Fresh Figs | Fresh Fruit | Jammy, honeyed
Fresh Berries | Fresh Fruit | Juicy, bright
Apple Slices | Fresh Fruit | Crisp, tart-sweet
Pear Slices | Fresh Fruit | Juicy, soft, floral
Dried Apricots | Dried Fruit | Chewy, tangy
Dried Figs | Dried Fruit | Chewy, caramelly
Dried Cranberries | Dried Fruit | Chewy, tart
Medjool Dates | Dried Fruit | Caramel, sticky, rich
Marcona Almonds | Nuts | Buttery, salted, tender
Candied Pecans | Nuts | Sweet, crunchy, spiced
Roasted Walnuts | Nuts | Toasty, slightly bitter
Pistachios | Nuts | Green, salty, sweet
Dark Chocolate | Sweet | Bitter, rich, 70% cacao
Dried Figs + Honey | Combo | Chewy fruit with floral sweetness
Olive Oil + Basil | Savory | Fruity oil with fresh basil
Arrabbiata Sauce | Savory | Tomato sauce with chili heat
Mango Peach Jam | Preserve | Tropical, sweet-tart
`,

  wineCheese: `
Champagne (Brut) :: Triple Cream (Brillat-Savarin):5, Brie:5, Parmigiano-Reggiano:5, Camembert:4, Comté:4, Gruyère:4, Fresh Chèvre:4, Aged Gouda:4, Boursin-style Herbed Cheese:4, Humboldt Fog:4, Emmental:3, Burrata:3
Prosecco :: Burrata:5, Grana Padano:5, Fresh Mozzarella:4, Parmigiano-Reggiano:4, Asiago:4, Fresh Chèvre:4, Brie:4, Provolone:4, Boursin-style Herbed Cheese:4, Havarti:3, Feta:3, Wensleydale with Cranberries:3
Cava :: Manchego:5, Drunken Goat:4, Brie:4, Camembert:4, Comté:4, Fresh Chèvre:4, Triple Cream (Brillat-Savarin):4, Ossau-Iraty:4, Pecorino Toscano:3, Feta:3, Havarti:3
Moscato d'Asti :: Gorgonzola Dolce:5, Cambozola:4, Brie:4, Triple Cream (Brillat-Savarin):4, Roquefort:4, Stilton:4, Wensleydale with Cranberries:4, Fresh Chèvre:3, Burrata:3
Lambrusco :: Parmigiano-Reggiano:5, Grana Padano:5, Provolone:4, Asiago:4, Gorgonzola Dolce:4, Taleggio:4, Piave Vecchio:4, Pecorino Toscano:4, Fontina:4, Fresh Mozzarella:3, Burrata:3
Sauvignon Blanc :: Fresh Chèvre:5, Feta:5, Aged Chèvre (Crottin):5, Humboldt Fog:4, Boursin-style Herbed Cheese:4, Fresh Mozzarella:4, Havarti:4, Ossau-Iraty:3, Brie:3, Aged Goat Gouda:3, Burrata:3
Pinot Grigio :: Fresh Mozzarella:5, Burrata:4, Feta:4, Fresh Chèvre:4, Havarti:4, Asiago:4, Grana Padano:4, Provolone:4, Jarlsberg:4, Boursin-style Herbed Cheese:4
Albariño :: Fresh Chèvre:5, Feta:4, Manchego:4, Havarti:4, Boursin-style Herbed Cheese:4, Burrata:4, Fresh Mozzarella:4, Ossau-Iraty:3, Jarlsberg:3, Brie:3
Grüner Veltliner :: Fresh Chèvre:5, Gruyère:4, Emmental:4, Jarlsberg:4, Havarti:4, Appenzeller:4, Comté:4, Feta:4, Raclette:4, Boursin-style Herbed Cheese:4
Dry Riesling :: Appenzeller:5, Gruyère:4, Comté:4, Raclette:4, Havarti:4, Fresh Chèvre:4, Emmental:4, Taleggio:4, Smoked Gouda:4, Feta:3, Époisses:3
Off-Dry Riesling :: Gorgonzola Dolce:4, Stilton:4, Roquefort:4, Smoked Gouda:4, Époisses:4, Taleggio:4, Appenzeller:4, Wensleydale with Cranberries:4, Aged Gouda:4, Cambozola:4, Brie:4, Gruyère:4, Havarti:3, Camembert:3
Chenin Blanc :: Fresh Chèvre:5, Aged Chèvre (Crottin):5, Brie:4, Camembert:4, Comté:4, Gruyère:4, Humboldt Fog:4, Triple Cream (Brillat-Savarin):4, Ossau-Iraty:4, Roquefort:3, Taleggio:3
Unoaked Chardonnay (Chablis) :: Triple Cream (Brillat-Savarin):5, Comté:5, Époisses:5, Fresh Chèvre:4, Brie:4, Camembert:4, Gruyère:4, Emmental:4, Burrata:4, Havarti:4, Jarlsberg:4, Boursin-style Herbed Cheese:3, Mild Cheddar:3, Young Gouda:3
Oaked Chardonnay :: Brie:5, Triple Cream (Brillat-Savarin):5, Gruyère:5, Comté:5, Camembert:4, Young Gouda:4, Havarti:4, Mild Cheddar:4, Smoked Gouda:4, Fontina:4, Raclette:4, Double Gloucester:4, Jarlsberg:3, Piave Vecchio:3, Taleggio:3
Viognier :: Brie:4, Triple Cream (Brillat-Savarin):4, Fontina:4, Havarti:4, Taleggio:4, Comté:4, Gruyère:4, Humboldt Fog:4, Camembert:4, Fresh Chèvre:3, Mild Cheddar:3
Gewürztraminer :: Époisses:5, Taleggio:5, Appenzeller:4, Raclette:4, Roquefort:4, Gorgonzola Dolce:4, Smoked Gouda:4, Cambozola:4, Camembert:4, Aged Gouda:4, Gruyère:3
Dry Rosé :: Fresh Chèvre:5, Feta:5, Brie:4, Fresh Mozzarella:4, Burrata:4, Havarti:4, Camembert:4, Humboldt Fog:4, Manchego:4, Boursin-style Herbed Cheese:4, Aged Chèvre (Crottin):4, Jarlsberg:3, Mild Cheddar:3
Beaujolais (Gamay) :: Brie:4, Camembert:4, Gruyère:4, Fresh Chèvre:4, Havarti:4, Comté:4, Raclette:4, Emmental:4, Mild Cheddar:4, Fontina:4, Aged Chèvre (Crottin):4, Humboldt Fog:4, Jarlsberg:4, Double Gloucester:4, Taleggio:3, Boursin-style Herbed Cheese:3
Pinot Noir :: Brie:5, Camembert:5, Gruyère:5, Comté:5, Époisses:5, Fontina:4, Taleggio:4, Humboldt Fog:4, Triple Cream (Brillat-Savarin):4, Raclette:4, Ossau-Iraty:4, Piave Vecchio:4, Emmental:3, Aged Gouda:3, Parmigiano-Reggiano:3, Fresh Chèvre:3, Aged Chèvre (Crottin):3, Mild Cheddar:3, Drunken Goat:3, Double Gloucester:3
Sangiovese / Chianti :: Parmigiano-Reggiano:5, Pecorino Toscano:5, Grana Padano:5, Piave Vecchio:5, Provolone:4, Asiago:4, Fontina:4, Taleggio:4, Pecorino Romano:4, Manchego:4, Aged Gouda:4, Fresh Mozzarella:3, Burrata:3, Gorgonzola Piccante:3, Mild Cheddar:3
Merlot :: Aged Gouda:5, Young Gouda:4, Smoked Gouda:4, Aged Sharp Cheddar:4, Gruyère:4, Havarti:4, Fontina:4, Manchego:4, Provolone:4, Brie:4, Comté:4, Mild Cheddar:4, Double Gloucester:4, Jarlsberg:3
Grenache / Garnacha :: Manchego:5, Drunken Goat:5, Pecorino Toscano:4, Aged Goat Gouda:4, Ossau-Iraty:4, Mimolette:4, Aged Gouda:4, Smoked Gouda:4, Comté:4, Piave Vecchio:4, Provolone:3, Gruyère:3, Humboldt Fog:3
Tempranillo / Rioja :: Manchego:5, Drunken Goat:5, Ossau-Iraty:5, Aged Gouda:4, Aged Sharp Cheddar:4, Mimolette:4, Pecorino Toscano:4, Smoked Gouda:4, Comté:4, Piave Vecchio:4, Gruyère:4, Parmigiano-Reggiano:4, Aged Goat Gouda:4, Provolone:3
Zinfandel :: Aged Sharp Cheddar:5, Smoked Gouda:5, Aged Gouda:5, Provolone:4, Pecorino Romano:4, Parmigiano-Reggiano:4, Manchego:4, Mimolette:4, Asiago:4, Pecorino Toscano:4, Drunken Goat:4, Gorgonzola Piccante:3, Maytag Blue:3, Raclette:3
Malbec :: Aged Sharp Cheddar:5, Aged Gouda:5, Smoked Gouda:5, Provolone:5, Manchego:4, Pecorino Romano:4, Parmigiano-Reggiano:4, Mimolette:4, Aged Goat Gouda:4, Drunken Goat:4, Asiago:4, Piave Vecchio:4, Gruyère:3, Gorgonzola Piccante:3
Syrah / Shiraz :: Aged Sharp Cheddar:5, Smoked Gouda:5, Aged Gouda:4, Pecorino Romano:4, Manchego:4, Parmigiano-Reggiano:4, Provolone:4, Mimolette:4, Drunken Goat:4, Gorgonzola Piccante:3, Maytag Blue:3, Stilton:3, Raclette:3
Cabernet Sauvignon :: Aged Sharp Cheddar:5, Aged Gouda:5, Smoked Gouda:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Mimolette:4, Comté:4, Gruyère:4, Manchego:4, Provolone:4, Piave Vecchio:4, Aged Goat Gouda:4, Asiago:4, Stilton:3, Gorgonzola Piccante:3
Red Blend (Bordeaux-style) :: Aged Sharp Cheddar:5, Aged Gouda:5, Smoked Gouda:4, Gruyère:4, Comté:4, Manchego:4, Parmigiano-Reggiano:4, Mimolette:4, Provolone:4, Ossau-Iraty:4, Piave Vecchio:4, Brie:3, Stilton:3, Havarti:3, Double Gloucester:3
Nebbiolo / Barolo :: Parmigiano-Reggiano:5, Piave Vecchio:5, Taleggio:5, Fontina:5, Grana Padano:4, Pecorino Toscano:4, Pecorino Romano:4, Asiago:4, Gorgonzola Piccante:4, Aged Gouda:4, Comté:4, Provolone:3, Mimolette:3
Fino / Manzanilla Sherry :: Manchego:5, Ossau-Iraty:4, Fresh Chèvre:4, Feta:4, Drunken Goat:4, Pecorino Toscano:4, Parmigiano-Reggiano:4, Comté:4, Aged Goat Gouda:3, Gruyère:3, Mimolette:3
Oloroso Sherry :: Aged Gouda:5, Manchego:5, Parmigiano-Reggiano:5, Comté:4, Pecorino Romano:4, Aged Sharp Cheddar:4, Stilton:4, Mimolette:4, Roquefort:4, Smoked Gouda:4, Piave Vecchio:4, Gruyère:4
Ruby Port :: Stilton:5, Gorgonzola Piccante:5, Maytag Blue:5, Aged Sharp Cheddar:5, Roquefort:4, Aged Gouda:4, Gorgonzola Dolce:4, Smoked Gouda:4, Mimolette:4, Cambozola:3, Pecorino Romano:3
Tawny Port :: Aged Gouda:5, Stilton:5, Aged Sharp Cheddar:5, Parmigiano-Reggiano:5, Mimolette:5, Manchego:4, Gorgonzola Dolce:4, Roquefort:4, Maytag Blue:4, Comté:4, Piave Vecchio:4, Smoked Gouda:4, Aged Goat Gouda:4
Sauternes / Late Harvest :: Roquefort:5, Gorgonzola Dolce:5, Stilton:4, Maytag Blue:4, Cambozola:4, Brie:4, Triple Cream (Brillat-Savarin):4, Comté:4, Époisses:4, Gorgonzola Piccante:4, Aged Gouda:3, Ossau-Iraty:3, Gruyère:3
Pedro Ximénez Sherry :: Roquefort:5, Aged Gouda:5, Gorgonzola Piccante:5, Stilton:4, Manchego:4, Parmigiano-Reggiano:4, Maytag Blue:4, Aged Sharp Cheddar:4, Pecorino Romano:4, Mimolette:4, Aged Goat Gouda:4
`,

  cheeseCondiment: `
Fresh Chèvre :: Honey:5, Fig Jam:4, Fresh Berries:4, Candied Pecans:4, Dried Apricots:4, Honeycomb:4, Orange Marmalade:3, Olive Oil & Flaky Salt:3, Mango Peach Jam:4
Burrata :: Olive Oil & Flaky Salt:5, Basil Pesto:5, Balsamic Glaze:5, Sun-Dried Tomatoes:4, Castelvetrano Olives:4, Hot Honey:4, Fresh Figs:3, Olive Oil + Basil:5
Fresh Mozzarella :: Basil Pesto:5, Balsamic Glaze:5, Sun-Dried Tomatoes:4, Castelvetrano Olives:4, Olive Oil & Flaky Salt:4, Marinated Artichokes:4, Olive Tapenade:3, Olive Oil + Basil:5, Arrabbiata Sauce:4
Feta :: Kalamata Olives:5, Honey:5, Olive Oil & Flaky Salt:4, Marinated Artichokes:4, Piquillo Peppers:4, Sun-Dried Tomatoes:4, Pickled Red Onions:4, Olive Tapenade:4, Hot Honey:4
Boursin-style Herbed Cheese :: Pepper Jelly:5, Cornichons:4, Piquillo Peppers:4, Sun-Dried Tomatoes:4, Castelvetrano Olives:4, Fig Jam:3, Marcona Almonds:3
Brie :: Fig Jam:5, Apricot Preserves:5, Candied Pecans:5, Honey:4, Fresh Grapes:4, Roasted Walnuts:4, Apple Slices:4, Pear Slices:4, Cherry Preserves:4, Truffle Honey:4, Fresh Berries:3, Dried Cranberries:3, Honeycomb:3, Mango Peach Jam:4, Dried Figs + Honey:4
Camembert :: Apple Slices:5, Cherry Preserves:4, Fig Jam:4, Roasted Walnuts:4, Honey:4, Caramelized Onion Jam:4, Pear Slices:4, Fresh Grapes:4, Cornichons:3
Triple Cream (Brillat-Savarin) :: Fresh Berries:5, Honey:5, Truffle Honey:5, Fig Jam:4, Marcona Almonds:4, Pistachios:4, Cherry Preserves:4, Dried Apricots:3
Humboldt Fog :: Honey:5, Fig Jam:4, Fresh Berries:4, Marcona Almonds:4, Candied Pecans:4, Pear Slices:4, Apricot Preserves:4, Dried Apricots:3
Époisses :: Fig Jam:4, Dried Figs:4, Pear Slices:4, Cornichons:4, Roasted Walnuts:4, Caramelized Onion Jam:4, Whole Grain Mustard:3, Honey:3
Taleggio :: Pear Slices:5, Truffle Honey:5, Fig Jam:4, Honey:4, Roasted Walnuts:4, Caramelized Onion Jam:4, Apple Slices:4, Whole Grain Mustard:3, Balsamic Glaze:3
Havarti :: Cornichons:4, Dijon Mustard:4, Apple Slices:4, Pear Slices:4, Fresh Grapes:4, Pepper Jelly:4, Whole Grain Mustard:4, Pickled Red Onions:3, Roasted Walnuts:3, Olive Oil + Basil:5, Arrabbiata Sauce:4, Mango Peach Jam:5
Fontina :: Truffle Honey:5, Caramelized Onion Jam:5, Honey:4, Pear Slices:4, Roasted Walnuts:4, Fig Jam:4, Apple Slices:3, Whole Grain Mustard:3
Young Gouda :: Whole Grain Mustard:5, Apple Slices:4, Pear Slices:4, Fresh Grapes:4, Dried Apricots:4, Roasted Walnuts:4, Pepper Jelly:4, Cornichons:3, Candied Pecans:3
Raclette :: Cornichons:5, Pickled Red Onions:5, Whole Grain Mustard:4, Dijon Mustard:4, Caramelized Onion Jam:4, Fresh Grapes:3, Roasted Walnuts:3, Pear Slices:3
Jarlsberg :: Apple Slices:5, Pear Slices:4, Whole Grain Mustard:4, Fresh Grapes:4, Roasted Walnuts:4, Cornichons:4, Dried Cranberries:3, Pepper Jelly:3
Gruyère :: Caramelized Onion Jam:5, Cornichons:5, Roasted Walnuts:5, Whole Grain Mustard:4, Apple Slices:4, Pear Slices:4, Fig Jam:4, Dried Figs:4, Honey:3, Dried Figs + Honey:4
Comté :: Roasted Walnuts:5, Apricot Preserves:4, Fig Jam:4, Apple Slices:4, Pear Slices:4, Honey:4, Dried Apricots:4, Caramelized Onion Jam:4, Whole Grain Mustard:3, Dried Figs + Honey:4
Emmental :: Cornichons:5, Dijon Mustard:4, Whole Grain Mustard:4, Apple Slices:4, Fresh Grapes:4, Pear Slices:3, Roasted Walnuts:3, Pickled Red Onions:3
Mild Cheddar :: Apple Slices:5, Pepper Jelly:4, Whole Grain Mustard:4, Fresh Grapes:4, Tomato Jam:4, Mango Chutney:4, Cornichons:3, Dijon Mustard:3, Candied Pecans:3, Arrabbiata Sauce:4, Mango Peach Jam:4
Aged Sharp Cheddar :: Apple Slices:5, Mango Chutney:5, Caramelized Onion Jam:5, Whole Grain Mustard:4, Fig Jam:4, Candied Pecans:4, Tomato Jam:4, Pepper Jelly:4, Pickled Red Onions:4, Dried Figs:3, Dark Chocolate:3, Dried Figs + Honey:5
Smoked Gouda :: Pepper Jelly:5, Apricot Preserves:4, Dried Apricots:4, Apple Slices:4, Whole Grain Mustard:4, Candied Pecans:4, Tomato Jam:4, Caramelized Onion Jam:4, Cherry Preserves:3, Pickled Red Onions:3
Aged Gouda :: Medjool Dates:5, Candied Pecans:5, Fig Jam:4, Dried Figs:4, Dark Chocolate:4, Whole Grain Mustard:4, Roasted Walnuts:4, Caramelized Onion Jam:4, Honey:3, Cherry Preserves:3, Dried Apricots:3, Dried Figs + Honey:4
Manchego :: Quince Paste (Membrillo):5, Marcona Almonds:5, Honey:4, Fig Jam:4, Castelvetrano Olives:4, Piquillo Peppers:4, Medjool Dates:4, Dried Apricots:3, Cherry Preserves:3, Fresh Figs:3, Dried Figs + Honey:4
Pecorino Toscano :: Honey:5, Truffle Honey:5, Pear Slices:4, Fig Jam:4, Roasted Walnuts:4, Fresh Figs:4, Balsamic Glaze:4, Olive Oil & Flaky Salt:3, Marinated Artichokes:3
Pecorino Romano :: Honey:5, Hot Honey:4, Balsamic Glaze:4, Castelvetrano Olives:4, Marinated Artichokes:4, Fresh Figs:3, Sun-Dried Tomatoes:3, Medjool Dates:3, Pear Slices:3
Parmigiano-Reggiano :: Balsamic Glaze:5, Honey:5, Truffle Honey:4, Fresh Figs:4, Pear Slices:4, Roasted Walnuts:4, Medjool Dates:4, Marcona Almonds:3, Fig Jam:3, Marinated Artichokes:3
Grana Padano :: Balsamic Glaze:5, Honey:4, Pear Slices:4, Fresh Figs:4, Roasted Walnuts:4, Marinated Artichokes:3, Sun-Dried Tomatoes:3, Castelvetrano Olives:3
Asiago :: Fig Jam:4, Honey:4, Pear Slices:4, Sun-Dried Tomatoes:4, Marinated Artichokes:4, Olive Tapenade:4, Balsamic Glaze:4, Roasted Walnuts:3, Apple Slices:3, Pepper Jelly:3, Mango Peach Jam:5
Provolone :: Marinated Artichokes:5, Sun-Dried Tomatoes:4, Castelvetrano Olives:4, Kalamata Olives:4, Olive Tapenade:4, Balsamic Glaze:4, Tomato Jam:4, Fig Jam:3, Pickled Red Onions:3, Honey:3, Arrabbiata Sauce:4
Piave Vecchio :: Honey:5, Pear Slices:5, Fig Jam:4, Roasted Walnuts:4, Balsamic Glaze:4, Truffle Honey:4, Apple Slices:3, Medjool Dates:3
Mimolette :: Dried Apricots:4, Apple Slices:4, Whole Grain Mustard:4, Candied Pecans:4, Dark Chocolate:4, Medjool Dates:4, Fig Jam:4, Caramelized Onion Jam:4, Pear Slices:3
Ossau-Iraty :: Cherry Preserves:5, Quince Paste (Membrillo):4, Fig Jam:4, Roasted Walnuts:4, Honey:4, Marcona Almonds:4, Dried Figs:3, Piquillo Peppers:3, Medjool Dates:3
Drunken Goat :: Quince Paste (Membrillo):5, Marcona Almonds:5, Fig Jam:4, Honey:4, Roasted Walnuts:4, Medjool Dates:4, Dried Apricots:3, Cherry Preserves:3
Aged Goat Gouda :: Candied Pecans:5, Fig Jam:4, Dried Apricots:4, Honey:4, Cherry Preserves:4, Medjool Dates:4, Roasted Walnuts:4, Dark Chocolate:3
Aged Chèvre (Crottin) :: Honey:5, Fig Jam:4, Roasted Walnuts:4, Fresh Berries:4, Pear Slices:4, Candied Pecans:4, Orange Marmalade:3, Olive Oil & Flaky Salt:3
Roquefort :: Honey:5, Fresh Figs:5, Roasted Walnuts:5, Pear Slices:4, Medjool Dates:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Honeycomb:4, Dark Chocolate:3
Gorgonzola Dolce :: Honey:5, Pear Slices:5, Roasted Walnuts:4, Fig Jam:4, Fresh Figs:4, Candied Pecans:4, Fresh Grapes:4, Balsamic Glaze:4, Honeycomb:4, Truffle Honey:3, Dried Cranberries:3
Gorgonzola Piccante :: Honey:5, Fresh Figs:4, Pear Slices:4, Dark Chocolate:4, Balsamic Glaze:4, Roasted Walnuts:4, Medjool Dates:4, Fig Jam:4, Dried Figs:4
Stilton :: Pear Slices:5, Roasted Walnuts:5, Honey:4, Dried Figs:4, Dark Chocolate:4, Medjool Dates:4, Fig Jam:4, Fresh Grapes:3, Cherry Preserves:3, Apple Slices:3
Maytag Blue :: Honey:5, Candied Pecans:5, Pear Slices:4, Roasted Walnuts:4, Fig Jam:4, Dried Cranberries:4, Dark Chocolate:4, Fresh Grapes:4, Hot Honey:4, Apple Slices:4
Cambozola :: Pear Slices:5, Honey:4, Candied Pecans:4, Fig Jam:4, Fresh Grapes:4, Roasted Walnuts:4, Apple Slices:4, Cherry Preserves:3
Appenzeller :: Cornichons:5, Whole Grain Mustard:4, Pickled Red Onions:4, Apple Slices:4, Roasted Walnuts:4, Caramelized Onion Jam:4, Pear Slices:3, Dijon Mustard:3
Double Gloucester :: Mango Chutney:4, Whole Grain Mustard:4, Apple Slices:4, Pickled Red Onions:4, Fresh Grapes:4, Cornichons:4, Tomato Jam:3
Wensleydale with Cranberries :: Apple Slices:4, Pear Slices:4, Honey:4, Roasted Walnuts:4, Fresh Grapes:4, Candied Pecans:4, Fig Jam:3, Apricot Preserves:3
`,

  wineCondiment: `
Champagne (Brut) :: Marcona Almonds:5, Truffle Honey:4, Fresh Berries:4, Pistachios:4, Castelvetrano Olives:4, Apple Slices:4, Honey:3, Fresh Grapes:3, Pear Slices:3
Prosecco :: Fresh Berries:4, Pear Slices:4, Apple Slices:4, Marcona Almonds:4, Castelvetrano Olives:4, Honey:3, Basil Pesto:3, Fresh Figs:3, Balsamic Glaze:3, Pistachios:3, Olive Oil + Basil:3
Cava :: Marcona Almonds:5, Quince Paste (Membrillo):4, Piquillo Peppers:4, Castelvetrano Olives:4, Honey:3, Dried Apricots:3, Fig Jam:3, Olive Tapenade:3
Moscato d'Asti :: Fresh Berries:5, Honey:4, Dried Apricots:4, Pear Slices:4, Apricot Preserves:4, Candied Pecans:3, Fresh Figs:3, Orange Marmalade:3
Lambrusco :: Balsamic Glaze:5, Fig Jam:4, Cherry Preserves:4, Tomato Jam:4, Honey:3, Sun-Dried Tomatoes:3, Castelvetrano Olives:3, Marinated Artichokes:3, Fresh Figs:3, Pear Slices:3
Sauvignon Blanc :: Castelvetrano Olives:4, Marinated Artichokes:4, Apple Slices:4, Basil Pesto:4, Cornichons:4, Honey:3, Olive Oil & Flaky Salt:3, Pickled Red Onions:3, Orange Marmalade:3, Fresh Grapes:3, Olive Oil + Basil:4, Arrabbiata Sauce:4
Pinot Grigio :: Castelvetrano Olives:4, Marinated Artichokes:4, Apple Slices:4, Pear Slices:4, Basil Pesto:4, Sun-Dried Tomatoes:3, Fresh Grapes:3, Cornichons:3, Honey:3, Olive Oil + Basil:4
Albariño :: Castelvetrano Olives:5, Piquillo Peppers:4, Marcona Almonds:4, Marinated Artichokes:4, Honey:3, Apple Slices:3, Olive Tapenade:3, Pickled Red Onions:3
Grüner Veltliner :: Cornichons:5, Whole Grain Mustard:4, Pickled Red Onions:4, Apple Slices:4, Marinated Artichokes:4, Roasted Walnuts:3, Castelvetrano Olives:3
Dry Riesling :: Apple Slices:4, Pear Slices:4, Whole Grain Mustard:4, Cornichons:4, Apricot Preserves:4, Dried Apricots:3, Honey:3, Roasted Walnuts:3
Off-Dry Riesling :: Apricot Preserves:5, Honey:4, Pear Slices:4, Dried Apricots:4, Hot Honey:4, Mango Chutney:4, Orange Marmalade:4, Apple Slices:4, Candied Pecans:3, Fresh Berries:3, Mango Peach Jam:4
Chenin Blanc :: Honey:4, Apricot Preserves:4, Pear Slices:4, Apple Slices:4, Roasted Walnuts:4, Dried Apricots:3, Marcona Almonds:3, Orange Marmalade:3
Unoaked Chardonnay (Chablis) :: Apple Slices:4, Pear Slices:4, Roasted Walnuts:3, Marcona Almonds:3, Cornichons:3, Honey:3, Fresh Grapes:3, Castelvetrano Olives:3, Marinated Artichokes:3
Oaked Chardonnay :: Roasted Walnuts:4, Pear Slices:4, Apple Slices:4, Caramelized Onion Jam:4, Candied Pecans:4, Marcona Almonds:4, Truffle Honey:4, Honey:3, Dried Apricots:3, Apricot Preserves:3
Viognier :: Apricot Preserves:5, Dried Apricots:4, Honey:4, Pear Slices:4, Mango Chutney:4, Orange Marmalade:3, Candied Pecans:3, Marcona Almonds:3, Fresh Figs:3
Gewürztraminer :: Mango Chutney:5, Apricot Preserves:4, Pear Slices:4, Dried Apricots:4, Hot Honey:4, Pepper Jelly:4, Orange Marmalade:3, Pistachios:3
Dry Rosé :: Castelvetrano Olives:4, Fresh Berries:4, Piquillo Peppers:4, Honey:3, Olive Tapenade:3, Marcona Almonds:3, Basil Pesto:3, Sun-Dried Tomatoes:3, Fresh Figs:3, Pickled Red Onions:3
Beaujolais (Gamay) :: Cherry Preserves:4, Cornichons:4, Fresh Grapes:4, Fig Jam:3, Apple Slices:3, Pear Slices:3, Roasted Walnuts:3, Dried Cranberries:3, Whole Grain Mustard:3, Fresh Berries:3
Pinot Noir :: Cherry Preserves:5, Fig Jam:5, Dried Cranberries:4, Roasted Walnuts:4, Caramelized Onion Jam:4, Dried Figs:4, Fresh Berries:3, Truffle Honey:3, Fresh Grapes:3, Dried Figs + Honey:4, Mango Peach Jam:4
Sangiovese / Chianti :: Balsamic Glaze:5, Sun-Dried Tomatoes:4, Tomato Jam:4, Kalamata Olives:4, Olive Tapenade:4, Cherry Preserves:4, Marinated Artichokes:3, Fig Jam:3, Honey:3, Castelvetrano Olives:3, Roasted Walnuts:3, Arrabbiata Sauce:5, Olive Oil + Basil:4
Merlot :: Cherry Preserves:4, Fig Jam:4, Caramelized Onion Jam:4, Candied Pecans:4, Roasted Walnuts:4, Dark Chocolate:3, Dried Figs:3, Medjool Dates:3, Whole Grain Mustard:3
Grenache / Garnacha :: Quince Paste (Membrillo):4, Marcona Almonds:4, Cherry Preserves:4, Fig Jam:4, Medjool Dates:4, Roasted Walnuts:3, Dried Figs:3, Piquillo Peppers:3, Honey:3, Kalamata Olives:3
Tempranillo / Rioja :: Marcona Almonds:5, Quince Paste (Membrillo):5, Piquillo Peppers:4, Medjool Dates:4, Cherry Preserves:3, Castelvetrano Olives:3, Fig Jam:3, Kalamata Olives:3, Roasted Walnuts:3, Dried Figs + Honey:3
Zinfandel :: Pepper Jelly:5, Tomato Jam:4, Caramelized Onion Jam:4, Candied Pecans:4, Dark Chocolate:4, Fig Jam:4, Hot Honey:4, Cherry Preserves:3, Mango Chutney:3, Pickled Red Onions:3, Medjool Dates:3, Arrabbiata Sauce:3
Malbec :: Caramelized Onion Jam:4, Dark Chocolate:4, Candied Pecans:4, Fig Jam:4, Tomato Jam:3, Pickled Red Onions:3, Roasted Walnuts:3, Medjool Dates:3, Balsamic Glaze:3
Syrah / Shiraz :: Pepper Jelly:4, Fig Jam:4, Dark Chocolate:4, Caramelized Onion Jam:4, Olive Tapenade:4, Kalamata Olives:3, Candied Pecans:3, Hot Honey:3, Medjool Dates:3, Cherry Preserves:3
Cabernet Sauvignon :: Dark Chocolate:5, Roasted Walnuts:4, Caramelized Onion Jam:4, Fig Jam:4, Medjool Dates:4, Candied Pecans:3, Balsamic Glaze:3, Dried Figs:3, Whole Grain Mustard:3, Cherry Preserves:3, Kalamata Olives:3, Dried Figs + Honey:4
Red Blend (Bordeaux-style) :: Fig Jam:4, Dark Chocolate:4, Caramelized Onion Jam:4, Roasted Walnuts:4, Cherry Preserves:3, Medjool Dates:3, Balsamic Glaze:3, Candied Pecans:3, Whole Grain Mustard:3
Nebbiolo / Barolo :: Truffle Honey:5, Balsamic Glaze:4, Roasted Walnuts:4, Fig Jam:4, Dried Figs:4, Dark Chocolate:3, Honey:3
Fino / Manzanilla Sherry :: Castelvetrano Olives:5, Marcona Almonds:5, Marinated Artichokes:4, Piquillo Peppers:4, Olive Tapenade:4, Pickled Red Onions:3, Quince Paste (Membrillo):3, Cornichons:3, Honey:3, Sun-Dried Tomatoes:3
Oloroso Sherry :: Medjool Dates:5, Roasted Walnuts:5, Marcona Almonds:4, Dried Figs:4, Quince Paste (Membrillo):4, Dark Chocolate:4, Candied Pecans:4, Fig Jam:4, Honey:3, Dried Apricots:3
Ruby Port :: Dark Chocolate:5, Roasted Walnuts:4, Dried Figs:4, Fig Jam:4, Medjool Dates:4, Cherry Preserves:4, Candied Pecans:3, Fresh Berries:3, Honey:3, Pistachios:3
Tawny Port :: Roasted Walnuts:5, Medjool Dates:5, Candied Pecans:4, Dried Figs:4, Dark Chocolate:4, Fig Jam:4, Dried Apricots:4, Honey:3, Orange Marmalade:3, Marcona Almonds:3
Sauternes / Late Harvest :: Honeycomb:5, Honey:4, Dried Apricots:4, Apricot Preserves:4, Pear Slices:4, Roasted Walnuts:4, Fresh Figs:3, Pistachios:3, Marcona Almonds:3
Pedro Ximénez Sherry :: Dark Chocolate:5, Medjool Dates:5, Roasted Walnuts:4, Dried Figs:4, Candied Pecans:4, Fig Jam:4, Marcona Almonds:4, Honey:3, Orange Marmalade:3
`
};
