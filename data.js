// Dinkum critter sell prices, biomes, times and seasons.
// Source: bloxodes.com, "Dinkum Critters" wiki page
// (https://bloxodes.com/wiki/dinkum/critters).
// Fetched 2026-11-30, page last updated 2026-11-18.
// Single source; verify in game.
var CRITTERS = [
  {"number": 1, "name": "Sea Sponge", "biome": ["Island Reef"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 200},
  {"number": 2, "name": "Purple Mottled Crab", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Summer"], "rarity": "Common", "sell_price": 440},
  {"number": 3, "name": "Blue Mussel", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 799},
  {"number": 4, "name": "Fresh Water Mussel", "biome": ["Rivers"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 800},
  {"number": 5, "name": "White Yabbie", "biome": ["Rivers"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 980},
  {"number": 6, "name": "Biscuit Sea Star", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 1200},
  {"number": 7, "name": "Tiger Prawn", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Common", "sell_price": 1540},
  {"number": 8, "name": "Spiny Sea Urchin", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Uncommon", "sell_price": 640},
  {"number": 9, "name": "Inland Crab", "biome": ["Rivers"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Uncommon", "sell_price": 740},
  {"number": 10, "name": "Cushion Sea Star", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Spring"], "rarity": "Uncommon", "sell_price": 2540},
  {"number": 11, "name": "Triton's Trumpet", "biome": ["Island Reef"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Rare", "sell_price": 1300},
  {"number": 12, "name": "Pink Sea Urchin", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Rare", "sell_price": 1540},
  {"number": 13, "name": "Yabbie", "biome": ["Everywhere"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Rare", "sell_price": 1899},
  {"number": 14, "name": "Bay Bug", "biome": ["Everywhere"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Rare", "sell_price": 4540},
  {"number": 15, "name": "Fresh Water Prawn", "biome": ["Rivers"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Very Rare", "sell_price": 1540},
  {"number": 16, "name": "King Prawn", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Very Rare", "sell_price": 2540},
  {"number": 17, "name": "Seahorse", "biome": ["Island Reef"], "time": ["Any time"], "season": ["Year-round"], "rarity": "Very Rare", "sell_price": 3540},
  {"number": 18, "name": "Mud Crab", "biome": ["Rivers"], "time": ["Any time"], "season": ["Summer", "Autumn"], "rarity": "Very Rare", "sell_price": 4540},
  {"number": 19, "name": "Purple Sea Urchin", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Spring"], "rarity": "Very Rare", "sell_price": 5040},
  {"number": 20, "name": "Blue-ringed Octopus", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Any time"], "season": ["Summer", "Winter"], "rarity": "Very Rare", "sell_price": 7400},
  {"number": 21, "name": "Eleven-armed Sea Star", "biome": ["Northern Ocean", "Southern Ocean"], "time": ["Morning"], "season": ["Year-round"], "rarity": "Very Rare", "sell_price": 8540},
  {"number": 22, "name": "Rock Oyster", "biome": ["Southern Ocean"], "time": ["Any time"], "season": ["Spring", "Summer"], "rarity": "Very Rare", "sell_price": 12784},
  {"number": 23, "name": "Black Sea Cucumber", "biome": ["Northern Ocean", "Southern Ocean", "Rivers"], "time": ["Any time"], "season": ["Autumn", "Winter"], "rarity": "Super Rare", "sell_price": 12540},
  {"number": 24, "name": "Nudibranch", "biome": ["Southern Ocean"], "time": ["Night"], "season": ["Autumn", "Winter"], "rarity": "Super Rare", "sell_price": 17540},
  {"number": 25, "name": "Blue Sea Slug", "biome": ["Northern Ocean", "Southern Ocean", "Island Reef"], "time": ["Night"], "season": ["Winter"], "rarity": "Super Rare", "sell_price": 50160},
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = CRITTERS;
}
