/*
 * Starter pairing database (compact text form).
 * It is expanded into rows at first launch and can be replaced at any time by
 * uploading an Excel workbook in the same format (see "Library" tab).
 *
 * Scores: 5 = classic / ideal, 4 = great, 3 = good.  Anything not listed = not recommended.
 * Order inside a list does not matter; the score does.
 * "notes" lines are optional:  first name | second name | short reason shown on the menu.
 */
window.SEED = {
  version: "starter-2",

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
Vermentino | White | Light | Dry | Herbal, saline, citrus and pear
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
Amarone / Ripasso | Red | Full | Dry | Dried cherry, raisin, rich and warming
Fino / Manzanilla Sherry | Fortified | Light | Dry | Salty, nutty, almond, bone dry
Oloroso Sherry | Fortified | Full | Dry | Walnut, caramel, dried fruit
Madeira | Fortified | Medium | Off-Dry | Roasted nut, caramel, high acid; sweetness varies by style
Ruby Port | Fortified | Full | Sweet | Dark berry, chocolate, sweet
Tawny Port | Fortified | Full | Sweet | Caramel, hazelnut, dried fig
Sauternes / Late Harvest | Dessert | Full | Sweet | Honey, apricot, botrytis
Vin Santo | Dessert | Full | Sweet | Dried apricot, hazelnut, caramel; Tuscan dessert wine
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
Ricotta | Cow | Fresh | Mild | Italy | Sweet, milky, delicate. Whipped or spooned
Halloumi (Panoumi) | Cow | Semi-hard | Medium | Cyprus | Squeaky, salty, grills without melting. Also sold as Panoumi; most US versions are cow's milk
Jack (Monterey / Pepper) | Cow | Semi-soft | Mild | USA | Mild, buttery. Pepper, jalapeño and habanero jacks add heat
`,

  condiments: `
Fig Jam | Preserve | Sweet, deep, jammy. Includes fig and ouzo preserve
Apricot & Peach Preserves | Preserve | Bright, sweet-tart stone fruit. Includes mango-peach jam
Cherry Preserves | Preserve | Tart, fruity
Orange Marmalade | Preserve | Bittersweet citrus
Quince Paste (Membrillo) | Preserve | Firm, floral, sliceable
Pear Preserves | Preserve | Soft, floral, gently sweet. Includes pear and wine preserve
Tomato Jam | Savory Jam | Sweet, tangy, smoky
Caramelized Onion Jam | Savory Jam | Sweet, jammy, savory
Pepper Jelly | Savory Jam | Sweet heat
Mango Chutney | Savory Jam | Sweet, spiced, tangy
Fruit Mostarda | Savory Jam | Italian candied fruit with mustard heat, sweet and sharp
Honey | Honey | Floral, pure sweetness. Includes honeycomb and chestnut honey
Hot Honey | Honey | Sweet with chili kick
Truffle Honey | Honey | Earthy, luxurious
Maple Syrup | Sweet | Smoky, woody sweetness
Balsamic Glaze | Savory | Syrupy, tangy. Includes aged balsamic vinegar
Mustard (Dijon / Whole Grain) | Savory | Tangy, sharp; smooth Dijon or grainy
Basil Pesto | Savory | Herby, garlicky, rich
Olive Oil & Flaky Salt | Savory | Fruity oil, crunchy salt. Includes olive oil with fresh basil
Arrabbiata Sauce | Savory | Tomato sauce with chili heat
Cornichons | Pickled | Crunchy, briny, tart
Pickled Red Onions | Pickled | Bright, tangy, crunchy
Olives (Castelvetrano / Kalamata) | Olives & Brine | Buttery green or rich, fruity and briny
Olive Tapenade | Olives & Brine | Salty, savory, spreadable
Marinated Artichokes | Olives & Brine | Tender, lemony, herby
Piquillo Peppers | Olives & Brine | Sweet, smoky, tender
Sun-Dried Tomatoes | Olives & Brine | Concentrated, sweet-tangy
Capers | Olives & Brine | Salty, floral, sharp
Fresh Grapes | Fresh Fruit | Juicy, fresh, sweet-tart
Fresh Figs | Fresh Fruit | Jammy, honeyed
Fresh Berries | Fresh Fruit | Juicy, bright
Apple Slices | Fresh Fruit | Crisp, tart-sweet. Tart green apples work best
Pear Slices | Fresh Fruit | Juicy, soft, floral
Watermelon | Fresh Fruit | Juicy, cool, lightly sweet; lovely with fresh mint
Pomegranate Arils | Fresh Fruit | Tart, juicy, crunchy seeds
Cucumber Slices | Fresh Vegetable | Cool, crisp, refreshing
Dried Apricots | Dried Fruit | Chewy, tangy
Dried Figs | Dried Fruit | Chewy, caramelly
Dried Cranberries / Cherries | Dried Fruit | Chewy, tart
Medjool Dates | Dried Fruit | Caramel, sticky, rich
Prunes | Dried Fruit | Dark, jammy, deeply sweet
Marcona Almonds | Nuts | Buttery, salted, tender
Candied Nuts (Pecans / Walnuts) | Nuts | Sweet, crunchy, spiced
Roasted Walnuts | Nuts | Toasty, slightly bitter
Pistachios | Nuts | Green, salty, sweet
Dark Chocolate | Sweet | Bitter, rich, 70% cacao
`,

  wineCheese: `
Sauvignon Blanc :: Aged Chèvre (Crottin):5, Feta:5, Fresh Chèvre:5, Boursin-style Herbed Cheese:4, Brie:4, Emmental:4, Fresh Mozzarella:4, Grana Padano:4, Halloumi (Panoumi):4, Havarti:4, Humboldt Fog:4, Jack (Monterey / Pepper):4, Jarlsberg:4, Parmigiano-Reggiano:4, Wensleydale with Cranberries:4, Aged Goat Gouda:3, Burrata:3, Camembert:3, Drunken Goat:3, Ossau-Iraty:3, Ricotta:3, Triple Cream (Brillat-Savarin):3
Chenin Blanc :: Aged Chèvre (Crottin):5, Fresh Chèvre:5, Aged Goat Gouda:4, Appenzeller:4, Boursin-style Herbed Cheese:4, Brie:4, Camembert:4, Comté:4, Drunken Goat:4, Gruyère:4, Humboldt Fog:4, Jack (Monterey / Pepper):4, Ossau-Iraty:4, Ricotta:4, Triple Cream (Brillat-Savarin):4, Wensleydale with Cranberries:4, Époisses:4, Roquefort:3, Taleggio:3
Pinot Noir :: Aged Goat Gouda:5, Brie:5, Camembert:5, Comté:5, Drunken Goat:5, Gruyère:5, Époisses:5, Aged Sharp Cheddar:4, Appenzeller:4, Fontina:4, Havarti:4, Humboldt Fog:4, Jarlsberg:4, Manchego:4, Mimolette:4, Ossau-Iraty:4, Piave Vecchio:4, Raclette:4, Smoked Gouda:4, Taleggio:4, Triple Cream (Brillat-Savarin):4, Young Gouda:4, Aged Chèvre (Crottin):3, Aged Gouda:3, Double Gloucester:3, Emmental:3, Fresh Chèvre:3, Jack (Monterey / Pepper):3, Mild Cheddar:3, Parmigiano-Reggiano:3
Merlot :: Aged Gouda:5, Aged Sharp Cheddar:4, Asiago:4, Brie:4, Comté:4, Double Gloucester:4, Fontina:4, Grana Padano:4, Gruyère:4, Havarti:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Piave Vecchio:4, Provolone:4, Smoked Gouda:4, Young Gouda:4, Jarlsberg:3
Zinfandel :: Aged Gouda:5, Aged Sharp Cheddar:5, Smoked Gouda:5, Asiago:4, Double Gloucester:4, Drunken Goat:4, Grana Padano:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Piave Vecchio:4, Provolone:4, Young Gouda:4, Gorgonzola Piccante:3, Maytag Blue:3, Raclette:3
Malbec :: Aged Gouda:5, Aged Sharp Cheddar:5, Smoked Gouda:5, Aged Goat Gouda:4, Asiago:4, Double Gloucester:4, Drunken Goat:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Piave Vecchio:4, Provolone:4, Young Gouda:4, Gorgonzola Piccante:3, Gruyère:3
Cabernet Sauvignon :: Aged Gouda:5, Aged Sharp Cheddar:5, Piave Vecchio:5, Aged Goat Gouda:4, Comté:4, Double Gloucester:4, Gruyère:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Provolone:4, Smoked Gouda:4, Young Gouda:4, Asiago:3, Gorgonzola Piccante:3, Stilton:3
Red Blend (Bordeaux-style) :: Aged Gouda:5, Aged Sharp Cheddar:5, Comté:4, Gruyère:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Ossau-Iraty:4, Parmigiano-Reggiano:4, Piave Vecchio:4, Provolone:4, Smoked Gouda:4, Young Gouda:4, Brie:3, Double Gloucester:3, Havarti:3, Stilton:3
Oloroso Sherry :: Aged Gouda:5, Manchego:5, Parmigiano-Reggiano:5, Aged Sharp Cheddar:4, Appenzeller:4, Cambozola:4, Comté:4, Gorgonzola Dolce:4, Gorgonzola Piccante:4, Grana Padano:4, Gruyère:4, Maytag Blue:4, Mimolette:4, Ossau-Iraty:4, Pecorino Romano:4, Piave Vecchio:4, Roquefort:4, Smoked Gouda:4, Stilton:4, Young Gouda:4
Tawny Port :: Aged Gouda:5, Aged Sharp Cheddar:5, Gorgonzola Piccante:5, Mimolette:5, Parmigiano-Reggiano:5, Stilton:5, Aged Goat Gouda:4, Cambozola:4, Comté:4, Double Gloucester:4, Drunken Goat:4, Gorgonzola Dolce:4, Grana Padano:4, Manchego:4, Maytag Blue:4, Mild Cheddar:4, Piave Vecchio:4, Roquefort:4, Smoked Gouda:4, Young Gouda:4
Pedro Ximénez Sherry :: Aged Gouda:5, Gorgonzola Dolce:5, Gorgonzola Piccante:5, Roquefort:5, Aged Goat Gouda:4, Aged Sharp Cheddar:4, Cambozola:4, Manchego:4, Maytag Blue:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Smoked Gouda:4, Stilton:4, Young Gouda:4
Syrah / Shiraz :: Aged Sharp Cheddar:5, Smoked Gouda:5, Aged Gouda:4, Double Gloucester:4, Drunken Goat:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Provolone:4, Young Gouda:4, Gorgonzola Piccante:3, Maytag Blue:3, Raclette:3, Stilton:3
Ruby Port :: Aged Sharp Cheddar:5, Gorgonzola Piccante:5, Maytag Blue:5, Stilton:5, Aged Gouda:4, Cambozola:4, Double Gloucester:4, Gorgonzola Dolce:4, Mild Cheddar:4, Mimolette:4, Roquefort:4, Smoked Gouda:4, Pecorino Romano:3
Dry Riesling :: Appenzeller:5, Aged Goat Gouda:4, Comté:4, Emmental:4, Fontina:4, Fresh Chèvre:4, Grana Padano:4, Gruyère:4, Havarti:4, Jarlsberg:4, Parmigiano-Reggiano:4, Raclette:4, Smoked Gouda:4, Taleggio:4, Feta:3, Halloumi (Panoumi):3, Époisses:3
Prosecco :: Asiago:5, Burrata:5, Grana Padano:5, Ricotta:5, Boursin-style Herbed Cheese:4, Brie:4, Camembert:4, Emmental:4, Fresh Chèvre:4, Fresh Mozzarella:4, Jack (Monterey / Pepper):4, Jarlsberg:4, Parmigiano-Reggiano:4, Provolone:4, Triple Cream (Brillat-Savarin):4, Feta:3, Halloumi (Panoumi):3, Havarti:3, Piave Vecchio:3, Wensleydale with Cranberries:3
Champagne (Brut) :: Brie:5, Grana Padano:5, Parmigiano-Reggiano:5, Triple Cream (Brillat-Savarin):5, Aged Chèvre (Crottin):4, Aged Gouda:4, Appenzeller:4, Asiago:4, Boursin-style Herbed Cheese:4, Camembert:4, Comté:4, Fresh Chèvre:4, Fresh Mozzarella:4, Gruyère:4, Humboldt Fog:4, Piave Vecchio:4, Taleggio:4, Wensleydale with Cranberries:4, Époisses:4, Burrata:3, Emmental:3, Ricotta:3
Oaked Chardonnay :: Brie:5, Comté:5, Gruyère:5, Triple Cream (Brillat-Savarin):5, Aged Gouda:4, Aged Sharp Cheddar:4, Appenzeller:4, Camembert:4, Double Gloucester:4, Emmental:4, Fontina:4, Grana Padano:4, Havarti:4, Jarlsberg:4, Manchego:4, Mild Cheddar:4, Mimolette:4, Ossau-Iraty:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Raclette:4, Smoked Gouda:4, Young Gouda:4, Piave Vecchio:3, Taleggio:3
Unoaked Chardonnay (Chablis) :: Comté:5, Triple Cream (Brillat-Savarin):5, Époisses:5, Aged Chèvre (Crottin):4, Aged Goat Gouda:4, Appenzeller:4, Brie:4, Burrata:4, Camembert:4, Emmental:4, Fontina:4, Fresh Chèvre:4, Fresh Mozzarella:4, Gruyère:4, Havarti:4, Humboldt Fog:4, Jarlsberg:4, Pecorino Romano:4, Pecorino Toscano:4, Raclette:4, Wensleydale with Cranberries:4, Boursin-style Herbed Cheese:3, Jack (Monterey / Pepper):3, Mild Cheddar:3, Young Gouda:3
Grenache / Garnacha :: Drunken Goat:5, Manchego:5, Aged Goat Gouda:4, Aged Gouda:4, Comté:4, Halloumi (Panoumi):4, Mimolette:4, Ossau-Iraty:4, Pecorino Romano:4, Pecorino Toscano:4, Piave Vecchio:4, Smoked Gouda:4, Gruyère:3, Humboldt Fog:3, Provolone:3
Tempranillo / Rioja :: Drunken Goat:5, Manchego:5, Ossau-Iraty:5, Aged Goat Gouda:4, Aged Gouda:4, Aged Sharp Cheddar:4, Comté:4, Gruyère:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Toscano:4, Piave Vecchio:4, Smoked Gouda:4, Provolone:3
Dry Rosé :: Feta:5, Fresh Chèvre:5, Halloumi (Panoumi):5, Aged Chèvre (Crottin):4, Boursin-style Herbed Cheese:4, Brie:4, Burrata:4, Camembert:4, Fresh Mozzarella:4, Havarti:4, Humboldt Fog:4, Jack (Monterey / Pepper):4, Manchego:4, Ossau-Iraty:4, Ricotta:4, Triple Cream (Brillat-Savarin):4, Jarlsberg:3, Mild Cheddar:3
Nebbiolo / Barolo :: Fontina:5, Parmigiano-Reggiano:5, Piave Vecchio:5, Aged Gouda:4, Asiago:4, Comté:4, Gorgonzola Piccante:4, Grana Padano:4, Pecorino Romano:4, Pecorino Toscano:4, Raclette:4, Taleggio:4, Mimolette:3, Provolone:3
Albariño :: Fresh Chèvre:5, Aged Chèvre (Crottin):4, Boursin-style Herbed Cheese:4, Burrata:4, Feta:4, Fresh Mozzarella:4, Halloumi (Panoumi):4, Havarti:4, Humboldt Fog:4, Manchego:4, Brie:3, Jarlsberg:3, Ossau-Iraty:3
Grüner Veltliner :: Fresh Chèvre:5, Aged Chèvre (Crottin):4, Appenzeller:4, Boursin-style Herbed Cheese:4, Comté:4, Emmental:4, Feta:4, Fontina:4, Gruyère:4, Halloumi (Panoumi):4, Havarti:4, Humboldt Fog:4, Jack (Monterey / Pepper):4, Jarlsberg:4, Raclette:4
Pinot Grigio :: Fresh Mozzarella:5, Asiago:4, Boursin-style Herbed Cheese:4, Burrata:4, Feta:4, Fresh Chèvre:4, Grana Padano:4, Havarti:4, Jarlsberg:4, Piave Vecchio:4, Provolone:4, Ricotta:4, Jack (Monterey / Pepper):3
Moscato d'Asti :: Gorgonzola Dolce:5, Brie:4, Cambozola:4, Gorgonzola Piccante:4, Maytag Blue:4, Ricotta:4, Roquefort:4, Stilton:4, Triple Cream (Brillat-Savarin):4, Wensleydale with Cranberries:4, Burrata:3, Fresh Chèvre:3, Jack (Monterey / Pepper):3
Sauternes / Late Harvest :: Gorgonzola Dolce:5, Roquefort:5, Brie:4, Cambozola:4, Comté:4, Gorgonzola Piccante:4, Maytag Blue:4, Stilton:4, Triple Cream (Brillat-Savarin):4, Époisses:4, Aged Gouda:3, Gruyère:3, Ossau-Iraty:3
Lambrusco :: Grana Padano:5, Parmigiano-Reggiano:5, Asiago:4, Fontina:4, Gorgonzola Dolce:4, Pecorino Toscano:4, Piave Vecchio:4, Provolone:4, Taleggio:4, Burrata:3, Fresh Mozzarella:3
Sangiovese / Chianti :: Grana Padano:5, Parmigiano-Reggiano:5, Pecorino Toscano:5, Piave Vecchio:5, Aged Gouda:4, Asiago:4, Fontina:4, Manchego:4, Pecorino Romano:4, Provolone:4, Raclette:4, Taleggio:4, Burrata:3, Fresh Mozzarella:3, Gorgonzola Piccante:3, Mild Cheddar:3
Off-Dry Riesling :: Jack (Monterey / Pepper):5, Aged Gouda:4, Aged Sharp Cheddar:4, Appenzeller:4, Brie:4, Cambozola:4, Comté:4, Double Gloucester:4, Emmental:4, Gorgonzola Dolce:4, Gorgonzola Piccante:4, Gruyère:4, Havarti:4, Jarlsberg:4, Maytag Blue:4, Mild Cheddar:4, Mimolette:4, Ricotta:4, Roquefort:4, Smoked Gouda:4, Stilton:4, Taleggio:4, Wensleydale with Cranberries:4, Young Gouda:4, Époisses:4, Camembert:3
Cava :: Manchego:5, Aged Chèvre (Crottin):4, Aged Goat Gouda:4, Boursin-style Herbed Cheese:4, Brie:4, Burrata:4, Camembert:4, Comté:4, Drunken Goat:4, Fresh Chèvre:4, Fresh Mozzarella:4, Grana Padano:4, Humboldt Fog:4, Ossau-Iraty:4, Parmigiano-Reggiano:4, Ricotta:4, Triple Cream (Brillat-Savarin):4, Feta:3, Halloumi (Panoumi):3, Havarti:3, Jack (Monterey / Pepper):3, Pecorino Toscano:3
Fino / Manzanilla Sherry :: Manchego:5, Comté:4, Drunken Goat:4, Feta:4, Fresh Chèvre:4, Ossau-Iraty:4, Parmigiano-Reggiano:4, Pecorino Toscano:4, Aged Goat Gouda:3, Gruyère:3, Mimolette:3
Vin Santo :: Pecorino Toscano:5, Cambozola:4, Gorgonzola Dolce:4, Gorgonzola Piccante:4, Maytag Blue:4, Pecorino Romano:4, Ricotta:4, Roquefort:4, Stilton:4, Grana Padano:3, Parmigiano-Reggiano:3
Amarone / Ripasso :: Piave Vecchio:5, Aged Gouda:4, Asiago:4, Cambozola:4, Gorgonzola Dolce:4, Gorgonzola Piccante:4, Grana Padano:4, Maytag Blue:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Roquefort:4, Smoked Gouda:4, Stilton:4, Young Gouda:4
Gewürztraminer :: Taleggio:5, Époisses:5, Aged Gouda:4, Aged Sharp Cheddar:4, Appenzeller:4, Cambozola:4, Camembert:4, Comté:4, Double Gloucester:4, Gorgonzola Dolce:4, Jack (Monterey / Pepper):4, Mild Cheddar:4, Raclette:4, Roquefort:4, Smoked Gouda:4, Wensleydale with Cranberries:4, Gruyère:3
Vermentino :: Aged Chèvre (Crottin):4, Boursin-style Herbed Cheese:4, Burrata:4, Feta:4, Fresh Chèvre:4, Fresh Mozzarella:4, Halloumi (Panoumi):4, Humboldt Fog:4, Pecorino Romano:4, Pecorino Toscano:4, Ricotta:4
Beaujolais (Gamay) :: Aged Chèvre (Crottin):4, Aged Goat Gouda:4, Brie:4, Camembert:4, Comté:4, Double Gloucester:4, Drunken Goat:4, Emmental:4, Fontina:4, Fresh Chèvre:4, Gruyère:4, Havarti:4, Humboldt Fog:4, Jarlsberg:4, Mild Cheddar:4, Raclette:4, Triple Cream (Brillat-Savarin):4, Wensleydale with Cranberries:4, Époisses:4, Boursin-style Herbed Cheese:3, Halloumi (Panoumi):3, Jack (Monterey / Pepper):3, Ricotta:3, Taleggio:3
Madeira :: Aged Gouda:4, Appenzeller:4, Cambozola:4, Comté:4, Gorgonzola Dolce:4, Gorgonzola Piccante:4, Grana Padano:4, Gruyère:4, Maytag Blue:4, Mimolette:4, Parmigiano-Reggiano:4, Pecorino Romano:4, Pecorino Toscano:4, Roquefort:4, Smoked Gouda:4, Stilton:4, Young Gouda:4, Manchego:3, Ossau-Iraty:3
Viognier :: Appenzeller:4, Brie:4, Camembert:4, Comté:4, Emmental:4, Fontina:4, Gruyère:4, Havarti:4, Humboldt Fog:4, Jarlsberg:4, Taleggio:4, Triple Cream (Brillat-Savarin):4, Fresh Chèvre:3, Mild Cheddar:3
`,

  cheeseCondiment: `
Camembert :: Apple Slices:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Cherry Preserves:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Fresh Grapes:4, Honey:4, Pear Preserves:4, Pear Slices:4, Roasted Walnuts:4, Truffle Honey:4, Cornichons:3, Pomegranate Arils:3
Jarlsberg :: Apple Slices:5, Caramelized Onion Jam:4, Cornichons:4, Fresh Grapes:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Roasted Walnuts:4, Dried Cranberries / Cherries:3, Pear Preserves:3, Pepper Jelly:3
Mild Cheddar :: Apple Slices:5, Apricot & Peach Preserves:4, Arrabbiata Sauce:4, Caramelized Onion Jam:4, Dried Cranberries / Cherries:4, Fig Jam:4, Fresh Grapes:4, Hot Honey:4, Mango Chutney:4, Maple Syrup:4, Mustard (Dijon / Whole Grain):4, Orange Marmalade:4, Pear Slices:4, Pepper Jelly:4, Pickled Red Onions:4, Roasted Walnuts:4, Tomato Jam:4, Candied Nuts (Pecans / Walnuts):3, Cornichons:3, Pear Preserves:3
Aged Sharp Cheddar :: Apple Slices:5, Caramelized Onion Jam:5, Dried Figs:5, Mango Chutney:5, Apricot & Peach Preserves:4, Candied Nuts (Pecans / Walnuts):4, Cornichons:4, Dried Cranberries / Cherries:4, Fig Jam:4, Hot Honey:4, Maple Syrup:4, Mustard (Dijon / Whole Grain):4, Orange Marmalade:4, Pear Slices:4, Pepper Jelly:4, Pickled Red Onions:4, Roasted Walnuts:4, Tomato Jam:4, Dark Chocolate:3, Pear Preserves:3
Brie :: Apricot & Peach Preserves:5, Candied Nuts (Pecans / Walnuts):5, Fig Jam:5, Apple Slices:4, Balsamic Glaze:4, Cherry Preserves:4, Dried Figs:4, Fresh Figs:4, Fresh Grapes:4, Honey:4, Pear Preserves:4, Pear Slices:4, Roasted Walnuts:4, Truffle Honey:4, Dried Cranberries / Cherries:3, Fresh Berries:3, Pomegranate Arils:3
Havarti :: Apricot & Peach Preserves:5, Olive Oil & Flaky Salt:5, Apple Slices:4, Arrabbiata Sauce:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Cornichons:4, Cucumber Slices:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Honey:4, Mustard (Dijon / Whole Grain):4, Pear Preserves:4, Pear Slices:4, Pepper Jelly:4, Prunes:4, Pickled Red Onions:3, Roasted Walnuts:3
Asiago :: Apricot & Peach Preserves:5, Balsamic Glaze:4, Caramelized Onion Jam:4, Fig Jam:4, Fresh Figs:4, Fresh Grapes:4, Fruit Mostarda:4, Honey:4, Marcona Almonds:4, Marinated Artichokes:4, Medjool Dates:4, Olive Tapenade:4, Pear Slices:4, Quince Paste (Membrillo):4, Sun-Dried Tomatoes:4, Truffle Honey:4, Apple Slices:3, Pepper Jelly:3, Roasted Walnuts:3
Burrata :: Balsamic Glaze:5, Basil Pesto:5, Olive Oil & Flaky Salt:5, Hot Honey:4, Marinated Artichokes:4, Olives (Castelvetrano / Kalamata):4, Sun-Dried Tomatoes:4, Tomato Jam:4, Capers:3, Cucumber Slices:3, Fresh Figs:3, Watermelon:3
Fresh Mozzarella :: Balsamic Glaze:5, Basil Pesto:5, Olive Oil & Flaky Salt:5, Arrabbiata Sauce:4, Fresh Figs:4, Marinated Artichokes:4, Olives (Castelvetrano / Kalamata):4, Sun-Dried Tomatoes:4, Tomato Jam:4, Capers:3, Cucumber Slices:3, Olive Tapenade:3, Watermelon:3
Parmigiano-Reggiano :: Balsamic Glaze:5, Honey:5, Apple Slices:4, Basil Pesto:4, Fresh Figs:4, Fresh Grapes:4, Fruit Mostarda:4, Medjool Dates:4, Pear Slices:4, Roasted Walnuts:4, Truffle Honey:4, Fig Jam:3, Marcona Almonds:3, Marinated Artichokes:3
Grana Padano :: Balsamic Glaze:5, Apple Slices:4, Basil Pesto:4, Fig Jam:4, Fresh Figs:4, Fresh Grapes:4, Fruit Mostarda:4, Honey:4, Marcona Almonds:4, Medjool Dates:4, Pear Slices:4, Roasted Walnuts:4, Truffle Honey:4, Marinated Artichokes:3, Olives (Castelvetrano / Kalamata):3, Sun-Dried Tomatoes:3
Aged Gouda :: Candied Nuts (Pecans / Walnuts):5, Medjool Dates:5, Apple Slices:4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Maple Syrup:4, Mustard (Dijon / Whole Grain):4, Pear Preserves:4, Pear Slices:4, Pepper Jelly:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Cherry Preserves:3, Dried Apricots:3, Honey:3
Aged Goat Gouda :: Candied Nuts (Pecans / Walnuts):5, Apple Slices:4, Caramelized Onion Jam:4, Cherry Preserves:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Grapes:4, Honey:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Dark Chocolate:3
Maytag Blue :: Candied Nuts (Pecans / Walnuts):5, Honey:5, Apple Slices:4, Balsamic Glaze:4, Cherry Preserves:4, Dark Chocolate:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Fresh Grapes:4, Hot Honey:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Prunes:4, Roasted Walnuts:4, Maple Syrup:3, Pomegranate Arils:3
Fontina :: Caramelized Onion Jam:5, Truffle Honey:5, Cornichons:4, Fig Jam:4, Honey:4, Pear Slices:4, Pickled Red Onions:4, Roasted Walnuts:4, Apple Slices:3, Fruit Mostarda:3, Mustard (Dijon / Whole Grain):3
Gruyère :: Caramelized Onion Jam:5, Cornichons:5, Roasted Walnuts:5, Apple Slices:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Fruit Mostarda:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Prunes:4, Truffle Honey:4, Honey:3
Ossau-Iraty :: Cherry Preserves:5, Dried Apricots:4, Fig Jam:4, Fresh Figs:4, Fresh Grapes:4, Honey:4, Marcona Almonds:4, Olives (Castelvetrano / Kalamata):4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Dried Figs:3, Medjool Dates:3, Pear Preserves:3, Piquillo Peppers:3
Raclette :: Cornichons:5, Pickled Red Onions:5, Caramelized Onion Jam:4, Mustard (Dijon / Whole Grain):4, Truffle Honey:4, Fresh Grapes:3, Fruit Mostarda:3, Pear Slices:3, Roasted Walnuts:3
Emmental :: Cornichons:5, Apple Slices:4, Caramelized Onion Jam:4, Fresh Grapes:4, Mustard (Dijon / Whole Grain):4, Pear Preserves:3, Pear Slices:3, Pickled Red Onions:3, Roasted Walnuts:3
Appenzeller :: Cornichons:5, Apple Slices:4, Caramelized Onion Jam:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Fruit Mostarda:4, Honey:4, Mustard (Dijon / Whole Grain):4, Pickled Red Onions:4, Prunes:4, Roasted Walnuts:4, Truffle Honey:4, Pear Slices:3
Wensleydale with Cranberries :: Dried Cranberries / Cherries:5, Apple Slices:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dried Apricots:4, Fresh Berries:4, Fresh Grapes:4, Honey:4, Mango Chutney:4, Mustard (Dijon / Whole Grain):4, Orange Marmalade:4, Pear Preserves:4, Pear Slices:4, Roasted Walnuts:4, Apricot & Peach Preserves:3, Fig Jam:3, Fruit Mostarda:3, Maple Syrup:3, Prunes:3
Triple Cream (Brillat-Savarin) :: Fresh Berries:5, Honey:5, Truffle Honey:5, Apple Slices:4, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Cherry Preserves:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Figs:4, Fresh Grapes:4, Marcona Almonds:4, Pear Preserves:4, Pear Slices:4, Pistachios:4, Roasted Walnuts:4, Dried Apricots:3, Pomegranate Arils:3
Roquefort :: Fresh Figs:5, Honey:5, Roasted Walnuts:5, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Cherry Preserves:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Grapes:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Prunes:4, Dark Chocolate:3, Maple Syrup:3, Pomegranate Arils:3
Fresh Chèvre :: Honey:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Dried Apricots:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Hot Honey:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Pomegranate Arils:4, Roasted Walnuts:4, Olive Oil & Flaky Salt:3, Orange Marmalade:3
Feta :: Honey:5, Olives (Castelvetrano / Kalamata):5, Watermelon:5, Cucumber Slices:4, Fresh Grapes:4, Hot Honey:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Olive Tapenade:4, Pickled Red Onions:4, Piquillo Peppers:4, Sun-Dried Tomatoes:4, Capers:3
Humboldt Fog :: Honey:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Hot Honey:4, Marcona Almonds:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Pomegranate Arils:4, Roasted Walnuts:4, Dried Apricots:3
Pecorino Toscano :: Honey:5, Truffle Honey:5, Balsamic Glaze:4, Dried Figs:4, Fig Jam:4, Fresh Figs:4, Fruit Mostarda:4, Hot Honey:4, Marcona Almonds:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Pear Preserves:4, Pear Slices:4, Pistachios:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Marinated Artichokes:3, Olive Oil & Flaky Salt:3
Pecorino Romano :: Honey:5, Balsamic Glaze:4, Dried Figs:4, Fig Jam:4, Fruit Mostarda:4, Hot Honey:4, Marcona Almonds:4, Marinated Artichokes:4, Olives (Castelvetrano / Kalamata):4, Pear Preserves:4, Pear Slices:4, Pistachios:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Truffle Honey:4, Fresh Figs:3, Medjool Dates:3, Sun-Dried Tomatoes:3
Piave Vecchio :: Honey:5, Pear Slices:5, Balsamic Glaze:4, Caramelized Onion Jam:4, Fig Jam:4, Fresh Figs:4, Fresh Grapes:4, Fruit Mostarda:4, Marcona Almonds:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Truffle Honey:4, Apple Slices:3, Medjool Dates:3
Aged Chèvre (Crottin) :: Honey:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Dried Apricots:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Hot Honey:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Pomegranate Arils:4, Roasted Walnuts:4, Olive Oil & Flaky Salt:3, Orange Marmalade:3
Gorgonzola Dolce :: Honey:5, Pear Slices:5, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Cherry Preserves:4, Dark Chocolate:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Fresh Grapes:4, Medjool Dates:4, Pear Preserves:4, Prunes:4, Roasted Walnuts:4, Maple Syrup:3, Pomegranate Arils:3, Truffle Honey:3
Gorgonzola Piccante :: Honey:5, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Cherry Preserves:4, Dark Chocolate:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Fresh Grapes:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Prunes:4, Roasted Walnuts:4, Maple Syrup:3, Pomegranate Arils:3
Ricotta :: Honey:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Cherry Preserves:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Maple Syrup:4, Olive Oil & Flaky Salt:4, Orange Marmalade:4, Pear Slices:4, Pistachios:4, Dark Chocolate:3, Dried Apricots:3, Roasted Walnuts:3, Truffle Honey:3
Halloumi (Panoumi) :: Hot Honey:5, Watermelon:5, Arrabbiata Sauce:4, Cucumber Slices:4, Honey:4, Olives (Castelvetrano / Kalamata):4, Pickled Red Onions:4, Piquillo Peppers:4, Tomato Jam:4, Balsamic Glaze:3, Basil Pesto:3, Fig Jam:3, Mango Chutney:3, Olive Oil & Flaky Salt:3, Sun-Dried Tomatoes:3
Manchego :: Marcona Almonds:5, Quince Paste (Membrillo):5, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Honey:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Piquillo Peppers:4, Cherry Preserves:3, Dried Apricots:3, Fresh Figs:3, Pear Preserves:3
Provolone :: Marinated Artichokes:5, Arrabbiata Sauce:4, Balsamic Glaze:4, Basil Pesto:4, Hot Honey:4, Olive Oil & Flaky Salt:4, Olive Tapenade:4, Olives (Castelvetrano / Kalamata):4, Piquillo Peppers:4, Sun-Dried Tomatoes:4, Tomato Jam:4, Capers:3, Cucumber Slices:3, Fig Jam:3, Honey:3, Pickled Red Onions:3
Young Gouda :: Mustard (Dijon / Whole Grain):5, Apple Slices:4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Maple Syrup:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Pepper Jelly:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Candied Nuts (Pecans / Walnuts):3, Cornichons:3
Taleggio :: Pear Slices:5, Truffle Honey:5, Apple Slices:4, Caramelized Onion Jam:4, Cornichons:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fruit Mostarda:4, Honey:4, Mustard (Dijon / Whole Grain):4, Pickled Red Onions:4, Roasted Walnuts:4, Balsamic Glaze:3, Pear Preserves:3
Stilton :: Pear Slices:5, Roasted Walnuts:5, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Dark Chocolate:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Honey:4, Medjool Dates:4, Pear Preserves:4, Prunes:4, Apple Slices:3, Cherry Preserves:3, Fresh Grapes:3, Maple Syrup:3, Pomegranate Arils:3
Cambozola :: Pear Slices:5, Apple Slices:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Dark Chocolate:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Fresh Grapes:4, Honey:4, Medjool Dates:4, Pear Preserves:4, Prunes:4, Roasted Walnuts:4, Cherry Preserves:3, Maple Syrup:3, Pomegranate Arils:3
Boursin-style Herbed Cheese :: Pepper Jelly:5, Apricot & Peach Preserves:4, Balsamic Glaze:4, Candied Nuts (Pecans / Walnuts):4, Cornichons:4, Dried Apricots:4, Fig Jam:4, Fresh Berries:4, Fresh Figs:4, Honey:4, Hot Honey:4, Medjool Dates:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Piquillo Peppers:4, Pomegranate Arils:4, Roasted Walnuts:4, Sun-Dried Tomatoes:4, Marcona Almonds:3
Smoked Gouda :: Pepper Jelly:5, Apple Slices:4, Apricot & Peach Preserves:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Maple Syrup:4, Medjool Dates:4, Mustard (Dijon / Whole Grain):4, Pear Preserves:4, Pear Slices:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Cherry Preserves:3, Pickled Red Onions:3
Jack (Monterey / Pepper) :: Pepper Jelly:5, Honey:4, Hot Honey:4, Mango Chutney:4, Pickled Red Onions:4, Piquillo Peppers:4, Tomato Jam:4, Apple Slices:3, Basil Pesto:3, Cherry Preserves:3, Olives (Castelvetrano / Kalamata):3, Pistachios:3, Sun-Dried Tomatoes:3, Watermelon:3
Drunken Goat :: Quince Paste (Membrillo):5, Apple Slices:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dried Figs:4, Fig Jam:4, Fresh Berries:4, Fresh Grapes:4, Honey:4, Marcona Almonds:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Roasted Walnuts:4, Cherry Preserves:3, Dried Apricots:3
Comté :: Roasted Walnuts:5, Apple Slices:4, Apricot & Peach Preserves:4, Caramelized Onion Jam:4, Cornichons:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Fruit Mostarda:4, Honey:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Prunes:4, Truffle Honey:4
Époisses :: Apple Slices:4, Caramelized Onion Jam:4, Cornichons:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fruit Mostarda:4, Honey:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Roasted Walnuts:4, Pear Preserves:3
Mimolette :: Apple Slices:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Fresh Grapes:4, Maple Syrup:4, Medjool Dates:4, Mustard (Dijon / Whole Grain):4, Pear Preserves:4, Pepper Jelly:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Pear Slices:3
Double Gloucester :: Apple Slices:4, Apricot & Peach Preserves:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Cornichons:4, Dried Cranberries / Cherries:4, Fig Jam:4, Fresh Grapes:4, Hot Honey:4, Mango Chutney:4, Maple Syrup:4, Mustard (Dijon / Whole Grain):4, Orange Marmalade:4, Pear Slices:4, Pepper Jelly:4, Pickled Red Onions:4, Roasted Walnuts:4, Pear Preserves:3, Tomato Jam:3
`,

  wineCondiment: `
Off-Dry Riesling :: Apricot & Peach Preserves:5, Apple Slices:4, Dried Apricots:4, Fig Jam:4, Fresh Grapes:4, Honey:4, Hot Honey:4, Mango Chutney:4, Orange Marmalade:4, Pear Preserves:4, Pear Slices:4, Pepper Jelly:4, Pistachios:4, Watermelon:4, Candied Nuts (Pecans / Walnuts):3, Fresh Berries:3
Viognier :: Apricot & Peach Preserves:5, Dried Apricots:4, Honey:4, Mango Chutney:4, Pear Preserves:4, Pear Slices:4, Pistachios:4, Candied Nuts (Pecans / Walnuts):3, Fresh Figs:3, Marcona Almonds:3, Orange Marmalade:3, Watermelon:3
Sangiovese / Chianti :: Arrabbiata Sauce:5, Balsamic Glaze:5, Caramelized Onion Jam:4, Cherry Preserves:4, Olive Oil & Flaky Salt:4, Olive Tapenade:4, Olives (Castelvetrano / Kalamata):4, Sun-Dried Tomatoes:4, Tomato Jam:4, Fig Jam:3, Fruit Mostarda:3, Honey:3, Marinated Artichokes:3, Roasted Walnuts:3
Lambrusco :: Balsamic Glaze:5, Cherry Preserves:4, Fig Jam:4, Fruit Mostarda:4, Roasted Walnuts:4, Tomato Jam:4, Fresh Figs:3, Honey:3, Marinated Artichokes:3, Olives (Castelvetrano / Kalamata):3, Pear Slices:3, Sun-Dried Tomatoes:3
Pinot Noir :: Cherry Preserves:5, Fig Jam:5, Apricot & Peach Preserves:4, Caramelized Onion Jam:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fresh Figs:4, Fruit Mostarda:4, Pear Slices:4, Prunes:4, Roasted Walnuts:4, Fresh Berries:3, Fresh Grapes:3, Pomegranate Arils:3, Truffle Honey:3
Grüner Veltliner :: Cornichons:5, Apple Slices:4, Cucumber Slices:4, Marinated Artichokes:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Pistachios:4, Capers:3, Olives (Castelvetrano / Kalamata):3, Roasted Walnuts:3
Cabernet Sauvignon :: Dark Chocolate:5, Caramelized Onion Jam:4, Dried Figs:4, Fig Jam:4, Medjool Dates:4, Prunes:4, Roasted Walnuts:4, Balsamic Glaze:3, Candied Nuts (Pecans / Walnuts):3, Cherry Preserves:3, Mustard (Dijon / Whole Grain):3, Olives (Castelvetrano / Kalamata):3
Amarone / Ripasso :: Dark Chocolate:5, Dried Figs:5, Medjool Dates:5, Balsamic Glaze:4, Fig Jam:4, Fruit Mostarda:4, Prunes:4, Roasted Walnuts:4, Candied Nuts (Pecans / Walnuts):3, Caramelized Onion Jam:3, Cherry Preserves:3, Marcona Almonds:3, Pistachios:3, Quince Paste (Membrillo):3, Sun-Dried Tomatoes:3, Truffle Honey:3
Ruby Port :: Dark Chocolate:5, Cherry Preserves:4, Dried Cranberries / Cherries:4, Dried Figs:4, Fig Jam:4, Medjool Dates:4, Prunes:4, Roasted Walnuts:4, Candied Nuts (Pecans / Walnuts):3, Fresh Berries:3, Fruit Mostarda:3, Honey:3, Pistachios:3
Pedro Ximénez Sherry :: Dark Chocolate:5, Medjool Dates:5, Candied Nuts (Pecans / Walnuts):4, Dried Figs:4, Fig Jam:4, Marcona Almonds:4, Prunes:4, Roasted Walnuts:4, Honey:3, Maple Syrup:3, Orange Marmalade:3
Vin Santo :: Dried Apricots:5, Roasted Walnuts:5, Apricot & Peach Preserves:4, Candied Nuts (Pecans / Walnuts):4, Dark Chocolate:4, Dried Figs:4, Honey:4, Marcona Almonds:4, Medjool Dates:4, Pear Slices:4, Pistachios:4, Cherry Preserves:3, Fresh Figs:3, Fresh Grapes:3, Orange Marmalade:3, Prunes:3, Quince Paste (Membrillo):3
Moscato d'Asti :: Fresh Berries:5, Apple Slices:4, Apricot & Peach Preserves:4, Dried Apricots:4, Fresh Grapes:4, Honey:4, Pear Slices:4, Pistachios:4, Watermelon:4, Candied Nuts (Pecans / Walnuts):3, Fresh Figs:3, Maple Syrup:3, Orange Marmalade:3
Gewürztraminer :: Mango Chutney:5, Apricot & Peach Preserves:4, Dried Apricots:4, Dried Cranberries / Cherries:4, Fruit Mostarda:4, Honey:4, Hot Honey:4, Medjool Dates:4, Pear Preserves:4, Pear Slices:4, Pepper Jelly:4, Orange Marmalade:3, Pistachios:3, Watermelon:3
Champagne (Brut) :: Marcona Almonds:5, Apple Slices:4, Fresh Berries:4, Olives (Castelvetrano / Kalamata):4, Pistachios:4, Truffle Honey:4, Capers:3, Fresh Grapes:3, Honey:3, Pear Slices:3, Pomegranate Arils:3, Watermelon:3
Cava :: Marcona Almonds:5, Fresh Berries:4, Fresh Grapes:4, Olives (Castelvetrano / Kalamata):4, Piquillo Peppers:4, Pistachios:4, Quince Paste (Membrillo):4, Capers:3, Dried Apricots:3, Fig Jam:3, Honey:3, Olive Tapenade:3, Watermelon:3
Tempranillo / Rioja :: Marcona Almonds:5, Quince Paste (Membrillo):5, Dark Chocolate:4, Medjool Dates:4, Piquillo Peppers:4, Cherry Preserves:3, Dried Figs:3, Fig Jam:3, Olives (Castelvetrano / Kalamata):3, Prunes:3, Roasted Walnuts:3
Fino / Manzanilla Sherry :: Marcona Almonds:5, Olives (Castelvetrano / Kalamata):5, Capers:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Olive Tapenade:4, Piquillo Peppers:4, Pistachios:4, Cornichons:3, Cucumber Slices:3, Honey:3, Pickled Red Onions:3, Quince Paste (Membrillo):3, Sun-Dried Tomatoes:3
Oloroso Sherry :: Medjool Dates:5, Roasted Walnuts:5, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Figs:4, Fig Jam:4, Marcona Almonds:4, Pistachios:4, Prunes:4, Quince Paste (Membrillo):4, Dried Apricots:3, Honey:3, Maple Syrup:3
Tawny Port :: Medjool Dates:5, Roasted Walnuts:5, Candied Nuts (Pecans / Walnuts):4, Dark Chocolate:4, Dried Apricots:4, Dried Figs:4, Fig Jam:4, Maple Syrup:4, Pistachios:4, Prunes:4, Quince Paste (Membrillo):4, Fruit Mostarda:3, Honey:3, Marcona Almonds:3, Orange Marmalade:3, Pear Preserves:3
Albariño :: Olives (Castelvetrano / Kalamata):5, Capers:4, Cucumber Slices:4, Marcona Almonds:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Piquillo Peppers:4, Watermelon:4, Apple Slices:3, Honey:3, Olive Tapenade:3, Pickled Red Onions:3
Zinfandel :: Pepper Jelly:5, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dark Chocolate:4, Fig Jam:4, Hot Honey:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Arrabbiata Sauce:3, Cherry Preserves:3, Mango Chutney:3, Maple Syrup:3, Medjool Dates:3, Pickled Red Onions:3
Madeira :: Roasted Walnuts:5, Candied Nuts (Pecans / Walnuts):4, Dried Apricots:4, Dried Figs:4, Honey:4, Maple Syrup:4, Marcona Almonds:4, Medjool Dates:4, Pistachios:4, Apple Slices:3, Caramelized Onion Jam:3, Dark Chocolate:3, Fig Jam:3, Orange Marmalade:3, Prunes:3, Quince Paste (Membrillo):3
Nebbiolo / Barolo :: Truffle Honey:5, Balsamic Glaze:4, Dried Figs:4, Fig Jam:4, Fruit Mostarda:4, Medjool Dates:4, Prunes:4, Roasted Walnuts:4, Dark Chocolate:3, Honey:3
Dry Rosé :: Watermelon:5, Fresh Berries:4, Fresh Grapes:4, Olives (Castelvetrano / Kalamata):4, Piquillo Peppers:4, Pomegranate Arils:4, Tomato Jam:4, Basil Pesto:3, Cucumber Slices:3, Fresh Figs:3, Honey:3, Marcona Almonds:3, Olive Tapenade:3, Pickled Red Onions:3, Sun-Dried Tomatoes:3
Prosecco :: Apple Slices:4, Fresh Berries:4, Fresh Grapes:4, Marcona Almonds:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Watermelon:4, Balsamic Glaze:3, Basil Pesto:3, Fresh Figs:3, Honey:3, Olive Oil & Flaky Salt:3, Pistachios:3
Sauvignon Blanc :: Apple Slices:4, Arrabbiata Sauce:4, Basil Pesto:4, Capers:4, Cornichons:4, Cucumber Slices:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Olives (Castelvetrano / Kalamata):4, Watermelon:4, Fresh Grapes:3, Honey:3, Orange Marmalade:3, Pickled Red Onions:3
Pinot Grigio :: Apple Slices:4, Basil Pesto:4, Cucumber Slices:4, Marcona Almonds:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Olives (Castelvetrano / Kalamata):4, Pear Slices:4, Cornichons:3, Fresh Grapes:3, Honey:3, Sun-Dried Tomatoes:3, Watermelon:3
Dry Riesling :: Apple Slices:4, Apricot & Peach Preserves:4, Cornichons:4, Fresh Grapes:4, Mustard (Dijon / Whole Grain):4, Pear Slices:4, Pickled Red Onions:4, Pistachios:4, Cucumber Slices:3, Dried Apricots:3, Honey:3, Roasted Walnuts:3
Chenin Blanc :: Apple Slices:4, Apricot & Peach Preserves:4, Fig Jam:4, Fresh Grapes:4, Honey:4, Pear Preserves:4, Pear Slices:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Dried Apricots:3, Marcona Almonds:3, Orange Marmalade:3
Unoaked Chardonnay (Chablis) :: Apple Slices:4, Olive Oil & Flaky Salt:4, Pear Slices:4, Capers:3, Cornichons:3, Cucumber Slices:3, Fresh Grapes:3, Honey:3, Marcona Almonds:3, Marinated Artichokes:3, Olives (Castelvetrano / Kalamata):3, Roasted Walnuts:3
Oaked Chardonnay :: Apple Slices:4, Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Maple Syrup:4, Marcona Almonds:4, Pear Slices:4, Roasted Walnuts:4, Truffle Honey:4, Apricot & Peach Preserves:3, Dried Apricots:3, Honey:3, Prunes:3
Sauternes / Late Harvest :: Apricot & Peach Preserves:4, Candied Nuts (Pecans / Walnuts):4, Dried Apricots:4, Fig Jam:4, Fresh Grapes:4, Honey:4, Orange Marmalade:4, Pear Preserves:4, Pear Slices:4, Quince Paste (Membrillo):4, Roasted Walnuts:4, Fresh Figs:3, Marcona Almonds:3, Pistachios:3
Vermentino :: Basil Pesto:4, Capers:4, Marinated Artichokes:4, Olive Oil & Flaky Salt:4, Olives (Castelvetrano / Kalamata):4, Apple Slices:3, Cucumber Slices:3, Fresh Grapes:3, Marcona Almonds:3, Olive Tapenade:3, Piquillo Peppers:3, Sun-Dried Tomatoes:3, Watermelon:3
Merlot :: Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Cherry Preserves:4, Dried Cranberries / Cherries:4, Fig Jam:4, Prunes:4, Roasted Walnuts:4, Dark Chocolate:3, Dried Figs:3, Fruit Mostarda:3, Medjool Dates:3, Mustard (Dijon / Whole Grain):3
Malbec :: Candied Nuts (Pecans / Walnuts):4, Caramelized Onion Jam:4, Dark Chocolate:4, Dried Figs:4, Fig Jam:4, Prunes:4, Balsamic Glaze:3, Medjool Dates:3, Pickled Red Onions:3, Roasted Walnuts:3, Tomato Jam:3
Grenache / Garnacha :: Caramelized Onion Jam:4, Cherry Preserves:4, Fig Jam:4, Marcona Almonds:4, Medjool Dates:4, Quince Paste (Membrillo):4, Dried Figs:3, Honey:3, Olives (Castelvetrano / Kalamata):3, Piquillo Peppers:3, Prunes:3, Roasted Walnuts:3
Syrah / Shiraz :: Caramelized Onion Jam:4, Dark Chocolate:4, Fig Jam:4, Olive Tapenade:4, Pepper Jelly:4, Prunes:4, Roasted Walnuts:4, Tomato Jam:4, Candied Nuts (Pecans / Walnuts):3, Cherry Preserves:3, Hot Honey:3, Medjool Dates:3, Olives (Castelvetrano / Kalamata):3
Red Blend (Bordeaux-style) :: Caramelized Onion Jam:4, Dark Chocolate:4, Dried Figs:4, Fig Jam:4, Prunes:4, Roasted Walnuts:4, Balsamic Glaze:3, Candied Nuts (Pecans / Walnuts):3, Cherry Preserves:3, Medjool Dates:3, Mustard (Dijon / Whole Grain):3
Beaujolais (Gamay) :: Cherry Preserves:4, Cornichons:4, Fresh Grapes:4, Pickled Red Onions:4, Apple Slices:3, Dried Cranberries / Cherries:3, Fig Jam:3, Fresh Berries:3, Fruit Mostarda:3, Mustard (Dijon / Whole Grain):3, Pear Slices:3, Roasted Walnuts:3
`,

  notes: {
    wineCheese: `
Champagne (Brut) | Fresh Chèvre | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Burrata | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Fresh Mozzarella | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Boursin-style Herbed Cheese | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Brie | Acidity and bubbles cut the buttery richness
Champagne (Brut) | Camembert | Acidity and bubbles cut the buttery richness
Champagne (Brut) | Triple Cream (Brillat-Savarin) | Acidity and bubbles cut the buttery richness
Champagne (Brut) | Humboldt Fog | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Époisses | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Taleggio | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Gruyère | Crisp bubbles refresh the salty, nutty bite
Champagne (Brut) | Comté | Crisp bubbles refresh the salty, nutty bite
Champagne (Brut) | Parmigiano-Reggiano | Crisp bubbles refresh salty, nutty crystals
Champagne (Brut) | Grana Padano | Crisp bubbles refresh salty, nutty crystals
Champagne (Brut) | Asiago | Crisp bubbles refresh the salty, nutty bite
Champagne (Brut) | Piave Vecchio | Crisp bubbles refresh the salty, nutty bite
Champagne (Brut) | Aged Chèvre (Crottin) | Bubbles and acidity cut through the creaminess
Champagne (Brut) | Appenzeller | Crisp bubbles refresh the salty, nutty bite
Champagne (Brut) | Wensleydale with Cranberries | Crisp bubbles refresh the salty, nutty bite
Prosecco | Burrata | Light bubbles refresh creamy fresh cheese
Prosecco | Fresh Mozzarella | Light bubbles refresh creamy fresh cheese
Prosecco | Brie | Bubbles and acidity cut through the creaminess
Prosecco | Camembert | Bubbles and acidity cut through the creaminess
Prosecco | Triple Cream (Brillat-Savarin) | Bubbles and acidity cut through the creaminess
Prosecco | Jarlsberg | Crisp bubbles refresh the salty, nutty bite
Prosecco | Emmental | Crisp bubbles refresh the salty, nutty bite
Prosecco | Parmigiano-Reggiano | Crisp bubbles refresh the salty, nutty bite
Prosecco | Grana Padano | Crisp bubbles refresh the salty, nutty bite
Prosecco | Ricotta | Light bubbles and fruit flatter delicate, milky ricotta
Prosecco | Jack (Monterey / Pepper) | Bubbles and acidity cut through the creaminess
Cava | Fresh Chèvre | Bubbles and acidity cut through the creaminess
Cava | Burrata | Bubbles and acidity cut through the creaminess
Cava | Fresh Mozzarella | Bubbles and acidity cut through the creaminess
Cava | Boursin-style Herbed Cheese | Bubbles and acidity cut through the creaminess
Cava | Brie | Bubbles and acidity cut through the creaminess
Cava | Camembert | Bubbles and acidity cut through the creaminess
Cava | Triple Cream (Brillat-Savarin) | Bubbles and acidity cut through the creaminess
Cava | Humboldt Fog | Bubbles and acidity cut through the creaminess
Cava | Manchego | Crisp bubbles refresh the salty, nutty bite
Cava | Parmigiano-Reggiano | Crisp bubbles refresh the salty, nutty bite
Cava | Grana Padano | Crisp bubbles refresh the salty, nutty bite
Cava | Ossau-Iraty | Crisp bubbles refresh the salty, nutty bite
Cava | Drunken Goat | Crisp bubbles refresh the salty, nutty bite
Cava | Aged Goat Gouda | Crisp bubbles refresh the salty, nutty bite
Cava | Aged Chèvre (Crottin) | Bubbles and acidity cut through the creaminess
Cava | Ricotta | Bubbles and acidity cut through the creaminess
Moscato d'Asti | Roquefort | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Gorgonzola Dolce | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Gorgonzola Piccante | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Stilton | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Maytag Blue | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Cambozola | Gentle sweetness and bubbles soften the blue's bite
Moscato d'Asti | Ricotta | Bubbles and acidity cut through the creaminess
Lambrusco | Parmigiano-Reggiano | Emilia-Romagna classic: fizz and dark fruit cut the richness
Lambrusco | Grana Padano | Emilia-Romagna classic: fizz and dark fruit cut the richness
Lambrusco | Provolone | Fizz and dark fruit cut the richness
Sauvignon Blanc | Fresh Chèvre | Classic: zesty acidity mirrors the tang
Sauvignon Blanc | Burrata | Zesty acidity echoes the cheese's tang
Sauvignon Blanc | Fresh Mozzarella | Zesty acidity echoes the cheese's tang
Sauvignon Blanc | Feta | Zesty acidity echoes the cheese's tang
Sauvignon Blanc | Boursin-style Herbed Cheese | Classic: zesty acidity mirrors the tang
Sauvignon Blanc | Humboldt Fog | Classic: zesty acidity mirrors the tang
Sauvignon Blanc | Jarlsberg | Bright acidity cleanses the palate
Sauvignon Blanc | Emmental | Bright acidity cleanses the palate
Sauvignon Blanc | Parmigiano-Reggiano | Sauvignon Blanc with aged Parmesan
Sauvignon Blanc | Aged Chèvre (Crottin) | Classic: zesty acidity mirrors the tang
Sauvignon Blanc | Wensleydale with Cranberries | Bright acidity cleanses the palate
Sauvignon Blanc | Halloumi (Panoumi) | Bright acidity cleanses the palate
Pinot Grigio | Burrata | Clean and crisp, lets the milky cheese shine
Pinot Grigio | Fresh Mozzarella | Clean and crisp, lets the milky cheese shine
Pinot Grigio | Havarti | Bright acidity cleanses the palate
Pinot Grigio | Asiago | Bright acidity cleanses the palate
Pinot Grigio | Provolone | Bright acidity cleanses the palate
Pinot Grigio | Piave Vecchio | Bright acidity cleanses the palate
Pinot Grigio | Ricotta | Zesty acidity echoes the cheese's tang
Albariño | Fresh Chèvre | Zesty acidity echoes the cheese's tang
Albariño | Feta | Saline, citrusy wine suits briny feta
Albariño | Boursin-style Herbed Cheese | Zesty acidity echoes the cheese's tang
Albariño | Humboldt Fog | Zesty acidity echoes the cheese's tang
Albariño | Manchego | Bright acidity cleanses the palate
Albariño | Ossau-Iraty | Bright acidity cleanses the palate
Albariño | Aged Chèvre (Crottin) | Zesty acidity echoes the cheese's tang
Albariño | Halloumi (Panoumi) | Bright acidity cleanses the palate
Grüner Veltliner | Fresh Chèvre | Zesty acidity echoes the cheese's tang
Grüner Veltliner | Feta | Zesty acidity echoes the cheese's tang
Grüner Veltliner | Boursin-style Herbed Cheese | Zesty acidity echoes the cheese's tang
Grüner Veltliner | Humboldt Fog | Zesty acidity echoes the cheese's tang
Grüner Veltliner | Fontina | Bright acidity cleanses the palate
Grüner Veltliner | Raclette | Bright acidity cleanses the palate
Grüner Veltliner | Jarlsberg | Bright acidity cleanses the palate
Grüner Veltliner | Gruyère | Bright acidity cleanses the palate
Grüner Veltliner | Comté | Bright acidity cleanses the palate
Grüner Veltliner | Emmental | Bright acidity cleanses the palate
Grüner Veltliner | Aged Chèvre (Crottin) | Zesty acidity echoes the cheese's tang
Grüner Veltliner | Appenzeller | Bright acidity cleanses the palate
Grüner Veltliner | Halloumi (Panoumi) | Bright acidity cleanses the palate
Grüner Veltliner | Jack (Monterey / Pepper) | Bright acidity cleanses the palate
Vermentino | Fresh Chèvre | Zesty acidity echoes the cheese's tang
Vermentino | Burrata | Zesty acidity echoes the cheese's tang
Vermentino | Fresh Mozzarella | Zesty acidity echoes the cheese's tang
Vermentino | Feta | Zesty acidity echoes the cheese's tang
Vermentino | Boursin-style Herbed Cheese | Zesty acidity echoes the cheese's tang
Vermentino | Humboldt Fog | Zesty acidity echoes the cheese's tang
Vermentino | Pecorino Toscano | Bright acidity cleanses the palate
Vermentino | Pecorino Romano | Bright acidity cleanses the palate
Vermentino | Aged Chèvre (Crottin) | Zesty acidity echoes the cheese's tang
Vermentino | Ricotta | Zesty acidity echoes the cheese's tang
Vermentino | Halloumi (Panoumi) | Bright acidity cleanses the palate
Dry Riesling | Feta | Zesty acidity echoes the cheese's tang
Dry Riesling | Havarti | Riesling with aged Havarti
Dry Riesling | Fontina | Alpine classic: acidity cuts the melty richness
Dry Riesling | Raclette | Alpine classic: acidity cuts the melty richness
Dry Riesling | Jarlsberg | Bright acidity cleanses the palate
Dry Riesling | Gruyère | Alpine tradition: acidity lifts the richness
Dry Riesling | Comté | Alpine tradition: acidity lifts the richness
Dry Riesling | Emmental | Bright acidity cleanses the palate
Dry Riesling | Parmigiano-Reggiano | Bright acidity cleanses the palate
Dry Riesling | Grana Padano | Bright acidity cleanses the palate
Dry Riesling | Appenzeller | Alpine tradition: acidity lifts the richness
Off-Dry Riesling | Époisses | A touch of sweetness soothes the funk
Off-Dry Riesling | Taleggio | A touch of sweetness soothes the funk
Off-Dry Riesling | Havarti | Semi-sweet Riesling with creamy Havarti
Off-Dry Riesling | Young Gouda | A hint of sweetness balances salt and richness
Off-Dry Riesling | Jarlsberg | A hint of sweetness balances salt and richness
Off-Dry Riesling | Gruyère | A hint of sweetness balances salt and richness
Off-Dry Riesling | Comté | A hint of sweetness balances salt and richness
Off-Dry Riesling | Emmental | A hint of sweetness balances salt and richness
Off-Dry Riesling | Mild Cheddar | A hint of sweetness balances salt and richness
Off-Dry Riesling | Aged Sharp Cheddar | A hint of sweetness balances salt and richness
Off-Dry Riesling | Smoked Gouda | A hint of sweetness balances salt and richness
Off-Dry Riesling | Aged Gouda | A hint of sweetness balances salt and richness
Off-Dry Riesling | Mimolette | A hint of sweetness balances salt and richness
Off-Dry Riesling | Roquefort | A touch of sweetness soothes the pungency
Off-Dry Riesling | Gorgonzola Dolce | A touch of sweetness soothes the pungency
Off-Dry Riesling | Gorgonzola Piccante | A touch of sweetness soothes the pungency
Off-Dry Riesling | Stilton | A touch of sweetness soothes the pungency
Off-Dry Riesling | Maytag Blue | A touch of sweetness soothes the pungency
Off-Dry Riesling | Cambozola | A touch of sweetness soothes the pungency
Off-Dry Riesling | Appenzeller | A hint of sweetness balances salt and richness
Off-Dry Riesling | Double Gloucester | A hint of sweetness balances salt and richness
Off-Dry Riesling | Wensleydale with Cranberries | Fruity sweetness flatters crumbly, honeyed cheese
Off-Dry Riesling | Ricotta | A hint of sweetness balances salt and richness
Off-Dry Riesling | Jack (Monterey / Pepper) | A touch of sugar tames the spice
Chenin Blanc | Fresh Chèvre | A hint of sweetness balances salt and richness
Chenin Blanc | Boursin-style Herbed Cheese | A hint of sweetness balances salt and richness
Chenin Blanc | Humboldt Fog | A hint of sweetness balances salt and richness
Chenin Blanc | Époisses | A touch of sweetness soothes the pungency
Chenin Blanc | Taleggio | A touch of sweetness soothes the pungency
Chenin Blanc | Gruyère | A hint of sweetness balances salt and richness
Chenin Blanc | Comté | A hint of sweetness balances salt and richness
Chenin Blanc | Drunken Goat | A hint of sweetness balances salt and richness
Chenin Blanc | Aged Goat Gouda | A hint of sweetness balances salt and richness
Chenin Blanc | Aged Chèvre (Crottin) | A hint of sweetness balances salt and richness
Chenin Blanc | Appenzeller | A hint of sweetness balances salt and richness
Chenin Blanc | Wensleydale with Cranberries | A hint of sweetness balances salt and richness
Chenin Blanc | Ricotta | A hint of sweetness balances salt and richness
Chenin Blanc | Jack (Monterey / Pepper) | A hint of sweetness tames the heat
Unoaked Chardonnay (Chablis) | Fresh Chèvre | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Burrata | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Fresh Mozzarella | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Boursin-style Herbed Cheese | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Brie | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Camembert | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Triple Cream (Brillat-Savarin) | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Humboldt Fog | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Fontina | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Raclette | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Jarlsberg | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Gruyère | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Comté | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Emmental | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Pecorino Romano | Chardonnay with Pecorino Romano
Unoaked Chardonnay (Chablis) | Aged Chèvre (Crottin) | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Appenzeller | Crisp, mineral edge cuts through the richness
Unoaked Chardonnay (Chablis) | Wensleydale with Cranberries | Crisp, mineral edge cuts through the richness
Oaked Chardonnay | Brie | Creamy texture meets creamy texture
Oaked Chardonnay | Camembert | Creamy texture meets creamy texture
Oaked Chardonnay | Triple Cream (Brillat-Savarin) | Creamy texture meets creamy texture
Oaked Chardonnay | Havarti | Chardonnay with aged Havarti
Oaked Chardonnay | Young Gouda | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Jarlsberg | A classic: butter meets nuttiness
Oaked Chardonnay | Gruyère | Rich white echoes the toasty, nutty depth
Oaked Chardonnay | Comté | Rich white echoes the toasty, nutty depth
Oaked Chardonnay | Emmental | A classic: butter meets nuttiness
Oaked Chardonnay | Mild Cheddar | Buttery wine, creamy and nutty cheddar
Oaked Chardonnay | Aged Sharp Cheddar | Buttery wine, creamy and nutty cheddar
Oaked Chardonnay | Smoked Gouda | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Aged Gouda | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Manchego | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Pecorino Romano | Chardonnay with Pecorino Romano
Oaked Chardonnay | Parmigiano-Reggiano | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Grana Padano | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Mimolette | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Ossau-Iraty | Rich texture matches the cheese's creaminess and nutty depth
Oaked Chardonnay | Appenzeller | Rich white echoes the toasty, nutty depth
Oaked Chardonnay | Double Gloucester | Buttery wine, creamy and nutty cheddar
Viognier | Jarlsberg | Rich texture matches the cheese's creaminess and nutty depth
Viognier | Gruyère | Rich texture matches the cheese's creaminess and nutty depth
Viognier | Comté | Rich texture matches the cheese's creaminess and nutty depth
Viognier | Emmental | Rich texture matches the cheese's creaminess and nutty depth
Viognier | Appenzeller | Rich texture matches the cheese's creaminess and nutty depth
Gewürztraminer | Époisses | Aromatic spice stands up to the pungency
Gewürztraminer | Taleggio | Aromatic spice stands up to the pungency
Gewürztraminer | Gruyère | A hint of sweetness balances salt and richness
Gewürztraminer | Comté | A hint of sweetness balances salt and richness
Gewürztraminer | Appenzeller | A hint of sweetness balances salt and richness
Gewürztraminer | Wensleydale with Cranberries | A hint of sweetness balances salt and richness
Gewürztraminer | Jack (Monterey / Pepper) | A hint of sweetness tames the heat
Dry Rosé | Fresh Chèvre | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Burrata | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Fresh Mozzarella | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Feta | Dry rosé is a classic with brined cheeses
Dry Rosé | Boursin-style Herbed Cheese | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Brie | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Camembert | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Triple Cream (Brillat-Savarin) | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Humboldt Fog | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Manchego | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Ossau-Iraty | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Aged Chèvre (Crottin) | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Ricotta | Fresh red fruit and acidity keep it light and bright
Dry Rosé | Halloumi (Panoumi) | Fresh, fruity rosé handles salty grilled cheese
Dry Rosé | Jack (Monterey / Pepper) | Fresh red fruit and acidity keep it light and bright
Beaujolais (Gamay) | Brie | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Camembert | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Triple Cream (Brillat-Savarin) | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Époisses | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Taleggio | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Havarti | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Fontina | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Raclette | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Jarlsberg | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Emmental | Soft tannins and bright fruit won't overwhelm
Beaujolais (Gamay) | Wensleydale with Cranberries | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Brie | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Camembert | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Triple Cream (Brillat-Savarin) | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Époisses | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Taleggio | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Fontina | Light red keeps pace with nutty, earthy flavors
Pinot Noir | Young Gouda | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Raclette | Light red keeps pace with nutty, earthy flavors
Pinot Noir | Jarlsberg | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Gruyère | Silky red fruit complements brown-butter nuttiness
Pinot Noir | Comté | Silky red fruit complements brown-butter nuttiness
Pinot Noir | Emmental | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Mild Cheddar | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Aged Sharp Cheddar | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Smoked Gouda | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Aged Gouda | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Manchego | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Mimolette | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Ossau-Iraty | Soft tannins and bright fruit won't overwhelm
Pinot Noir | Appenzeller | Silky red fruit complements brown-butter nuttiness
Pinot Noir | Double Gloucester | Soft tannins and bright fruit won't overwhelm
Sangiovese / Chianti | Fontina | Soft tannins and bright fruit won't overwhelm
Sangiovese / Chianti | Raclette | Soft tannins and bright fruit won't overwhelm
Sangiovese / Chianti | Pecorino Romano | A savory Tuscan classic with Pecorino Romano
Sangiovese / Chianti | Parmigiano-Reggiano | Chianti with aged Parmesan
Sangiovese / Chianti | Asiago | Soft tannins and bright fruit won't overwhelm
Sangiovese / Chianti | Provolone | Italian pairing: savory acidity with mild sharpness
Sangiovese / Chianti | Piave Vecchio | Soft tannins and bright fruit won't overwhelm
Merlot | Havarti | A good match for aged Havarti
Merlot | Young Gouda | Soft tannins and bright fruit won't overwhelm
Merlot | Mild Cheddar | Soft tannins and bright fruit won't overwhelm
Merlot | Aged Sharp Cheddar | Soft tannins and bright fruit won't overwhelm
Merlot | Smoked Gouda | Soft tannins and bright fruit won't overwhelm
Merlot | Aged Gouda | Soft tannins and bright fruit won't overwhelm
Merlot | Pecorino Romano | Soft tannins tame the salt of Pecorino Romano
Merlot | Parmigiano-Reggiano | Soft tannins and bright fruit won't overwhelm
Merlot | Grana Padano | Soft tannins and bright fruit won't overwhelm
Merlot | Asiago | Soft tannins and bright fruit won't overwhelm
Merlot | Provolone | Soft tannins and bright fruit won't overwhelm
Merlot | Piave Vecchio | Soft tannins and bright fruit won't overwhelm
Merlot | Mimolette | Soft tannins and bright fruit won't overwhelm
Merlot | Double Gloucester | Soft tannins and bright fruit won't overwhelm
Grenache / Garnacha | Manchego | Ripe red fruit suits nutty sheep's milk
Grenache / Garnacha | Pecorino Toscano | Soft tannins and bright fruit won't overwhelm
Grenache / Garnacha | Pecorino Romano | Soft tannins and bright fruit won't overwhelm
Grenache / Garnacha | Ossau-Iraty | Ripe red fruit suits nutty sheep's milk
Grenache / Garnacha | Drunken Goat | Soft tannins and bright fruit won't overwhelm
Grenache / Garnacha | Aged Goat Gouda | Soft tannins and bright fruit won't overwhelm
Grenache / Garnacha | Halloumi (Panoumi) | Soft tannins and bright fruit won't overwhelm
Tempranillo / Rioja | Manchego | Spanish classic: what grows together goes together
Tempranillo / Rioja | Ossau-Iraty | Spanish classic: what grows together goes together
Tempranillo / Rioja | Drunken Goat | Soft tannins and bright fruit won't overwhelm
Tempranillo / Rioja | Aged Goat Gouda | Soft tannins and bright fruit won't overwhelm
Zinfandel | Young Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Mild Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Aged Sharp Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Smoked Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Aged Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Pecorino Toscano | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Pecorino Romano | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Parmigiano-Reggiano | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Grana Padano | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Asiago | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Provolone | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Piave Vecchio | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Mimolette | Firm tannins cut the fat; bold fruit matches the intensity
Zinfandel | Double Gloucester | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Young Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Mild Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Aged Sharp Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Smoked Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Aged Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Mimolette | Firm tannins cut the fat; bold fruit matches the intensity
Malbec | Double Gloucester | Firm tannins cut the fat; bold fruit matches the intensity
Syrah / Shiraz | Young Gouda | Smoky, peppery fruit meets savory, caramelized cheese
Syrah / Shiraz | Mild Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Syrah / Shiraz | Aged Sharp Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Syrah / Shiraz | Smoked Gouda | Smoky, peppery fruit meets savory, caramelized cheese
Syrah / Shiraz | Aged Gouda | Smoky, peppery fruit meets savory, caramelized cheese
Syrah / Shiraz | Provolone | Firm tannins cut the fat; bold fruit matches the intensity
Syrah / Shiraz | Mimolette | Smoky, peppery fruit meets savory, caramelized cheese
Syrah / Shiraz | Double Gloucester | Firm tannins cut the fat; bold fruit matches the intensity
Cabernet Sauvignon | Young Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Cabernet Sauvignon | Mild Cheddar | Tannins meet fat; bold fruit matches the sharpness
Cabernet Sauvignon | Aged Sharp Cheddar | Tannins meet fat; bold fruit matches the sharpness
Cabernet Sauvignon | Smoked Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Cabernet Sauvignon | Aged Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Cabernet Sauvignon | Mimolette | Firm tannins cut the fat; bold fruit matches the intensity
Cabernet Sauvignon | Double Gloucester | Tannins meet fat; bold fruit matches the sharpness
Red Blend (Bordeaux-style) | Havarti | Bordeaux with aged Havarti
Red Blend (Bordeaux-style) | Young Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Mild Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Aged Sharp Cheddar | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Smoked Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Aged Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Mimolette | Firm tannins cut the fat; bold fruit matches the intensity
Red Blend (Bordeaux-style) | Double Gloucester | Firm tannins cut the fat; bold fruit matches the intensity
Nebbiolo / Barolo | Fontina | Structure and savory depth match the cheese's character
Nebbiolo / Barolo | Raclette | Structure and savory depth match the cheese's character
Nebbiolo / Barolo | Parmigiano-Reggiano | Structured Piedmont red meets crystalline savoriness
Nebbiolo / Barolo | Grana Padano | Structured Piedmont red meets crystalline savoriness
Nebbiolo / Barolo | Asiago | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Young Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Smoked Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Aged Gouda | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Pecorino Toscano | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Pecorino Romano | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Parmigiano-Reggiano | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Grana Padano | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Asiago | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Mimolette | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Roquefort | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Gorgonzola Dolce | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Gorgonzola Piccante | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Stilton | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Maytag Blue | Firm tannins cut the fat; bold fruit matches the intensity
Amarone / Ripasso | Cambozola | Firm tannins cut the fat; bold fruit matches the intensity
Fino / Manzanilla Sherry | Manchego | Salty, nutty sherry echoes the cheese
Fino / Manzanilla Sherry | Ossau-Iraty | Salty, nutty sherry echoes the cheese
Oloroso Sherry | Young Gouda | Salty, nutty notes echo the cheese
Oloroso Sherry | Gruyère | Salty, nutty notes echo the cheese
Oloroso Sherry | Comté | Salty, nutty notes echo the cheese
Oloroso Sherry | Smoked Gouda | Salty, nutty notes echo the cheese
Oloroso Sherry | Aged Gouda | Salty, nutty notes echo the cheese
Oloroso Sherry | Manchego | Salty, nutty notes echo the cheese
Oloroso Sherry | Parmigiano-Reggiano | Salty, nutty notes echo the cheese
Oloroso Sherry | Grana Padano | Salty, nutty notes echo the cheese
Oloroso Sherry | Mimolette | Salty, nutty notes echo the cheese
Oloroso Sherry | Ossau-Iraty | Salty, nutty notes echo the cheese
Oloroso Sherry | Roquefort | Salty, nutty notes echo the cheese
Oloroso Sherry | Gorgonzola Dolce | Salty, nutty notes echo the cheese
Oloroso Sherry | Gorgonzola Piccante | Salty, nutty notes echo the cheese
Oloroso Sherry | Stilton | Salty, nutty notes echo the cheese
Oloroso Sherry | Maytag Blue | Salty, nutty notes echo the cheese
Oloroso Sherry | Cambozola | Salty, nutty notes echo the cheese
Oloroso Sherry | Appenzeller | Salty, nutty notes echo the cheese
Madeira | Young Gouda | Roasted-nut and caramel notes complement the cheese
Madeira | Gruyère | Roasted-nut and caramel notes complement the cheese
Madeira | Comté | Roasted-nut and caramel notes complement the cheese
Madeira | Smoked Gouda | Roasted-nut and caramel notes complement the cheese
Madeira | Aged Gouda | Roasted-nut and caramel notes complement the cheese
Madeira | Pecorino Toscano | Roasted-nut and caramel notes complement the cheese
Madeira | Pecorino Romano | Roasted-nut and caramel notes complement the cheese
Madeira | Parmigiano-Reggiano | Roasted-nut and caramel notes complement the cheese
Madeira | Grana Padano | Roasted-nut and caramel notes complement the cheese
Madeira | Mimolette | Roasted-nut and caramel notes complement the cheese
Madeira | Roquefort | Roasted-nut and caramel notes complement the cheese
Madeira | Gorgonzola Dolce | Roasted-nut and caramel notes complement the cheese
Madeira | Gorgonzola Piccante | Roasted-nut and caramel notes complement the cheese
Madeira | Stilton | Roasted-nut and caramel notes complement the cheese
Madeira | Maytag Blue | Roasted-nut and caramel notes complement the cheese
Madeira | Cambozola | Roasted-nut and caramel notes complement the cheese
Madeira | Appenzeller | Roasted-nut and caramel notes complement the cheese
Ruby Port | Mild Cheddar | Nutty, caramel sweetness mirrors the aged cheese
Ruby Port | Aged Sharp Cheddar | Nutty, caramel sweetness mirrors the aged cheese
Ruby Port | Roquefort | Sweet berry fruit tames the sharpness
Ruby Port | Gorgonzola Dolce | Sweet berry fruit tames the sharpness
Ruby Port | Gorgonzola Piccante | Sweet berry fruit tames the sharpness
Ruby Port | Stilton | Sweet berry fruit tames the sharpness
Ruby Port | Maytag Blue | Sweet berry fruit tames the sharpness
Ruby Port | Cambozola | Sweet berry fruit tames the sharpness
Ruby Port | Double Gloucester | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Young Gouda | Nutty caramel notes mirror aged Gouda
Tawny Port | Mild Cheddar | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Aged Sharp Cheddar | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Smoked Gouda | Nutty caramel notes mirror aged Gouda
Tawny Port | Aged Gouda | Nutty caramel notes mirror aged Gouda
Tawny Port | Parmigiano-Reggiano | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Grana Padano | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Mimolette | Nutty caramel notes mirror aged Gouda
Tawny Port | Drunken Goat | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Aged Goat Gouda | Nutty, caramel sweetness mirrors the aged cheese
Tawny Port | Roquefort | Nutty caramel sweetness against salty blue
Tawny Port | Gorgonzola Dolce | Nutty caramel sweetness against salty blue
Tawny Port | Gorgonzola Piccante | Nutty caramel sweetness against salty blue
Tawny Port | Stilton | Nutty caramel sweetness against salty blue
Tawny Port | Maytag Blue | Nutty caramel sweetness against salty blue
Tawny Port | Cambozola | Nutty caramel sweetness against salty blue
Tawny Port | Double Gloucester | Nutty, caramel sweetness mirrors the aged cheese
Sauternes / Late Harvest | Roquefort | Classic: honeyed sweetness balances the salt
Sauternes / Late Harvest | Gorgonzola Dolce | Classic: honeyed sweetness balances the salt
Sauternes / Late Harvest | Gorgonzola Piccante | Classic: honeyed sweetness balances the salt
Sauternes / Late Harvest | Stilton | Classic: honeyed sweetness balances the salt
Sauternes / Late Harvest | Maytag Blue | Classic: honeyed sweetness balances the salt
Sauternes / Late Harvest | Cambozola | Classic: honeyed sweetness balances the salt
Vin Santo | Pecorino Toscano | Tuscan tradition: nutty sweetness against salty cheese
Vin Santo | Pecorino Romano | Tuscan tradition: nutty sweetness against salty cheese
Vin Santo | Roquefort | Sweetness balances the salt and funk
Vin Santo | Gorgonzola Dolce | Sweetness balances the salt and funk
Vin Santo | Gorgonzola Piccante | Sweetness balances the salt and funk
Vin Santo | Stilton | Sweetness balances the salt and funk
Vin Santo | Maytag Blue | Sweetness balances the salt and funk
Vin Santo | Cambozola | Sweetness balances the salt and funk
Vin Santo | Ricotta | Sweetness contrasts with the salty, savory cheese
Pedro Ximénez Sherry | Young Gouda | Nutty, caramel sweetness mirrors the aged cheese
Pedro Ximénez Sherry | Smoked Gouda | Nutty, caramel sweetness mirrors the aged cheese
Pedro Ximénez Sherry | Aged Gouda | Nutty, caramel sweetness mirrors the aged cheese
Pedro Ximénez Sherry | Mimolette | Nutty, caramel sweetness mirrors the aged cheese
Pedro Ximénez Sherry | Roquefort | Raisined sweetness meets salty funk
Pedro Ximénez Sherry | Gorgonzola Dolce | Raisined sweetness meets salty funk
Pedro Ximénez Sherry | Gorgonzola Piccante | Raisined sweetness meets salty funk
Pedro Ximénez Sherry | Stilton | Raisined sweetness meets salty funk
Pedro Ximénez Sherry | Maytag Blue | Raisined sweetness meets salty funk
Pedro Ximénez Sherry | Cambozola | Raisined sweetness meets salty funk
`,
    cheeseCondiment: `
Fresh Chèvre | Fig Jam | Fig preserves on a cracker with goat cheese
Fresh Chèvre | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Fresh Chèvre | Honey | Honey and tangy goat cheese is a classic
Fresh Chèvre | Hot Honey | Sweet heat plays against the salty, savory cheese
Fresh Chèvre | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Fresh Chèvre | Olives (Castelvetrano / Kalamata) | A fresh-cut olive adds brininess
Fresh Chèvre | Fresh Figs | Juicy freshness resets the palate
Fresh Chèvre | Fresh Berries | Juicy freshness resets the palate
Fresh Chèvre | Pear Slices | Juicy freshness resets the palate
Fresh Chèvre | Pomegranate Arils | Tart, juicy seeds brighten rich cheese
Fresh Chèvre | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Fresh Chèvre | Medjool Dates | Honey goat cheese with dates
Fresh Chèvre | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Fresh Chèvre | Roasted Walnuts | Toasty crunch adds texture contrast
Burrata | Tomato Jam | Sweet-tart fruit cuts the creaminess
Burrata | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Burrata | Basil Pesto | Fresh, herby richness suits the cheese
Burrata | Olive Oil & Flaky Salt | Fresh, herby richness suits the cheese
Burrata | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Burrata | Marinated Artichokes | Acid and brine cut through the richness
Burrata | Sun-Dried Tomatoes | Acid and brine cut through the richness
Burrata | Fresh Figs | Juicy freshness resets the palate
Fresh Mozzarella | Tomato Jam | Sweet-tart fruit cuts the creaminess
Fresh Mozzarella | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Fresh Mozzarella | Basil Pesto | Fresh, herby richness suits the cheese
Fresh Mozzarella | Olive Oil & Flaky Salt | Fresh, herby richness suits the cheese
Fresh Mozzarella | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Fresh Mozzarella | Marinated Artichokes | Acid and brine cut through the richness
Fresh Mozzarella | Sun-Dried Tomatoes | Acid and brine cut through the richness
Fresh Mozzarella | Fresh Figs | Juicy freshness resets the palate
Feta | Honey | Sweetness balances the salt
Feta | Hot Honey | Sweet heat plays against the salty, savory cheese
Feta | Olive Oil & Flaky Salt | Fresh, herby richness suits the cheese
Feta | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Feta | Marinated Artichokes | Acid and brine cut through the richness
Feta | Piquillo Peppers | Acid and brine cut through the richness
Feta | Sun-Dried Tomatoes | Acid and brine cut through the richness
Feta | Fresh Grapes | Juicy freshness resets the palate
Feta | Watermelon | Watermelon and mint with feta
Feta | Cucumber Slices | Juicy freshness resets the palate
Boursin-style Herbed Cheese | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Boursin-style Herbed Cheese | Honey | Honey and tangy goat cheese is a classic
Boursin-style Herbed Cheese | Hot Honey | Sweet heat plays against the salty, savory cheese
Boursin-style Herbed Cheese | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Boursin-style Herbed Cheese | Fresh Figs | Juicy freshness resets the palate
Boursin-style Herbed Cheese | Fresh Berries | Juicy freshness resets the palate
Boursin-style Herbed Cheese | Pear Slices | Juicy freshness resets the palate
Boursin-style Herbed Cheese | Pomegranate Arils | Tart, juicy seeds brighten rich cheese
Boursin-style Herbed Cheese | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Boursin-style Herbed Cheese | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Boursin-style Herbed Cheese | Roasted Walnuts | Toasty crunch adds texture contrast
Brie | Fig Jam | Sweet-tart fruit cuts the creaminess
Brie | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Brie | Cherry Preserves | Sweet-tart fruit cuts the creaminess
Brie | Pear Preserves | Brie on a baguette with pear preserves
Brie | Honey | Honey-whipped Brie bites
Brie | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Brie | Balsamic Glaze | Balsamic with honey-whipped Brie
Brie | Fresh Grapes | Juicy freshness resets the palate
Brie | Fresh Figs | Juicy freshness resets the palate
Brie | Fresh Berries | Juicy freshness resets the palate
Brie | Apple Slices | Juicy freshness resets the palate
Brie | Pear Slices | Juicy freshness resets the palate
Brie | Dried Figs | Figs cooked in wine and balsamic on whipped Brie
Brie | Dried Cranberries / Cherries | Baked Brie with cooked cranberries and walnuts
Brie | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Brie | Roasted Walnuts | Baked Brie with cranberries and walnuts
Camembert | Fig Jam | Sweet-tart fruit cuts the creaminess
Camembert | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Camembert | Cherry Preserves | Sweet-tart fruit cuts the creaminess
Camembert | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Camembert | Fresh Grapes | Juicy freshness resets the palate
Camembert | Fresh Figs | Juicy freshness resets the palate
Camembert | Fresh Berries | Juicy freshness resets the palate
Camembert | Apple Slices | Juicy freshness resets the palate
Camembert | Pear Slices | Juicy freshness resets the palate
Camembert | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Triple Cream (Brillat-Savarin) | Fig Jam | Sweet-tart fruit cuts the creaminess
Triple Cream (Brillat-Savarin) | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Triple Cream (Brillat-Savarin) | Cherry Preserves | Sweet-tart fruit cuts the creaminess
Triple Cream (Brillat-Savarin) | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Triple Cream (Brillat-Savarin) | Fresh Grapes | Juicy freshness resets the palate
Triple Cream (Brillat-Savarin) | Fresh Figs | Juicy freshness resets the palate
Triple Cream (Brillat-Savarin) | Fresh Berries | Juicy freshness resets the palate
Triple Cream (Brillat-Savarin) | Apple Slices | Juicy freshness resets the palate
Triple Cream (Brillat-Savarin) | Pear Slices | Juicy freshness resets the palate
Triple Cream (Brillat-Savarin) | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Humboldt Fog | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Humboldt Fog | Honey | Honey and tangy goat cheese is a classic
Humboldt Fog | Hot Honey | Sweet heat plays against the salty, savory cheese
Humboldt Fog | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Humboldt Fog | Fresh Figs | Juicy freshness resets the palate
Humboldt Fog | Fresh Berries | Juicy freshness resets the palate
Humboldt Fog | Pear Slices | Juicy freshness resets the palate
Humboldt Fog | Pomegranate Arils | Tart, juicy seeds brighten rich cheese
Humboldt Fog | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Humboldt Fog | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Humboldt Fog | Roasted Walnuts | Toasty crunch adds texture contrast
Époisses | Fig Jam | Sweet-tart fruit brightens the cheese
Époisses | Caramelized Onion Jam | Sweet-tart fruit brightens the cheese
Époisses | Fruit Mostarda | Sweet-tart fruit brightens the cheese
Époisses | Honey | Floral sweetness contrasts the savory cheese
Époisses | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Époisses | Cornichons | Acid and brine cut through the richness
Époisses | Pickled Red Onions | Acid and brine cut through the richness
Époisses | Apple Slices | Juicy freshness resets the palate
Époisses | Pear Slices | Juicy freshness resets the palate
Époisses | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Époisses | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Époisses | Roasted Walnuts | Toasty crunch adds texture contrast
Taleggio | Fig Jam | Sweet-tart fruit brightens the cheese
Taleggio | Caramelized Onion Jam | Sweet-tart fruit brightens the cheese
Taleggio | Fruit Mostarda | Sweet-tart fruit brightens the cheese
Taleggio | Honey | Floral sweetness contrasts the savory cheese
Taleggio | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Taleggio | Cornichons | Acid and brine cut through the richness
Taleggio | Pickled Red Onions | Acid and brine cut through the richness
Taleggio | Apple Slices | Juicy freshness resets the palate
Taleggio | Pear Slices | Juicy freshness resets the palate
Taleggio | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Taleggio | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Taleggio | Roasted Walnuts | Toasty crunch adds texture contrast
Havarti | Fig Jam | Sweet-tart fruit brightens the cheese
Havarti | Apricot & Peach Preserves | Sweet-tart fruit brightens the cheese
Havarti | Pear Preserves | Sweet-tart fruit brightens the cheese
Havarti | Caramelized Onion Jam | Sweet-tart fruit brightens the cheese
Havarti | Honey | Floral sweetness contrasts the savory cheese
Havarti | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Havarti | Cornichons | Acid and brine cut through the richness
Havarti | Pickled Red Onions | Acid and brine cut through the richness
Havarti | Fresh Grapes | Juicy freshness resets the palate
Havarti | Apple Slices | Tart apples with creamy Havarti
Havarti | Pear Slices | Juicy freshness resets the palate
Havarti | Cucumber Slices | Cucumbers with Havarti
Havarti | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Havarti | Prunes | Chewy, concentrated sweetness balances the savory depth
Havarti | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Havarti | Roasted Walnuts | Toasty crunch adds texture contrast
Fontina | Caramelized Onion Jam | Sweet-tart fruit brightens the cheese
Fontina | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Fontina | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Fontina | Cornichons | Acid and brine cut through the richness
Fontina | Pickled Red Onions | Acid and brine cut through the richness
Fontina | Pear Slices | Juicy freshness resets the palate
Fontina | Roasted Walnuts | Toasty crunch adds texture contrast
Young Gouda | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Young Gouda | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Young Gouda | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Young Gouda | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Young Gouda | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Young Gouda | Maple Syrup | Smoky-sweet syrup plays off the cheese
Young Gouda | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Young Gouda | Fresh Grapes | Juicy freshness resets the palate
Young Gouda | Apple Slices | Juicy freshness resets the palate
Young Gouda | Pear Slices | Juicy freshness resets the palate
Young Gouda | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Young Gouda | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Young Gouda | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Young Gouda | Prunes | Chewy, concentrated sweetness balances the savory depth
Young Gouda | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Young Gouda | Roasted Walnuts | Toasty crunch adds texture contrast
Young Gouda | Dark Chocolate | Bittersweet richness against salty depth
Raclette | Caramelized Onion Jam | Sweet-tart fruit brightens the cheese
Raclette | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Raclette | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Raclette | Cornichons | Acid and brine cut through the richness
Raclette | Pickled Red Onions | Acid and brine cut through the richness
Raclette | Pear Slices | Juicy freshness resets the palate
Raclette | Roasted Walnuts | Toasty crunch adds texture contrast
Jarlsberg | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Jarlsberg | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Jarlsberg | Cornichons | Acid and brine cut through the richness
Jarlsberg | Pickled Red Onions | Acid and brine cut through the richness
Jarlsberg | Fresh Grapes | Juicy freshness resets the palate
Jarlsberg | Apple Slices | Juicy freshness resets the palate
Jarlsberg | Pear Slices | Juicy freshness resets the palate
Jarlsberg | Roasted Walnuts | Toasty crunch adds texture contrast
Gruyère | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Gruyère | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Gruyère | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Gruyère | Honey | Sweetness balances the salt
Gruyère | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Gruyère | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Gruyère | Cornichons | Acid and brine cut through the richness
Gruyère | Pickled Red Onions | Acid and brine cut through the richness
Gruyère | Fresh Grapes | Juicy freshness resets the palate
Gruyère | Apple Slices | Juicy freshness resets the palate
Gruyère | Pear Slices | Juicy freshness resets the palate
Gruyère | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Gruyère | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Gruyère | Prunes | Chewy, concentrated sweetness balances the savory depth
Gruyère | Roasted Walnuts | Toasty crunch adds texture contrast
Comté | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Comté | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Comté | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Comté | Honey | Sweetness balances the salt
Comté | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Comté | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Comté | Cornichons | Acid and brine cut through the richness
Comté | Pickled Red Onions | Acid and brine cut through the richness
Comté | Fresh Grapes | Juicy freshness resets the palate
Comté | Apple Slices | Juicy freshness resets the palate
Comté | Pear Slices | Juicy freshness resets the palate
Comté | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Comté | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Comté | Prunes | Chewy, concentrated sweetness balances the savory depth
Comté | Roasted Walnuts | Toasty crunch adds texture contrast
Emmental | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Emmental | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Emmental | Cornichons | Acid and brine cut through the richness
Emmental | Pickled Red Onions | Acid and brine cut through the richness
Emmental | Fresh Grapes | Juicy freshness resets the palate
Emmental | Apple Slices | Juicy freshness resets the palate
Emmental | Pear Slices | Juicy freshness resets the palate
Emmental | Roasted Walnuts | Toasty crunch adds texture contrast
Mild Cheddar | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Apricot & Peach Preserves | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Orange Marmalade | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Mango Chutney | Fruit sweetness plays against the nutty, salty cheese
Mild Cheddar | Hot Honey | Sweet heat plays against the salty, savory cheese
Mild Cheddar | Maple Syrup | Smoky-sweet syrup plays off the cheese
Mild Cheddar | Cornichons | Acid and brine cut through the richness
Mild Cheddar | Pickled Red Onions | Acid and brine cut through the richness
Mild Cheddar | Pear Slices | Juicy freshness resets the palate
Mild Cheddar | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Mild Cheddar | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Mild Cheddar | Roasted Walnuts | Toasty crunch adds texture contrast
Aged Sharp Cheddar | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Apricot & Peach Preserves | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Orange Marmalade | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Caramelized Onion Jam | Caramelized onions with sharp cheddar
Aged Sharp Cheddar | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Mango Chutney | Fruit sweetness plays against the nutty, salty cheese
Aged Sharp Cheddar | Hot Honey | Sweet heat plays against the salty, savory cheese
Aged Sharp Cheddar | Maple Syrup | Smoky-sweet syrup plays off the cheese
Aged Sharp Cheddar | Mustard (Dijon / Whole Grain) | Dijon with sharp cheddar
Aged Sharp Cheddar | Cornichons | Acid and brine cut through the richness
Aged Sharp Cheddar | Pickled Red Onions | Acid and brine cut through the richness
Aged Sharp Cheddar | Apple Slices | Green apples with sharp cheddar
Aged Sharp Cheddar | Pear Slices | Juicy freshness resets the palate
Aged Sharp Cheddar | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Aged Sharp Cheddar | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Aged Sharp Cheddar | Roasted Walnuts | Toasty crunch adds texture contrast
Smoked Gouda | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Smoked Gouda | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Smoked Gouda | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Smoked Gouda | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Smoked Gouda | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Smoked Gouda | Maple Syrup | Smoky-sweet syrup plays off the cheese
Smoked Gouda | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Smoked Gouda | Fresh Grapes | Juicy freshness resets the palate
Smoked Gouda | Apple Slices | Juicy freshness resets the palate
Smoked Gouda | Pear Slices | Juicy freshness resets the palate
Smoked Gouda | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Smoked Gouda | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Smoked Gouda | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Smoked Gouda | Prunes | Chewy, concentrated sweetness balances the savory depth
Smoked Gouda | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Smoked Gouda | Roasted Walnuts | Toasty crunch adds texture contrast
Smoked Gouda | Dark Chocolate | Bittersweet richness against salty depth
Aged Gouda | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Gouda | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Aged Gouda | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Gouda | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Gouda | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Aged Gouda | Maple Syrup | Smoky-sweet syrup plays off the cheese
Aged Gouda | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Aged Gouda | Fresh Grapes | Juicy freshness resets the palate
Aged Gouda | Apple Slices | Juicy freshness resets the palate
Aged Gouda | Pear Slices | Juicy freshness resets the palate
Aged Gouda | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Aged Gouda | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Aged Gouda | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Aged Gouda | Prunes | Chewy, concentrated sweetness balances the savory depth
Aged Gouda | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Aged Gouda | Roasted Walnuts | Toasty crunch adds texture contrast
Aged Gouda | Dark Chocolate | Bittersweet richness against salty depth
Manchego | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Manchego | Honey | Floral sweetness contrasts the savory cheese
Manchego | Piquillo Peppers | Acid and brine cut through the richness
Manchego | Fresh Grapes | Juicy freshness resets the palate
Manchego | Fresh Figs | Juicy freshness resets the palate
Manchego | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Manchego | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Manchego | Marcona Almonds | Toasty crunch adds texture contrast
Pecorino Toscano | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Pecorino Toscano | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Pecorino Toscano | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Pecorino Toscano | Hot Honey | Sweet heat plays against the salty, savory cheese
Pecorino Toscano | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Pecorino Toscano | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Pecorino Toscano | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Pecorino Toscano | Pear Slices | Juicy freshness resets the palate
Pecorino Toscano | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Pecorino Toscano | Marcona Almonds | Toasty crunch adds texture contrast
Pecorino Toscano | Roasted Walnuts | Toasty crunch adds texture contrast
Pecorino Toscano | Pistachios | Toasty crunch adds texture contrast
Pecorino Romano | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Pecorino Romano | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Pecorino Romano | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Pecorino Romano | Honey | Pecorino Romano with sweet chestnut honey
Pecorino Romano | Hot Honey | Sweet heat plays against the salty, savory cheese
Pecorino Romano | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Pecorino Romano | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Pecorino Romano | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Pecorino Romano | Pear Slices | Juicy freshness resets the palate
Pecorino Romano | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Pecorino Romano | Marcona Almonds | Toasty crunch adds texture contrast
Pecorino Romano | Roasted Walnuts | Toasty crunch adds texture contrast
Pecorino Romano | Pistachios | Toasty crunch adds texture contrast
Parmigiano-Reggiano | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Parmigiano-Reggiano | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Parmigiano-Reggiano | Honey | Sweetness balances the salt
Parmigiano-Reggiano | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Parmigiano-Reggiano | Balsamic Glaze | Parmesan with pear and balsamic glaze
Parmigiano-Reggiano | Basil Pesto | Fresh, herby richness suits the cheese
Parmigiano-Reggiano | Fresh Grapes | Juicy freshness resets the palate
Parmigiano-Reggiano | Fresh Figs | Juicy freshness resets the palate
Parmigiano-Reggiano | Apple Slices | Juicy freshness resets the palate
Parmigiano-Reggiano | Pear Slices | Parmesan with pear and balsamic glaze
Parmigiano-Reggiano | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Parmigiano-Reggiano | Marcona Almonds | Toasty crunch adds texture contrast
Parmigiano-Reggiano | Roasted Walnuts | Toasty crunch adds texture contrast
Grana Padano | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Grana Padano | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Grana Padano | Honey | Sweetness balances the salt
Grana Padano | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Grana Padano | Basil Pesto | Fresh, herby richness suits the cheese
Grana Padano | Fresh Grapes | Juicy freshness resets the palate
Grana Padano | Fresh Figs | Juicy freshness resets the palate
Grana Padano | Apple Slices | Juicy freshness resets the palate
Grana Padano | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Grana Padano | Marcona Almonds | Toasty crunch adds texture contrast
Grana Padano | Roasted Walnuts | Toasty crunch adds texture contrast
Asiago | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Asiago | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Asiago | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Asiago | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Asiago | Honey | Sweetness balances the salt
Asiago | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Asiago | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Asiago | Fresh Grapes | Juicy freshness resets the palate
Asiago | Fresh Figs | Juicy freshness resets the palate
Asiago | Apple Slices | Juicy freshness resets the palate
Asiago | Pear Slices | Juicy freshness resets the palate
Asiago | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Asiago | Marcona Almonds | Toasty crunch adds texture contrast
Asiago | Roasted Walnuts | Toasty crunch adds texture contrast
Provolone | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Provolone | Hot Honey | Sweet heat plays against the salty, savory cheese
Provolone | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Provolone | Basil Pesto | Fresh, herby richness suits the cheese
Provolone | Olive Oil & Flaky Salt | Fresh, herby richness suits the cheese
Provolone | Pickled Red Onions | Acid and brine cut through the richness
Provolone | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Provolone | Olive Tapenade | Acid and brine cut through the richness
Provolone | Marinated Artichokes | Acid and brine cut through the richness
Provolone | Piquillo Peppers | Acid and brine cut through the richness
Provolone | Sun-Dried Tomatoes | Acid and brine cut through the richness
Piave Vecchio | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Piave Vecchio | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Piave Vecchio | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Piave Vecchio | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Piave Vecchio | Honey | Sweetness balances the salt
Piave Vecchio | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Piave Vecchio | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Piave Vecchio | Fresh Grapes | Juicy freshness resets the palate
Piave Vecchio | Fresh Figs | Juicy freshness resets the palate
Piave Vecchio | Apple Slices | Juicy freshness resets the palate
Piave Vecchio | Pear Slices | Juicy freshness resets the palate
Piave Vecchio | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Piave Vecchio | Marcona Almonds | Toasty crunch adds texture contrast
Piave Vecchio | Roasted Walnuts | Toasty crunch adds texture contrast
Mimolette | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Mimolette | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Mimolette | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Mimolette | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Mimolette | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Mimolette | Maple Syrup | Smoky-sweet syrup plays off the cheese
Mimolette | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Mimolette | Fresh Grapes | Juicy freshness resets the palate
Mimolette | Apple Slices | Juicy freshness resets the palate
Mimolette | Pear Slices | Juicy freshness resets the palate
Mimolette | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Mimolette | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Mimolette | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Mimolette | Prunes | Chewy, concentrated sweetness balances the savory depth
Mimolette | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Mimolette | Roasted Walnuts | Toasty crunch adds texture contrast
Mimolette | Dark Chocolate | Bittersweet richness against salty depth
Ossau-Iraty | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Ossau-Iraty | Honey | Floral sweetness contrasts the savory cheese
Ossau-Iraty | Piquillo Peppers | Acid and brine cut through the richness
Ossau-Iraty | Fresh Grapes | Juicy freshness resets the palate
Ossau-Iraty | Fresh Figs | Juicy freshness resets the palate
Ossau-Iraty | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Ossau-Iraty | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Ossau-Iraty | Marcona Almonds | Toasty crunch adds texture contrast
Drunken Goat | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Drunken Goat | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Drunken Goat | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Drunken Goat | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Drunken Goat | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Drunken Goat | Honey | Floral sweetness contrasts the savory cheese
Drunken Goat | Fresh Grapes | Juicy freshness resets the palate
Drunken Goat | Fresh Berries | Juicy freshness resets the palate
Drunken Goat | Apple Slices | Juicy freshness resets the palate
Drunken Goat | Pear Slices | Juicy freshness resets the palate
Drunken Goat | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Drunken Goat | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Drunken Goat | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Drunken Goat | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Drunken Goat | Roasted Walnuts | Toasty crunch adds texture contrast
Aged Goat Gouda | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Goat Gouda | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Aged Goat Gouda | Quince Paste (Membrillo) | Fruit sweetness plays against the nutty, salty cheese
Aged Goat Gouda | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Aged Goat Gouda | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Aged Goat Gouda | Honey | Floral sweetness contrasts the savory cheese
Aged Goat Gouda | Fresh Grapes | Juicy freshness resets the palate
Aged Goat Gouda | Fresh Berries | Juicy freshness resets the palate
Aged Goat Gouda | Apple Slices | Juicy freshness resets the palate
Aged Goat Gouda | Pear Slices | Juicy freshness resets the palate
Aged Goat Gouda | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Aged Goat Gouda | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Aged Goat Gouda | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Aged Goat Gouda | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Aged Goat Gouda | Roasted Walnuts | Toasty crunch adds texture contrast
Aged Chèvre (Crottin) | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Aged Chèvre (Crottin) | Honey | Honey and tangy goat cheese is a classic
Aged Chèvre (Crottin) | Hot Honey | Sweet heat plays against the salty, savory cheese
Aged Chèvre (Crottin) | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Aged Chèvre (Crottin) | Fresh Figs | Juicy freshness resets the palate
Aged Chèvre (Crottin) | Fresh Berries | Juicy freshness resets the palate
Aged Chèvre (Crottin) | Pear Slices | Juicy freshness resets the palate
Aged Chèvre (Crottin) | Pomegranate Arils | Tart, juicy seeds brighten rich cheese
Aged Chèvre (Crottin) | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Aged Chèvre (Crottin) | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Aged Chèvre (Crottin) | Roasted Walnuts | Toasty crunch adds texture contrast
Roquefort | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Roquefort | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Roquefort | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Roquefort | Honey | Sweetness balances the salt
Roquefort | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Roquefort | Fresh Grapes | Juicy freshness resets the palate
Roquefort | Fresh Figs | Juicy freshness resets the palate
Roquefort | Fresh Berries | Juicy freshness resets the palate
Roquefort | Pear Slices | Juicy freshness resets the palate
Roquefort | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Roquefort | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Roquefort | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Roquefort | Prunes | Chewy, concentrated sweetness balances the savory depth
Roquefort | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Roquefort | Roasted Walnuts | Toasty crunch adds texture contrast
Roquefort | Dark Chocolate | Bittersweet richness against salty depth
Gorgonzola Dolce | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Dolce | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Dolce | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Dolce | Honey | Sweetness balances the salt
Gorgonzola Dolce | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Gorgonzola Dolce | Fresh Grapes | Juicy freshness resets the palate
Gorgonzola Dolce | Fresh Figs | Juicy freshness resets the palate
Gorgonzola Dolce | Fresh Berries | Juicy freshness resets the palate
Gorgonzola Dolce | Pear Slices | Juicy freshness resets the palate
Gorgonzola Dolce | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Dolce | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Dolce | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Dolce | Prunes | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Dolce | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Gorgonzola Dolce | Roasted Walnuts | Toasty crunch adds texture contrast
Gorgonzola Dolce | Dark Chocolate | Bittersweet richness against salty depth
Gorgonzola Piccante | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Piccante | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Piccante | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Gorgonzola Piccante | Honey | Sweetness balances the salt
Gorgonzola Piccante | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Gorgonzola Piccante | Fresh Grapes | Juicy freshness resets the palate
Gorgonzola Piccante | Fresh Figs | Juicy freshness resets the palate
Gorgonzola Piccante | Fresh Berries | Juicy freshness resets the palate
Gorgonzola Piccante | Pear Slices | Juicy freshness resets the palate
Gorgonzola Piccante | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Piccante | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Piccante | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Piccante | Prunes | Chewy, concentrated sweetness balances the savory depth
Gorgonzola Piccante | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Gorgonzola Piccante | Roasted Walnuts | Toasty crunch adds texture contrast
Gorgonzola Piccante | Dark Chocolate | Bittersweet richness against salty depth
Stilton | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Stilton | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Stilton | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Stilton | Honey | Sweetness balances the salt
Stilton | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Stilton | Fresh Grapes | Juicy freshness resets the palate
Stilton | Fresh Figs | Juicy freshness resets the palate
Stilton | Fresh Berries | Juicy freshness resets the palate
Stilton | Pear Slices | Juicy freshness resets the palate
Stilton | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Stilton | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Stilton | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Stilton | Prunes | Chewy, concentrated sweetness balances the savory depth
Stilton | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Stilton | Roasted Walnuts | Toasty crunch adds texture contrast
Stilton | Dark Chocolate | Bittersweet richness against salty depth
Maytag Blue | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Maytag Blue | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Maytag Blue | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Maytag Blue | Honey | Sweetness balances the salt
Maytag Blue | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Maytag Blue | Fresh Grapes | Juicy freshness resets the palate
Maytag Blue | Fresh Figs | Juicy freshness resets the palate
Maytag Blue | Fresh Berries | Juicy freshness resets the palate
Maytag Blue | Pear Slices | Juicy freshness resets the palate
Maytag Blue | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Maytag Blue | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Maytag Blue | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Maytag Blue | Prunes | Chewy, concentrated sweetness balances the savory depth
Maytag Blue | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Maytag Blue | Roasted Walnuts | Toasty crunch adds texture contrast
Maytag Blue | Dark Chocolate | Bittersweet richness against salty depth
Cambozola | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Cambozola | Cherry Preserves | Fruit sweetness plays against the nutty, salty cheese
Cambozola | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Cambozola | Honey | Sweetness balances the salt
Cambozola | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Cambozola | Fresh Grapes | Juicy freshness resets the palate
Cambozola | Fresh Figs | Juicy freshness resets the palate
Cambozola | Fresh Berries | Juicy freshness resets the palate
Cambozola | Pear Slices | Juicy freshness resets the palate
Cambozola | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Cambozola | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Cambozola | Medjool Dates | Chewy, concentrated sweetness balances the savory depth
Cambozola | Prunes | Chewy, concentrated sweetness balances the savory depth
Cambozola | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Cambozola | Roasted Walnuts | Toasty crunch adds texture contrast
Cambozola | Dark Chocolate | Bittersweet richness against salty depth
Appenzeller | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Appenzeller | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Appenzeller | Fruit Mostarda | Fruit sweetness plays against the nutty, salty cheese
Appenzeller | Honey | Sweetness balances the salt
Appenzeller | Truffle Honey | Earthy truffle and honey add savory-sweet depth
Appenzeller | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Appenzeller | Cornichons | Acid and brine cut through the richness
Appenzeller | Pickled Red Onions | Acid and brine cut through the richness
Appenzeller | Fresh Grapes | Juicy freshness resets the palate
Appenzeller | Apple Slices | Juicy freshness resets the palate
Appenzeller | Pear Slices | Juicy freshness resets the palate
Appenzeller | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Appenzeller | Dried Figs | Chewy, concentrated sweetness balances the savory depth
Appenzeller | Prunes | Chewy, concentrated sweetness balances the savory depth
Appenzeller | Roasted Walnuts | Toasty crunch adds texture contrast
Double Gloucester | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Apricot & Peach Preserves | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Orange Marmalade | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Pepper Jelly | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Mango Chutney | Fruit sweetness plays against the nutty, salty cheese
Double Gloucester | Hot Honey | Sweet heat plays against the salty, savory cheese
Double Gloucester | Maple Syrup | Smoky-sweet syrup plays off the cheese
Double Gloucester | Cornichons | Acid and brine cut through the richness
Double Gloucester | Pickled Red Onions | Acid and brine cut through the richness
Double Gloucester | Pear Slices | Juicy freshness resets the palate
Double Gloucester | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Double Gloucester | Candied Nuts (Pecans / Walnuts) | Toasty crunch adds texture contrast
Double Gloucester | Roasted Walnuts | Toasty crunch adds texture contrast
Wensleydale with Cranberries | Fig Jam | Fruit sweetness plays against the nutty, salty cheese
Wensleydale with Cranberries | Orange Marmalade | Fruit sweetness plays against the nutty, salty cheese
Wensleydale with Cranberries | Pear Preserves | Fruit sweetness plays against the nutty, salty cheese
Wensleydale with Cranberries | Caramelized Onion Jam | Fruit sweetness plays against the nutty, salty cheese
Wensleydale with Cranberries | Mango Chutney | Fruit sweetness plays against the nutty, salty cheese
Wensleydale with Cranberries | Honey | Floral sweetness contrasts the savory cheese
Wensleydale with Cranberries | Mustard (Dijon / Whole Grain) | A tangy, savory accent complements the cheese
Wensleydale with Cranberries | Fresh Grapes | Juicy freshness resets the palate
Wensleydale with Cranberries | Fresh Berries | Juicy freshness resets the palate
Wensleydale with Cranberries | Apple Slices | Juicy freshness resets the palate
Wensleydale with Cranberries | Pear Slices | Juicy freshness resets the palate
Wensleydale with Cranberries | Dried Apricots | Chewy, concentrated sweetness balances the savory depth
Wensleydale with Cranberries | Dried Cranberries / Cherries | Chewy, concentrated sweetness balances the savory depth
Wensleydale with Cranberries | Roasted Walnuts | Toasty crunch adds texture contrast
Ricotta | Fig Jam | Sweet-tart fruit cuts the creaminess
Ricotta | Apricot & Peach Preserves | Sweet-tart fruit cuts the creaminess
Ricotta | Cherry Preserves | Sweet-tart fruit cuts the creaminess
Ricotta | Orange Marmalade | Sweet-tart fruit cuts the creaminess
Ricotta | Honey | Floral sweetness contrasts the savory cheese
Ricotta | Maple Syrup | Smoky-sweet syrup plays off the cheese
Ricotta | Balsamic Glaze | Sweet-tart syrup brightens the cheese
Ricotta | Olive Oil & Flaky Salt | Fresh, herby richness suits the cheese
Ricotta | Fresh Figs | Juicy freshness resets the palate
Ricotta | Fresh Berries | Juicy freshness resets the palate
Ricotta | Pear Slices | Juicy freshness resets the palate
Ricotta | Pistachios | Toasty crunch adds texture contrast
Halloumi (Panoumi) | Tomato Jam | Fruit sweetness plays against the nutty, salty cheese
Halloumi (Panoumi) | Honey | Floral sweetness contrasts the savory cheese
Halloumi (Panoumi) | Hot Honey | Sweet heat plays against the salty, savory cheese
Halloumi (Panoumi) | Arrabbiata Sauce | A tangy, savory accent complements the cheese
Halloumi (Panoumi) | Pickled Red Onions | Acid and brine cut through the richness
Halloumi (Panoumi) | Olives (Castelvetrano / Kalamata) | Acid and brine cut through the richness
Halloumi (Panoumi) | Piquillo Peppers | Acid and brine cut through the richness
Halloumi (Panoumi) | Watermelon | Juicy, cool sweetness against salty cheese
Halloumi (Panoumi) | Cucumber Slices | Juicy freshness resets the palate
Jack (Monterey / Pepper) | Tomato Jam | Sweet-tart fruit brightens the cheese
Jack (Monterey / Pepper) | Pepper Jelly | Sweet-tart fruit brightens the cheese
Jack (Monterey / Pepper) | Mango Chutney | Sweet-tart fruit brightens the cheese
Jack (Monterey / Pepper) | Honey | Floral sweetness contrasts the savory cheese
Jack (Monterey / Pepper) | Hot Honey | Sweet heat plays against the salty, savory cheese
Jack (Monterey / Pepper) | Pickled Red Onions | Acid and brine cut through the richness
Jack (Monterey / Pepper) | Piquillo Peppers | Acid and brine cut through the richness
`,
    wineCondiment: `
Champagne (Brut) | Truffle Honey | Crisp bubbles keep the sweetness fresh
Champagne (Brut) | Olives (Castelvetrano / Kalamata) | Bubbles scrub the palate between salty bites
Champagne (Brut) | Fresh Grapes | Crisp bubbles keep the sweetness fresh
Champagne (Brut) | Fresh Berries | Crisp bubbles keep the sweetness fresh
Champagne (Brut) | Marcona Almonds | Salty, buttery nuts echo the toasty bubbles
Champagne (Brut) | Pistachios | Salty, buttery nuts echo the toasty bubbles
Prosecco | Honey | Crisp bubbles keep the sweetness fresh
Prosecco | Fresh Grapes | Crisp bubbles keep the sweetness fresh
Prosecco | Fresh Berries | Crisp bubbles keep the sweetness fresh
Prosecco | Apple Slices | Crisp bubbles keep the sweetness fresh
Prosecco | Pear Slices | Crisp bubbles keep the sweetness fresh
Prosecco | Watermelon | Crisp bubbles keep the sweetness fresh
Prosecco | Marcona Almonds | Salty, buttery nuts echo the toasty bubbles
Prosecco | Pistachios | Salty, buttery nuts echo the toasty bubbles
Cava | Olives (Castelvetrano / Kalamata) | Bubbles scrub the palate between salty bites
Cava | Fresh Grapes | Crisp bubbles keep the sweetness fresh
Cava | Fresh Berries | Crisp bubbles keep the sweetness fresh
Cava | Marcona Almonds | Salty, buttery nuts echo the toasty bubbles
Cava | Pistachios | Salty, buttery nuts echo the toasty bubbles
Moscato d'Asti | Apricot & Peach Preserves | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Honey | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Fresh Grapes | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Fresh Figs | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Fresh Berries | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Apple Slices | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Pear Slices | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Watermelon | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Dried Apricots | Crisp bubbles keep the sweetness fresh
Moscato d'Asti | Pistachios | Salty, buttery nuts echo the toasty bubbles
Lambrusco | Tomato Jam | Light bubbles refresh the palate
Lambrusco | Fruit Mostarda | Light bubbles refresh the palate
Lambrusco | Balsamic Glaze | Light bubbles refresh the palate
Lambrusco | Olives (Castelvetrano / Kalamata) | Bubbles scrub the palate between salty bites
Lambrusco | Sun-Dried Tomatoes | Bubbles scrub the palate between salty bites
Lambrusco | Roasted Walnuts | Salty, buttery nuts echo the toasty bubbles
Sauvignon Blanc | Basil Pesto | Bright acidity refreshes salty, briny bites
Sauvignon Blanc | Olive Oil & Flaky Salt | Bright acidity refreshes salty, briny bites
Sauvignon Blanc | Olives (Castelvetrano / Kalamata) | Bright acidity refreshes salty, briny bites
Sauvignon Blanc | Marinated Artichokes | Bright acidity refreshes salty, briny bites
Sauvignon Blanc | Capers | Bright acidity refreshes salty, briny bites
Sauvignon Blanc | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Sauvignon Blanc | Apple Slices | Orchard and stone-fruit flavors mirror each other
Sauvignon Blanc | Watermelon | Juicy, cool fruit keeps it light and refreshing
Sauvignon Blanc | Cucumber Slices | Juicy, cool fruit keeps it light and refreshing
Pinot Grigio | Basil Pesto | Bright acidity refreshes salty, briny bites
Pinot Grigio | Olive Oil & Flaky Salt | Bright acidity refreshes salty, briny bites
Pinot Grigio | Olives (Castelvetrano / Kalamata) | Bright acidity refreshes salty, briny bites
Pinot Grigio | Marinated Artichokes | Bright acidity refreshes salty, briny bites
Pinot Grigio | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Pinot Grigio | Apple Slices | Orchard and stone-fruit flavors mirror each other
Pinot Grigio | Pear Slices | Orchard and stone-fruit flavors mirror each other
Pinot Grigio | Cucumber Slices | Juicy, cool fruit keeps it light and refreshing
Pinot Grigio | Marcona Almonds | Crisp wine lifts rich, buttery nuts
Albariño | Olive Oil & Flaky Salt | Bright acidity refreshes salty, briny bites
Albariño | Olives (Castelvetrano / Kalamata) | Bright acidity refreshes salty, briny bites
Albariño | Olive Tapenade | Bright acidity refreshes salty, briny bites
Albariño | Marinated Artichokes | Bright acidity refreshes salty, briny bites
Albariño | Piquillo Peppers | Bright acidity refreshes salty, briny bites
Albariño | Capers | Bright acidity refreshes salty, briny bites
Albariño | Watermelon | Juicy, cool fruit keeps it light and refreshing
Albariño | Cucumber Slices | Juicy, cool fruit keeps it light and refreshing
Albariño | Marcona Almonds | Crisp wine lifts rich, buttery nuts
Grüner Veltliner | Mustard (Dijon / Whole Grain) | Bright acidity refreshes salty, briny bites
Grüner Veltliner | Cornichons | Bright acidity refreshes salty, briny bites
Grüner Veltliner | Pickled Red Onions | Bright acidity refreshes salty, briny bites
Grüner Veltliner | Apple Slices | Orchard and stone-fruit flavors mirror each other
Grüner Veltliner | Pear Slices | Orchard and stone-fruit flavors mirror each other
Grüner Veltliner | Cucumber Slices | Juicy, cool fruit keeps it light and refreshing
Grüner Veltliner | Pistachios | Crisp wine lifts rich, buttery nuts
Vermentino | Basil Pesto | Bright acidity refreshes salty, briny bites
Vermentino | Olive Oil & Flaky Salt | Bright acidity refreshes salty, briny bites
Vermentino | Olives (Castelvetrano / Kalamata) | Bright acidity refreshes salty, briny bites
Vermentino | Marinated Artichokes | Bright acidity refreshes salty, briny bites
Vermentino | Capers | Bright acidity refreshes salty, briny bites
Dry Riesling | Mustard (Dijon / Whole Grain) | Bright acidity refreshes salty, briny bites
Dry Riesling | Cornichons | Bright acidity refreshes salty, briny bites
Dry Riesling | Pickled Red Onions | Bright acidity refreshes salty, briny bites
Dry Riesling | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Dry Riesling | Apple Slices | Orchard and stone-fruit flavors mirror each other
Dry Riesling | Pear Slices | Orchard and stone-fruit flavors mirror each other
Dry Riesling | Pistachios | Crisp wine lifts rich, buttery nuts
Off-Dry Riesling | Fig Jam | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Apricot & Peach Preserves | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Orange Marmalade | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Pear Preserves | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Pepper Jelly | A touch of sugar tames the heat
Off-Dry Riesling | Mango Chutney | A touch of sugar tames the heat
Off-Dry Riesling | Honey | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Hot Honey | A touch of sugar tames the heat
Off-Dry Riesling | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Fresh Berries | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Apple Slices | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Pear Slices | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Watermelon | Juicy, cool fruit keeps it light and refreshing
Off-Dry Riesling | Dried Apricots | Orchard and stone-fruit flavors mirror each other
Off-Dry Riesling | Candied Nuts (Pecans / Walnuts) | Crisp wine lifts rich, buttery nuts
Off-Dry Riesling | Pistachios | Crisp wine lifts rich, buttery nuts
Chenin Blanc | Fig Jam | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Apricot & Peach Preserves | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Quince Paste (Membrillo) | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Pear Preserves | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Honey | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Apple Slices | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Pear Slices | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Dried Apricots | Orchard and stone-fruit flavors mirror each other
Chenin Blanc | Marcona Almonds | Crisp wine lifts rich, buttery nuts
Chenin Blanc | Roasted Walnuts | Crisp wine lifts rich, buttery nuts
Unoaked Chardonnay (Chablis) | Olive Oil & Flaky Salt | Bright acidity refreshes salty, briny bites
Unoaked Chardonnay (Chablis) | Cornichons | Bright acidity refreshes salty, briny bites
Unoaked Chardonnay (Chablis) | Fresh Grapes | Orchard and stone-fruit flavors mirror each other
Unoaked Chardonnay (Chablis) | Apple Slices | Orchard and stone-fruit flavors mirror each other
Unoaked Chardonnay (Chablis) | Pear Slices | Orchard and stone-fruit flavors mirror each other
Unoaked Chardonnay (Chablis) | Marcona Almonds | Crisp wine lifts rich, buttery nuts
Oaked Chardonnay | Apricot & Peach Preserves | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Caramelized Onion Jam | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Honey | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Truffle Honey | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Maple Syrup | Complementary flavors
Oaked Chardonnay | Apple Slices | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Pear Slices | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Dried Apricots | Orchard and stone-fruit flavors mirror each other
Oaked Chardonnay | Marcona Almonds | Toasty nuts echo the wine's texture and richness
Oaked Chardonnay | Candied Nuts (Pecans / Walnuts) | Toasty nuts echo the wine's texture and richness
Oaked Chardonnay | Roasted Walnuts | Toasty nuts echo the wine's texture and richness
Viognier | Apricot & Peach Preserves | Orchard and stone-fruit flavors mirror each other
Viognier | Orange Marmalade | Orchard and stone-fruit flavors mirror each other
Viognier | Pear Preserves | Orchard and stone-fruit flavors mirror each other
Viognier | Mango Chutney | A touch of sugar tames the heat
Viognier | Honey | Orchard and stone-fruit flavors mirror each other
Viognier | Pear Slices | Orchard and stone-fruit flavors mirror each other
Viognier | Dried Apricots | Orchard and stone-fruit flavors mirror each other
Viognier | Pistachios | Toasty nuts echo the wine's texture and richness
Gewürztraminer | Apricot & Peach Preserves | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Orange Marmalade | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Pear Preserves | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Pepper Jelly | A touch of sugar tames the heat
Gewürztraminer | Mango Chutney | A touch of sugar tames the heat
Gewürztraminer | Fruit Mostarda | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Honey | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Hot Honey | A touch of sugar tames the heat
Gewürztraminer | Pear Slices | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Dried Apricots | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Dried Cranberries / Cherries | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Medjool Dates | Orchard and stone-fruit flavors mirror each other
Gewürztraminer | Pistachios | Crisp wine lifts rich, buttery nuts
Dry Rosé | Tomato Jam | Fresh acidity keeps the pairing light
Dry Rosé | Olives (Castelvetrano / Kalamata) | Fresh acidity keeps the pairing light
Dry Rosé | Piquillo Peppers | Fresh acidity keeps the pairing light
Dry Rosé | Fresh Grapes | Fresh berries and melon echo the red-fruit character
Dry Rosé | Fresh Berries | Fresh berries and melon echo the red-fruit character
Dry Rosé | Watermelon | Juicy, cool fruit keeps it light and refreshing
Dry Rosé | Pomegranate Arils | Juicy, cool fruit keeps it light and refreshing
Beaujolais (Gamay) | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Beaujolais (Gamay) | Cherry Preserves | Cooked fruit echoes the wine's red and dark fruit
Beaujolais (Gamay) | Cornichons | Tangy crunch brightens a light, juicy red
Beaujolais (Gamay) | Pickled Red Onions | Tangy crunch brightens a light, juicy red
Beaujolais (Gamay) | Fresh Grapes | Juicy fruit mirrors the wine's bright red fruit
Beaujolais (Gamay) | Fresh Berries | Juicy fruit mirrors the wine's bright red fruit
Pinot Noir | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Pinot Noir | Cherry Preserves | Cooked fruit echoes the wine's red and dark fruit
Pinot Noir | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Pinot Noir | Fruit Mostarda | Cooked fruit echoes the wine's red and dark fruit
Pinot Noir | Truffle Honey | Earthy truffle suits the wine's savory depth
Pinot Noir | Fresh Figs | Juicy fruit mirrors the wine's bright red fruit
Pinot Noir | Fresh Berries | Juicy fruit mirrors the wine's bright red fruit
Pinot Noir | Pear Slices | Juicy fruit mirrors the wine's bright red fruit
Pinot Noir | Dried Figs | Concentrated fruit matches the wine's dark fruit
Pinot Noir | Dried Cranberries / Cherries | Concentrated fruit matches the wine's dark fruit
Pinot Noir | Prunes | Concentrated fruit matches the wine's dark fruit
Pinot Noir | Roasted Walnuts | Walnut bitterness softens the tannins
Sangiovese / Chianti | Tomato Jam | Cooked fruit echoes the wine's red and dark fruit
Sangiovese / Chianti | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Sangiovese / Chianti | Balsamic Glaze | Savory acidity mirrors the wine's structure
Sangiovese / Chianti | Olive Oil & Flaky Salt | Savory acidity mirrors the wine's structure
Sangiovese / Chianti | Arrabbiata Sauce | Savory acidity mirrors the wine's structure
Sangiovese / Chianti | Olives (Castelvetrano / Kalamata) | Savory acidity mirrors the wine's structure
Sangiovese / Chianti | Sun-Dried Tomatoes | Savory acidity mirrors the wine's structure
Merlot | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Merlot | Cherry Preserves | Cooked fruit echoes the wine's red and dark fruit
Merlot | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Merlot | Dried Cranberries / Cherries | Concentrated fruit matches the wine's dark fruit
Merlot | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Merlot | Prunes | Concentrated fruit matches the wine's dark fruit
Merlot | Roasted Walnuts | Walnut bitterness softens the tannins
Merlot | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Grenache / Garnacha | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Grenache / Garnacha | Quince Paste (Membrillo) | Cooked fruit echoes the wine's red and dark fruit
Grenache / Garnacha | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Grenache / Garnacha | Piquillo Peppers | Savory acidity mirrors the wine's structure
Grenache / Garnacha | Dried Figs | Concentrated fruit matches the wine's dark fruit
Grenache / Garnacha | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Grenache / Garnacha | Marcona Almonds | Walnut bitterness softens the tannins
Tempranillo / Rioja | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Tempranillo / Rioja | Quince Paste (Membrillo) | Cooked fruit echoes the wine's red and dark fruit
Tempranillo / Rioja | Olives (Castelvetrano / Kalamata) | Savory acidity mirrors the wine's structure
Tempranillo / Rioja | Piquillo Peppers | Savory acidity mirrors the wine's structure
Tempranillo / Rioja | Dried Figs | Concentrated fruit matches the wine's dark fruit
Tempranillo / Rioja | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Tempranillo / Rioja | Marcona Almonds | Walnut bitterness softens the tannins
Tempranillo / Rioja | Roasted Walnuts | Walnut bitterness softens the tannins
Tempranillo / Rioja | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Zinfandel | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Zinfandel | Cherry Preserves | Cooked fruit echoes the wine's red and dark fruit
Zinfandel | Tomato Jam | Cooked fruit echoes the wine's red and dark fruit
Zinfandel | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Zinfandel | Pepper Jelly | Cooked fruit echoes the wine's red and dark fruit
Zinfandel | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Zinfandel | Prunes | Concentrated fruit matches the wine's dark fruit
Zinfandel | Candied Nuts (Pecans / Walnuts) | Walnut bitterness softens the tannins
Zinfandel | Roasted Walnuts | Walnut bitterness softens the tannins
Zinfandel | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Malbec | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Malbec | Dried Figs | Concentrated fruit matches the wine's dark fruit
Malbec | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Malbec | Prunes | Concentrated fruit matches the wine's dark fruit
Malbec | Candied Nuts (Pecans / Walnuts) | Walnut bitterness softens the tannins
Malbec | Roasted Walnuts | Walnut bitterness softens the tannins
Malbec | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Syrah / Shiraz | Tomato Jam | Cooked fruit echoes the wine's red and dark fruit
Syrah / Shiraz | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Syrah / Shiraz | Olives (Castelvetrano / Kalamata) | Savory acidity mirrors the wine's structure
Syrah / Shiraz | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Syrah / Shiraz | Prunes | Concentrated fruit matches the wine's dark fruit
Syrah / Shiraz | Candied Nuts (Pecans / Walnuts) | Walnut bitterness softens the tannins
Syrah / Shiraz | Roasted Walnuts | Walnut bitterness softens the tannins
Syrah / Shiraz | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Cabernet Sauvignon | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Cabernet Sauvignon | Dried Figs | Concentrated fruit matches the wine's dark fruit
Cabernet Sauvignon | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Cabernet Sauvignon | Prunes | Concentrated fruit matches the wine's dark fruit
Cabernet Sauvignon | Candied Nuts (Pecans / Walnuts) | Walnut bitterness softens the tannins
Cabernet Sauvignon | Roasted Walnuts | Walnut bitterness softens the tannins
Cabernet Sauvignon | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Red Blend (Bordeaux-style) | Caramelized Onion Jam | Cooked fruit echoes the wine's red and dark fruit
Red Blend (Bordeaux-style) | Dried Figs | Concentrated fruit matches the wine's dark fruit
Red Blend (Bordeaux-style) | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Red Blend (Bordeaux-style) | Prunes | Concentrated fruit matches the wine's dark fruit
Red Blend (Bordeaux-style) | Roasted Walnuts | Walnut bitterness softens the tannins
Red Blend (Bordeaux-style) | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Nebbiolo / Barolo | Fruit Mostarda | Cooked fruit echoes the wine's red and dark fruit
Nebbiolo / Barolo | Truffle Honey | Earthy truffle suits the wine's savory depth
Nebbiolo / Barolo | Balsamic Glaze | Savory acidity mirrors the wine's structure
Nebbiolo / Barolo | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Nebbiolo / Barolo | Prunes | Concentrated fruit matches the wine's dark fruit
Nebbiolo / Barolo | Roasted Walnuts | Walnut bitterness softens the tannins
Nebbiolo / Barolo | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Amarone / Ripasso | Fig Jam | Cooked fruit echoes the wine's red and dark fruit
Amarone / Ripasso | Fruit Mostarda | Cooked fruit echoes the wine's red and dark fruit
Amarone / Ripasso | Balsamic Glaze | Savory acidity mirrors the wine's structure
Amarone / Ripasso | Dried Figs | Concentrated fruit matches the wine's dark fruit
Amarone / Ripasso | Medjool Dates | Concentrated fruit matches the wine's dark fruit
Amarone / Ripasso | Prunes | Concentrated fruit matches the wine's dark fruit
Amarone / Ripasso | Roasted Walnuts | Walnut bitterness softens the tannins
Amarone / Ripasso | Dark Chocolate | Dark chocolate meets ripe tannins and dark fruit
Fino / Manzanilla Sherry | Olive Oil & Flaky Salt | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Olives (Castelvetrano / Kalamata) | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Olive Tapenade | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Marinated Artichokes | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Piquillo Peppers | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Capers | Salty, nutty sherry loves savory bites
Fino / Manzanilla Sherry | Marcona Almonds | Nutty, caramel notes mirror each other
Fino / Manzanilla Sherry | Pistachios | Nutty, caramel notes mirror each other
Oloroso Sherry | Fig Jam | Sweet on sweet; the wine's richness stays balanced
Oloroso Sherry | Quince Paste (Membrillo) | Sweet on sweet; the wine's richness stays balanced
Oloroso Sherry | Caramelized Onion Jam | Rich flavors complement each other
Oloroso Sherry | Dried Figs | Nutty, caramel notes mirror each other
Oloroso Sherry | Medjool Dates | Nutty, caramel notes mirror each other
Oloroso Sherry | Prunes | Nutty, caramel notes mirror each other
Oloroso Sherry | Marcona Almonds | Nutty, caramel notes mirror each other
Oloroso Sherry | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Oloroso Sherry | Roasted Walnuts | Nutty, caramel notes mirror each other
Oloroso Sherry | Pistachios | Nutty, caramel notes mirror each other
Oloroso Sherry | Dark Chocolate | Sweet on sweet; the wine's richness stays balanced
Madeira | Honey | Sweet on sweet; the wine's richness stays balanced
Madeira | Maple Syrup | Sweet on sweet; the wine's richness stays balanced
Madeira | Dried Apricots | Nutty, caramel notes mirror each other
Madeira | Dried Figs | Nutty, caramel notes mirror each other
Madeira | Medjool Dates | Nutty, caramel notes mirror each other
Madeira | Marcona Almonds | Nutty, caramel notes mirror each other
Madeira | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Madeira | Roasted Walnuts | Nutty, caramel notes mirror each other
Madeira | Pistachios | Nutty, caramel notes mirror each other
Ruby Port | Cherry Preserves | Sweet on sweet; the wine's richness stays balanced
Ruby Port | Fresh Berries | Sweet on sweet; the wine's richness stays balanced
Ruby Port | Dried Figs | Nutty, caramel notes mirror each other
Ruby Port | Dried Cranberries / Cherries | Nutty, caramel notes mirror each other
Ruby Port | Medjool Dates | Nutty, caramel notes mirror each other
Ruby Port | Prunes | Nutty, caramel notes mirror each other
Ruby Port | Roasted Walnuts | Nutty, caramel notes mirror each other
Ruby Port | Dark Chocolate | Sweet on sweet; the wine's richness stays balanced
Tawny Port | Fig Jam | Sweet on sweet; the wine's richness stays balanced
Tawny Port | Quince Paste (Membrillo) | Sweet on sweet; the wine's richness stays balanced
Tawny Port | Honey | Sweet on sweet; the wine's richness stays balanced
Tawny Port | Maple Syrup | Sweet on sweet; the wine's richness stays balanced
Tawny Port | Dried Apricots | Nutty, caramel notes mirror each other
Tawny Port | Dried Figs | Nutty, caramel notes mirror each other
Tawny Port | Medjool Dates | Nutty, caramel notes mirror each other
Tawny Port | Prunes | Nutty, caramel notes mirror each other
Tawny Port | Marcona Almonds | Nutty, caramel notes mirror each other
Tawny Port | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Tawny Port | Roasted Walnuts | Nutty, caramel notes mirror each other
Tawny Port | Pistachios | Nutty, caramel notes mirror each other
Tawny Port | Dark Chocolate | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Fig Jam | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Apricot & Peach Preserves | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Orange Marmalade | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Quince Paste (Membrillo) | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Pear Preserves | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Fresh Grapes | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Fresh Figs | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Pear Slices | Sweet on sweet; the wine's richness stays balanced
Sauternes / Late Harvest | Dried Apricots | Nutty, caramel notes mirror each other
Sauternes / Late Harvest | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Sauternes / Late Harvest | Roasted Walnuts | Nutty, caramel notes mirror each other
Sauternes / Late Harvest | Pistachios | Nutty, caramel notes mirror each other
Vin Santo | Apricot & Peach Preserves | Sweet on sweet; the wine's richness stays balanced
Vin Santo | Honey | Sweet on sweet; the wine's richness stays balanced
Vin Santo | Pear Slices | Sweet on sweet; the wine's richness stays balanced
Vin Santo | Dried Apricots | Nutty, caramel notes mirror each other
Vin Santo | Dried Figs | Nutty, caramel notes mirror each other
Vin Santo | Medjool Dates | Nutty, caramel notes mirror each other
Vin Santo | Marcona Almonds | Nutty, caramel notes mirror each other
Vin Santo | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Vin Santo | Roasted Walnuts | Nutty, caramel notes mirror each other
Vin Santo | Pistachios | Nutty, caramel notes mirror each other
Vin Santo | Dark Chocolate | Sweet on sweet; the wine's richness stays balanced
Pedro Ximénez Sherry | Dried Figs | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Medjool Dates | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Prunes | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Marcona Almonds | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Candied Nuts (Pecans / Walnuts) | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Roasted Walnuts | Nutty, caramel notes mirror each other
Pedro Ximénez Sherry | Dark Chocolate | Sweet on sweet; the wine's richness stays balanced
`
  }
};
