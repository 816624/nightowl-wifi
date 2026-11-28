// One Word for Your Wi-Fi — entry: NightOwl
// The single word that describes this Wi-Fi is NightOwl.
// It fits because this network does its heaviest work after midnight,
// when its owner is still awake and online. Funny because it is true.
const word = "NightOwl";
// The entry must be exactly one word: letters only, no spaces.
if (!/^[A-Za-z]+$/.test(word)) throw new Error("word must be a single word");
console.log(word);
