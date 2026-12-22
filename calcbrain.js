/* @language javascript */
// This file contains the logic and data for Monsterpatch Squad Builder this is also a comment
const effectivenessChart = {
    "Overgrowth": { "Atlantian": 2, "Whimsical": 2, "Fireborn": 0.5, "Nightwatch": 0.5 },
    "Atlantian": { "Fireborn": 2, "Brawler": 2, "Overgrowth": 0.5, "Whimsical": 0.5 },
    "Fireborn": { "Overgrowth": 2, "Ironclad": 2, "Atlantian": 0.5, "Brawler": 0.5 },
    "Whimsical": { "Atlantian": 2, "Nightwatch": 2, "Overgrowth": 0.5, "Dragoon": 0.5 },
    "Nightwatch": { "Overgrowth": 2, "Mystic": 2, "Whimsical": 0.5, "Dragoon": 0.5 },
    "Dragoon": { "Nightwatch": 2, "Whimsical": 2, "Ironclad": 0.5, "Mystic": 0.5 },
    "Ironclad": { "Dragoon": 2, "Mystic": 2, "Fireborn": 0.5, "Brawler": 0.5 },
    "Mystic": { "Dragoon": 2, "Brawler": 2, "Nightwatch": 0.5, "Ironclad": 0.5 },
    "Brawler": { "Fireborn": 2, "Ironclad": 2, "Atlantian": 0.5, "Mystic": 0.5 },
};
 // --- 0. DATA & CONFIG ---
const typeColors = {
    "Fireborn": "#d15c62",
    "Atlantian": "#4b689f",
    "Overgrowth": "#A2BA9C",
    "Whimsical": "#d8bc6a",
    "Nightwatch": "#874185",
    "Mystic": "#DE9996",
    "Dragoon": "#342420",
    "Ironclad": "#808a91",
    "Brawler": "#89514E",
    "Normal": "#eadfc1"
};

// Map types to house_#.png indices (adjust the numbers to match your actual files)
const typeToIcon = {
    "Fireborn": "assets/House_1.png", 
    "Atlantian": "assets/House_2.png", 
    "Overgrowth": "assets/House_3.png",
    "Whimsical": "assets/House_4.png", 
    "Nightwatch": "assets/House_5.png", 
    "Mystic":"assets/House_8.png",
    "Dragoon": "assets/House_7.png", 
    "Ironclad": "assets/House_9.png", 
    "Brawler": "assets/House_6.png"
    };

const moveData = {
    "Normal": {
        "T0": [
            { name: "CLAWS", pm: "P", type: "Damage", power: 20, trigger: 2, scale: "ATK", target: "Single Enemy", tag: null, cd: 0, effect: null },
            { name: "PUNCH", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 0, effect: null },
            { name: "NIBBLE", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 0, effect: null },
            { name: "BONK", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "STAB", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 0, effect: null }
        ],
        "T1": [
            { name: "SLASH", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "WINGS", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "TAIL SLAM", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "JUMP KICK", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to EVADE 3." }
        ],
        "T2": [
            { name: "HORN", pm: "P", type: "Damage", power: 80, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "BARRAGE", pm: "P", type: "Damage", power: 20, trigger: 3, scale: "ATK", target: "Front Enemies", tag: null, cd: 1, effect: null },
            { name: "TALONS", pm: "P", type: "Damage", power: 30, trigger: 3, scale: "ATK", target: "Single Enemy", tag: "[Talons]", cd: 1, effect: null },
            { name: "NEEDLE LANCE", pm: "P", type: "Damage", power: 20, trigger: 4, scale: "ATK", target: "Random Enemy", tag: "[Lance]", cd: 1, effect: null },
            { name: "LICK", pm: "P", type: "Damage", power: 65, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Lick]", cd: 1, effect: "50% Chance to remove all BUFFS. 50% Chance to remove all enemy tokens." },
            { name: "BELLY FLOP", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "HP", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "SATS TOSS", pm: "P", type: "Damage", power: 0, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: "If the target has SHIELD, this move's power is your SATS / 100." }
        ],
        "T3": [
            { name: "CLOBBER", pm: "P", type: "Damage", power: 100, trigger: 1, scale: "ATK", target: "Random Enemy", tag: null, cd: 3, effect: "25% Chance to STUN 1." },
            { name: "EXPLODE", pm: "P", type: "Damage", power: 150, trigger: 1, scale: "ATK", target: "All Enemies", tag: null, cd: 3, effect: "User faints." }
        ]
    },
    "Fireborn": {
        "T0": [
            { name: "METEOR", pm: "M", type: "Damage", power: 15, trigger: 3, scale: "MAG", target: "Random Enemy", tag: null, cd: 1, effect: "25% Chance to BURN 2." },
            { name: "FIREBALL", pm: "M", type: "Damage", power: 30, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: "100% Chance to spawn 1 SUNLIGHT." },
            { name: "SCORCH", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Front Enemies", tag: null, cd: 1, effect: "50% Chance to BURN 2. 100% Chance to remove all BUFFS." }
        ],
        "T1": [
            { name: "HEAT SHIELD", pm: "M", type: "Shield", power: 20, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 2, effect: "100% Chance to RES UP 2." },
            { name: "BLAZE BLAST", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to BURN 5." },
            { name: "WILDFIRE", pm: "M", type: "Damage", power: 20, trigger: 4, scale: "MAG", target: "Random Enemy", tag: null, cd: 2, effect: "25% Chance to BURN 2." },
            { name: "FIRE BREATH", pm: "M", type: "Damage", power: 50, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Breath]", cd: 2, effect: "50% Chance to BURN 2. 50% Chance to RES BREAK 2." },
            { name: "HEATWAVE", pm: "M", type: "Damage", power: 25, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "50% Chance to BURN 2." }
        ],
        "T2": [
            { name: "ENFLAME", pm: "M", type: "Shield", power: 20, trigger: 2, scale: "MAG", target: "Self", tag: null, cd: 2, effect: "25% Chance to MAG UP 2. 25% Chance to HASTE 2." },
            { name: "WISPS", pm: "M", type: "Heal", power: 40, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 2, effect: "100% Chance to remove 1 DEBUFF." },
            { name: "FIERY HORNS", pm: "P", type: "Damage", power: 50, trigger: 2, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: "25% Chance to BURN 2." },
            { name: "FIRE FLOWER", pm: "M", type: "Damage", power: 70, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "50% Chance to BURN 2. 50% Chance to POISON 2." },
            { name: "INFERNO PUNCH", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 2, effect: "100% Chance to BURN 10." },
            { name: "FIRE TOWER", pm: "M", type: "Damage", power: 80, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "50% Chance to BURN 2. 50% Chance to RES BREAK 2." }
        ],
        "T3": [
            { name: "VOLCANO", pm: "P", type: "Damage", power: 100, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: null },
            { name: "FIERY REIGN", pm: "M", type: "Damage", power: 30, trigger: 4, scale: "MAG", target: "Random Enemy", tag: null, cd: 3, effect: "75% Chance to BURN 3." },
            { name: "FIRE BEAM", pm: "M", type: "Damage", power: 100, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Beam]", cd: 3, effect: "CONSUME SUNLIGHT: Increase power by 50." },
            { name: "ERUPTION", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "All Enemies", tag: null, cd: 3, effect: "50% Chance to BURN 3." }
        ]
    },
    "Atlantian": {
        "T0": [
            { name: "DEWDROP", pm: "M", type: "Heal", power: 20, trigger: 3, scale: "MAG", target: "Random Ally", tag: null, cd: 1, effect: "25% Chance to REGEN 2." },
            { name: "TORRENT", pm: "P", type: "Damage", power: 30, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: "50% Chance to DEF BREAK 2." },
            { name: "DOUBLE BUBBLE", pm: "M", type: "Damage", power: 20, trigger: 2, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "WAVE SPLASH", pm: "M", type: "Damage", power: 40, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: null }
        ],
        "T1": [
            { name: "WHIRL", pm: "M", type: "Damage", power: 20, trigger: 3, scale: "MAG", target: "Random Enemy", tag: null, cd: 2, effect: "100% Chance to remove 1 BUFF." },
            { name: "AQUALUNG", pm: "P", type: "Damage", power: 35, trigger: 1, scale: "ATK", target: "All Enemies", tag: null, cd: 2, effect: "100% Chance to remove all BUFFS." },
            { name: "SKY CANNON", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Random Enemy", tag: "[Cannon]", cd: 2, effect: "100% Chance to SHUFFLE." },
            { name: "LIGHT RAIN", pm: "M", type: "Heal", power: 20, trigger: 4, scale: "MAG", target: "Random Ally", tag: null, cd: 2, effect: "50% Chance to REGEN 2." },
            { name: "TYPHOON", pm: "M", type: "Damage", power: 20, trigger: 3, scale: "MAG", target: "Random Enemy", tag: null, cd: 1, effect: "CONSUME LEAF AND SHELL: Double power." }
        ],
        "T2": [
            { name: "DELUGE", pm: "M", type: "Damage", power: 70, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "CONSUME SHELL: Target ALL ENEMIES." },
            { name: "TIDAL WAVE", pm: "M", type: "Damage", power: 65, trigger: 1, scale: "MAG", target: "Front Enemies", tag: null, cd: 2, effect: "100% Chance to SHUFFLE." },
            { name: "AQUA LANCE", pm: "P", type: "Damage", power: 40, trigger: 2, scale: "ATK", target: "Single Enemy", tag: "[Lance]", cd: 2, effect: "50% Chance to DEF BREAK 2." },
            { name: "FROST PUNCH", pm: "P", type: "Damage", power: 80, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 2, effect: "100% Chance to RES BREAK 2." },
            { name: "GLACIAL ORBS", pm: "M", type: "Shield", power: 30, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "50% Chance to REGEN 3. 50% Chance to RES UP 3." }
        ],
        "T3": [
            { name: "MAELSTROM", pm: "M", type: "Damage", power: 60, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 3, effect: "50% Chance to spawn 1 SHELL." },
            { name: "STEAM SHOOT", pm: "P", type: "Damage", power: 90, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: "CONSUME SUNLIGHT: Increase power by 50." },
            { name: "JUSTICE PUNCH", pm: "P", type: "Damage", power: 100, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 3, effect: null },
            { name: "BLIZZARD LANCE", pm: "P", type: "Damage", power: 60, trigger: 2, scale: "ATK", target: "Single Enemy", tag: "[Lance]", cd: 3, effect: "100% Chance to remove ALL BUFFS." },
            { name: "BLIZZARD BEAM", pm: "M", type: "Damage", power: 110, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Beam]", cd: 3, effect: null }
        ]
    },
    "Overgrowth": {
        "T0": [
            { name: "ROOT", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "PETAL", pm: "M", type: "Damage", power: 20, trigger: 2, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: "50% Chance to spawn 1 LEAF." },
            { name: "BRAMBLE", pm: "P", type: "Damage", power: 25, trigger: 2, scale: "ATK", target: "Random Enemy", tag: null, cd: 1, effect: null },
            { name: "POISON PUNCH", pm: "P", type: "Damage", power: 30, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 1, effect: "100% Chance to POISON 2." }
        ],
        "T1": [
            { name: "SPORES", pm: "M", type: "Damage", power: 10, trigger: 2, scale: "MAG", target: "All Enemies", tag: "[Spores]", cd: 2, effect: "25% Chance to DEF BREAK 2. 25% Chance to RES BREAK 2. 50% Chance to POISON 2." },
            { name: "VINE SLASH", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "BLOSSOM", pm: "M", type: "Heal", power: 10, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 2, effect: "50% Chance to remove 1 DEBUFF." },
            { name: "THWACK", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: null }
        ],
        "T2": [
            { name: "ENDLESS VINES", pm: "P", type: "Damage", power: 40, trigger: 2, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: "CONSUME LEAF: Increase trigger count by 2." },
            { name: "WOODLAND STEP", pm: "M", type: "Shield", power: 50, trigger: 1, scale: "RES", target: "Single Ally", tag: null, cd: 2, effect: "100% Chance to SWAP." },
            { name: "LEAF STORM", pm: "M", type: "Damage", power: 35, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "25% Chance to spawn 1 LEAF. 100% Chance to remove all BUFFS." },
            { name: "WILD WIND", pm: "M", type: "Damage", power: 80, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "50% Chance to SHUFFLE." },
            { name: "NECTAR DRAIN", pm: "M", type: "Damage", power: 50, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "HEAL equal to 50% of the damage dealt." }
        ],
        "T3": [
            { name: "LEAF BEAM", pm: "M", type: "Damage", power: 100, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Beam]", cd: 3, effect: "CONSUME LEAF: Increase power by 50." },
            { name: "CACTUS BASH", pm: "P", type: "Damage", power: 90, trigger: 1, scale: "DEF", target: "Single Enemy", tag: null, cd: 3, effect: "100% Chance to remove all BUFFS." },
            { name: "HEALING WIND", pm: "M", type: "Heal", power: 30, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "100% Chance to REGEN 3." },
            { name: "WILDGROWTH", pm: "M", type: "Shield", power: 30, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "50% Chance to spawn 2 LEAF." }
        ]
    },
    "Whimsical": {
        "T0": [
            { name: "ZAP", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "DANCE", pm: "M", type: "Shield", power: 30, trigger: 1, scale: "MAG", target: "Single Ally", tag: "[Dance]", cd: 1, effect: "100% Chance to SWAP." },
            { name: "BOLT", pm: "M", type: "Damage", power: 15, trigger: 1, scale: "MAG", target: "All Enemies", tag: "[Bolt]", cd: 2, effect: null },
            { name: "STAR", pm: "P", type: "Damage", power: 35, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: "50% Chance to STUN 1." }
        ],
        "T1": [
            { name: "GLITTER", pm: "M", type: "Damage", power: 25, trigger: 3, scale: "SPD", target: "Random Enemy", tag: null, cd: 2, effect: "50% Chance to remove 1 BUFF." },
            { name: "DAYDREAM", pm: "M", type: "Heal", power: 50, trigger: 1, scale: "MAG", target: "Single Ally", tag: null, cd: 2, effect: "100% Chance to HASTE 2." },
            { name: "STARBOLT", pm: "M", type: "Damage", power: 35, trigger: 2, scale: "MAG", target: "Random Enemy", tag: null, cd: 2, effect: null },
            { name: "DAZZLE", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "SHOCK PUNCH", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Punch]", cd: 1, effect: "25% Chance to STUN 1." },
            { name: "POCO SONG", pm: "M", type: "Shield", power: 30, trigger: 1, scale: "MAG", target: "All Allies", tag: "[Song]", cd: 2, effect: "100% Chance to ATK UP 3. 100% Chance to MAG UP 3." }
        ],
        "T2": [
            { name: "THUNDERCLAP", pm: "M", type: "Damage", power: 35, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "100% Chance to remove all BUFFS." },
            { name: "ZAP TACKLE", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "25% Chance to STUN 1." },
            { name: "LIGHT SHIELD", pm: "M", type: "Shield", power: 70, trigger: 1, scale: "MAG", target: "Single Ally", tag: null, cd: 2, effect: "50% Chance to RES UP 2." },
            { name: "THUNDER SLASH", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Front Enemies", tag: null, cd: 2, effect: "100% Chance to SHUFFLE." }
        ],
        "T3": [
            { name: "RADIANCE", pm: "M", type: "Shield", power: 40, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "100% Chance to reduce cooldowns by 1." },
            { name: "STARLIGHT", pm: "M", type: "Damage", power: 100, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 3, effect: null },
            { name: "LIGHT CANNON", pm: "P", type: "Damage", power: 65, trigger: 2, scale: "ATK", target: "Random Enemy", tag: "[Cannon]", cd: 3, effect: "100% Chance to remove all BUFFS." }
        ]
    },
    "Nightwatch": {
        "T0": [
            { name: "SHADE", pm: "M", type: "Damage", power: 40, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "MURK", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "SPD", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "SHADOW", pm: "M", type: "Shield", power: 20, trigger: 1, scale: "SPD", target: "Self", tag: null, cd: 1, effect: "100% Chance to HASTE 2. 100% Chance to ATK UP 2." }
        ],
        "T1": [
            { name: "GHOST BREATH", pm: "M", type: "Damage", power: 25, trigger: 1, scale: "MAG", target: "All Enemies", tag: "[Ghost] [Breath]", cd: 2, effect: null },
            { name: "POISON BITE", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Bite]", cd: 2, effect: "100% Chance to POISON 2." },
            { name: "REND", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "POISON CLOUD", pm: "P", type: "Damage", power: 10, trigger: 4, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: "100% Chance to POISON 3." }
        ],
        "T2": [
            { name: "NIGHTMARE", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Front Enemies", tag: null, cd: 2, effect: "50% Chance to spawn 1 DARKNESS. 100% Chance to remove all BUFFS." },
            { name: "SHADOW AXE", pm: "P", type: "Damage", power: 80, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "DARK MATTER", pm: "M", type: "Damage", power: 20, trigger: 2, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "25% Chance to POISON 2. 25% Chance to BLIND 2." },
            { name: "EXPUNGE", pm: "M", type: "Damage", power: 10, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 3, effect: "Trigger up to 3 of the target's POISON stacks at once, then remove them." }
        ],
        "T3": [
            { name: "OBLIVION", pm: "M", type: "Damage", power: 65, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 3, effect: "CONSUME DARKNESS: Increase power by 35." },
            { name: "DOOMSDAY", pm: "M", type: "Damage", power: 45, trigger: 2, scale: "MAG", target: "All Enemies", tag: null, cd: 5, effect: "100% Chance to remove 1 BUFF." },
            { name: "DARK CHOMP", pm: "P", type: "Damage", power: 70, trigger: 2, scale: "ATK", target: "Random Enemy", tag: "[Bite]", cd: 2, effect: "50% Chance to spawn 1 DARKNESS." }
        ]
    },
    "Brawler": {
        "T0": [
            { name: "UPPERCUT", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "PUMMEL", pm: "P", type: "Damage", power: 20, trigger: 2, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: "25% Chance to DEF BREAK 2." }
        ],
        "T1": [
            { name: "QUAKE", pm: "P", type: "Damage", power: 15, trigger: 2, scale: "ATK", target: "All Enemies", tag: null, cd: 2, effect: null },
            { name: "BERSERK", pm: "P", type: "Shield", power: 50, trigger: 1, scale: "ATK", target: "Self", tag: null, cd: 2, effect: "100% Chance to ATK UP 3. 100% Chance to HASTE 3." },
            { name: "BIG BRAWL", pm: "P", type: "Damage", power: 25, trigger: 2, scale: "ATK", target: "Front Enemies", tag: null, cd: 2, effect: "100% Chance to remove all BUFFS." },
            { name: "TANTRUM", pm: "P", type: "Damage", power: 35, trigger: 2, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: null }
        ],
        "T2": [
            { name: "BOULDER BREAK", pm: "P", type: "Damage", power: 80, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to DEF BREAK 2." },
            { name: "SOUL PUNCH", pm: "M", type: "Damage", power: 70, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Punch]", cd: 2, effect: "100% Chance to remove 1 BUFF." },
            { name: "JUGGERNAUT", pm: "P", type: "Shield", power: 50, trigger: 1, scale: "ATK", target: "Self", tag: null, cd: 2, effect: "100% Chance to INVINCIBLE 3." },
            { name: "ROCK SPELL", pm: "M", type: "Damage", power: 45, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "50% Chance to DEF BREAK 2. 50% Chance to RES BREAK 2." }
        ],
        "T3": [
            { name: "SNEAKY STRIKES", pm: "P", type: "Damage", power: 30, trigger: 2, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: "CONSUME DARKNESS: Increase trigger count by 3." },
            { name: "RECKLESS PUNCH", pm: "P", type: "Damage", power: 110, trigger: 1, scale: "ATK", target: "Random Enemy", tag: "[Punch]", cd: 3, effect: "100% Chance to DEF BREAK 2." },
            { name: "TERRA CRUSH", pm: "P", type: "Damage", power: 100, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: null },
            { name: "SEISMIC PULSE", pm: "M", type: "Damage", power: 35, trigger: 2, scale: "MAG", target: "All Enemies", tag: null, cd: 3, effect: null }
        ]
    },
    "Dragoon": {
        "T0": [
            { name: "FLARE", pm: "M", type: "Damage", power: 40, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Flare]", cd: 1, effect: "50% Chance to RES BREAK 2." },
            { name: "BITE", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Bite]", cd: 1, effect: "50% Chance to DEF BREAK 2." }
        ],
        "T1": [
            { name: "CRUSH", pm: "P", type: "Damage", power: 45, trigger: 1, scale: "ATK", target: "Front Enemies", tag: null, cd: 2, effect: "50% Chance to DEF BREAK 2." },
            { name: "BREATH", pm: "M", type: "Damage", power: 35, trigger: 1, scale: "MAG", target: "All Enemies", tag: "[Breath]", cd: 2, effect: null },
            { name: "CHOMP", pm: "P", type: "Damage", power: 60, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Bite]", cd: 2, effect: null },
            { name: "SCATHE", pm: "M", type: "Damage", power: 50, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to remove 2 enemy tokens." }
        ],
        "T2": [
            { name: "WYVERN ASCENT", pm: "M", type: "Shield", power: 50, trigger: 1, scale: "ATK", target: "Self", tag: null, cd: 2, effect: "100% Chance to ATK UP 2. 100% Chance to MAG UP 2. 100% Chance to HASTE 2." },
            { name: "SKYDIVE", pm: "P", type: "Damage", power: 80, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "WYRMFLARE", pm: "M", type: "Damage", power: 80, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "DRACO BITE", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Single Enemy", tag: "[Bite]", cd: 2, effect: "100% Chance to remove all BUFFS." },
            { name: "SPIKY TAIL", pm: "P", type: "Damage", power: 50, trigger: 2, scale: "ATK", target: "Random Enemy", tag: null, cd: 2, effect: "100% Chance to DEF BREAK 2. 100% Chance to remove all BUFFS." }
        ],
        "T3": [
            { name: "DRAGON BEAM", pm: "M", type: "Damage", power: 110, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Beam]", cd: 3, effect: null },
            { name: "CRUSHING JAWS", pm: "P", type: "Damage", power: 40, trigger: 3, scale: "ATK", target: "Single Enemy", tag: "[Bite]", cd: 3, effect: "100% Chance to remove 1 enemy token." },
            { name: "BLACK STORM", pm: "P", type: "Damage", power: 45, trigger: 1, scale: "ATK", target: "All Enemies", tag: null, cd: 3, effect: "50% Chance to ATK BREAK 2." }
        ]
    },
    "Mystic": {
        "T0": [
            { name: "KISS", pm: "M", type: "Damage", power: 40, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "HEAL DANCE", pm: "M", type: "Heal", power: 45, trigger: 1, scale: "MAG", target: "Single Ally", tag: "[Dance]", cd: 1, effect: "100% Chance to SWAP." },
            { name: "PSIONIC", pm: "M", type: "Damage", power: 30, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 1, effect: "100% Chance to SHUFFLE." },
            { name: "MAGIC SONG", pm: "M", type: "Heal", power: 20, trigger: 1, scale: "MAG", target: "All Allies", tag: "[Song]", cd: 1, effect: "100% Chance to remove 1 DEBUFF." }
        ],
        "T1": [
            { name: "ENERGY WIPE", pm: "M", type: "Damage", power: 40, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to remove all enemy tokens." },
            { name: "MAGIC BLAST", pm: "M", type: "Damage", power: 60, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "FAERIE FIRE", pm: "M", type: "Damage", power: 25, trigger: 3, scale: "MAG", target: "Random Enemy", tag: null, cd: 2, effect: "25% Chance to BURN 2." },
            { name: "NULLIFY", pm: "M", type: "Damage", power: 10, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "50% Chance to MAG BREAK 2. 25% Chance to SILENCE 1." }
        ],
        "T2": [
            { name: "HEX", pm: "M", type: "Damage", power: 70, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to remove all BUFFS." },
            { name: "HARMONIZE", pm: "M", type: "Heal", power: 40, trigger: 1, scale: "RES", target: "Single Ally", tag: null, cd: 3, effect: "Double all ally tokens." },
            { name: "TIME TRAVEL", pm: "M", type: "Heal", power: 30, trigger: 1, scale: "MAG", target: "Single Ally", tag: null, cd: 3, effect: "Increase target's TURN METER by 50." },
            { name: "TIME BREAK", pm: "M", type: "Damage", power: 60, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "Reduce target's TURN METER by 50." },
            { name: "AETHER HEAL", pm: "M", type: "Heal", power: 40, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "50% Chance to remove 1 DEBUFF." },
            { name: "ARCANA", pm: "M", type: "Damage", power: 45, trigger: 1, scale: "MAG", target: "All Enemies", tag: null, cd: 2, effect: "50% Chance to apply RES BREAK 2." },
            { name: "MIRROR BURST", pm: "M", type: "Damage", power: 35, trigger: 1, scale: "RES", target: "All Enemies", tag: null, cd: 2, effect: null }
        ],
        "T3": [
            { name: "LUSTER BEAM", pm: "M", type: "Damage", power: 110, trigger: 1, scale: "MAG", target: "Single Enemy", tag: "[Beam]", cd: 3, effect: null },
            { name: "GRAND AURA", pm: "M", type: "Shield", power: 50, trigger: 1, scale: "MAG", target: "All Allies", tag: null, cd: 3, effect: "100% Chance to gain 1 random BUFF." },
            { name: "LIGHT SONG", pm: "M", type: "Heal", power: 20, trigger: 1, scale: "MAG", target: "All Allies", tag: "[Song]", cd: 3, effect: "Reduce target's cooldowns by 1." },
            { name: "DARK SONG", pm: "M", type: "Damage", power: 20, trigger: 1, scale: "MAG", target: "All Enemies", tag: "[Song]", cd: 3, effect: "50% Chance to SILENCE 1." }
        ]
    },
    "Ironclad": {
        "T0": [
            { name: "GRIND", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "DEF", target: "Single Enemy", tag: null, cd: 1, effect: null },
            { name: "GUARD UP", pm: "P", type: "Shield", power: 20, trigger: 1, scale: "DEF", target: "Front Allies", tag: null, cd: 1, effect: "50% Chance to DEF UP 2." },
            { name: "SHARDS", pm: "P", type: "Damage", power: 15, trigger: 3, scale: "ATK", target: "Random Enemy", tag: null, cd: 1, effect: null }
        ],
        "T1": [
            { name: "HAMMER", pm: "P", type: "Damage", power: 35, trigger: 2, scale: "ATK", target: "Random Enemy", tag: "[Hammer]", cd: 2, effect: null },
            { name: "FORTIFY", pm: "P", type: "Shield", power: 40, trigger: 1, scale: "DEF", target: "Front Allies", tag: null, cd: 2, effect: "50% Chance to DEF UP 2." },
            { name: "RAZOR", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 1, effect: "100% Chance to remove 1 BUFF." },
            { name: "QUADRA LANCE", pm: "P", type: "Damage", power: 15, trigger: 4, scale: "ATK", target: "Single Enemy", tag: "[Lance]", cd: 2, effect: "25% Chance to DEF BREAK 2. 25% Chance to remove 1 BUFF." },
            { name: "METAL MAGIC", pm: "M", type: "Damage", power: 50, trigger: 1, scale: "MAG", target: "Single Enemy", tag: null, cd: 2, effect: "50% Chance to MAG BREAK 2." },
            { name: "DISARM", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to ATK BREAK 2." },
            { name: "SHIELD BASH", pm: "P", type: "Damage", power: 50, trigger: 1, scale: "DEF", target: "Single Enemy", tag: null, cd: 2, effect: "Gain SHIELD equal to 50% of the damage dealt." }
        ],
        "T2": [
            { name: "BULWARK", pm: "P", type: "Shield", power: 50, trigger: 1, scale: "DEF", target: "Front Allies", tag: null, cd: 2, effect: "50% Chance to RES UP 2." },
            { name: "SKEWER", pm: "P", type: "Damage", power: 70, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to remove 1 enemy token." },
            { name: "METAL BALL", pm: "P", type: "Damage", power: 85, trigger: 1, scale: "DEF", target: "Single Enemy", tag: null, cd: 2, effect: null },
            { name: "SHRAPNEL", pm: "P", type: "Damage", power: 35, trigger: 1, scale: "DEF", target: "All Enemies", tag: null, cd: 2, effect: "100% Chance to remove all enemy tokens." },
            { name: "PETRIFY", pm: "P", type: "Damage", power: 40, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 2, effect: "100% Chance to STUN 1." }
        ],
        "T3": [
            { name: "TITAN BASH", pm: "P", type: "Damage", power: 90, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: "100% Chance to DEF BREAK 5." },
            { name: "STEEL BLADE", pm: "P", type: "Damage", power: 100, trigger: 1, scale: "ATK", target: "Single Enemy", tag: null, cd: 3, effect: null }
        ]
    }
};

const passiveData = {
    "CRITICAL EYE": "Moves that target RANDOM ENEMY gain +25% CRIT CHANCE.",
    "BIG HEART": "BATTLE START: Increase MAXHP by 20%.",
    "ANIMATED": "BATTLE START: Gain HASTE 2.",
    "SHORT REST": "TURN START: If HP is less than 75%, HEAL 10% MAX HP.",
    "LONG REST": "TURN START: If HP is less than 50%, HEAL to full HP. Once per battle.",
    "STALWART": "ON DAMAGED: Gain SHIELD equal to 5% MAX HP.",
    "APOCALYPSE": "TURN START: If HP is less than 25%, refresh all cooldowns.",
    "CHUBBY": "While HP is greater than 50%: Reduce incoming damage by 15%.",
    "WARP SPEED": "While buffed with HASTE: Gain +30% CRIT CHANCE.",
    "STINKY": "BATTLE START: Apply SLOW 2 to FRONT ENEMIES.",
    "WILD HEART": "Moves that target RANDOM ENEMY gain +1 trigger.",
    "BASIC STRIKER": "NORMAL moves gain +20 power.",
    "TACTICIAN": "ON DAMAGED: Gain +15 TURN METER.",
    "FLIGHT": "ON DAMAGED: 25% chance to gain EVADE 1.",
    "VICIOUS": "TURN START: Apply DEF BREAK 2 to FRONT ENEMIES.",
    "LAST STAND": "TURN START: If HP is less than 50%, GAIN INVINCIBLE 2. Once per battle.",
    "GALEFORCE": "BATTLE START: Apply HASTE 2 to ALL ALLIES.",
    "MIGHTY FLUFF": "BATTLE START: Double MAX HP.",
    "MY HERO": "BATTLE START: Gain INVINCIBLE 1.",
    "FOREST GUARD": "BATTLE START: All allies gain SHIELD equal to 15% MAX HP.",
    "PROTECTOR": "ON SHIELD ALLY: 50% Chance to apply DEF UP 2.",
    "COUNTER STANCE": "ON SHIELDED: Gain ATK UP 3.",
    "HEALING GROVE": "ON HEALED: 50% Chance to spawn 1 LEAF.",
    "SCOUNDREL": "ON ATTACK: 50% chance to remove 1 BUFF.",
    "LANCER": "LANCE moves gain +1 trigger.",
    "APEX MON": "ON ENEMY FAINT: Gain +50 TURN METER.",
    "LEVIATHAN": "Increase SPD by the % of HP missing.",
    "TAIL THRASHER": "TAIL SLAM targets ALL ENEMIES.",
    "CANNONEER": "CANNON moves gain +1 trigger.",
    "BIG TONGUE": "LICK targets ALL ENEMIES.",
    "LUCKY CHARM": "TURN START: 25% Chance to gain EVADE 2.",
    "COPYCAT": "ON DAMAGED: Copy BUFFS from attacker.",
    "SMOLDER": "TURN START: Apply BURN 2 to RANDOM ENEMY.",
    "FIRE TALONS": "TALONS applies BURN 2 and DEF BREAK 2.",
    "MAX BURN": "BURN damage triggers 1 additional time.",
    "SUNFLARE": "BATTLE START: Spawn 2 SUNLIGHT.",
    "HOT HEAD": "TURN START: Spawn 1 SUNLIGHT.",
    "DRENCH": "ATLANTIAN moves that target ALL ENEMIES deal +15% damage.",
    "SLIMY SCALES": "While buffed with REGEN: Gain +15% EVASION.",
    "BLUBBER": "Reduce incoming damage by 10%.",
    "HOT WATER": "ATLANTIAN moves apply BURN 3.",
    "CALM MIST": "TURN START: All allies HEAL 5% MAX HP.",
    "SEASHORE": "BATTLE START and TURN START: 75% Chance to spawn 1 SHELL.",
    "REGROWTH": "BATTLE START and TURN START: 75% Chance to spawn 1 LEAF.",
    "MORE SPORE": "SPORES gains +1 trigger.",
    "SAPROLING": "ON DAMAGED: 50% chance to spawn 1 LEAF.",
    "REGEN SCALES": "TURN END: Heal 10% MAX HP.",
    "MAX POISON": "POISON damage triggers 1 additional time.",
    "SLUDGE": "ON DAMAGED: 50% chance to apply SLOW 2 to the attacker.",
    "RAINBOW AURA": "TURN START: If HP is less than 75%, gain REGEN 3.",
    "ELECTRIFY": "BOLT gains +20 power.",
    "FLASHBANG": "WHIMSICAL moves have a 10% chance to apply STUN 1.",
    "SUPERCHARGE": "BATTLE START: Gain MAG UP 2.",
    "CLOUD SEED": "BATTLE START: All allies gain REGEN 5.",
    "AUTO BOLT": "BOLT gains +1 trigger.",
    "SONGBIRD": "SONG moves spawn 3 random tokens.",
    "PHANTOM": "While buffed: Gain +15% EVASION.",
    "CURSED": "ON DAMAGED: 50% chance to apply RANDOM DEBUFF 2 to the attacker.",
    "TOXIC BODY": "ON DAMAGED: 50% chance to apply POISON 2 to the attacker.",
    "RANDOM POISON": "TURN START: Apply POISON 2 to RANDOM ENEMY.",
    "CHAOS": "TURN START: Apply 1 random DEBUFF to a RANDOM ENEMY.",
    "DARK HARVEST": "ON DAMAGED: 25% Chance to spawn 1 DARKNESS.",
    "GHOSTLY": "GHOST moves gain +2 triggers.",
    "SHADOW GIFT": "TURN START: 50% Chance to spawn 1 DARKNESS.",
    "VENOMOUS": "NIGHTWATCH moves apply POISON 2.",
    "HEAVY PUNCHER": "PUNCH moves deal +20% damage.",
    "BRUISER": "BATTLE START: If in FRONT, gain ATK UP 2 and DEF UP 2.",
    "DEF BREAKER": "PHYSICAL moves have a 50% chance to apply DEF BREAK 2.",
    "SLUGGER": "Moves that target SINGLE ENEMY apply SHUFFLE.",
    "LIMIT BREAK": "DAMAGE moves gain 10 power.",
    "ROCK ARMOR": "ON DAMAGED: Gain DEF UP 2 and RES UP 2.",
    "BERSERKER": "Increase damage by the % of HP missing.",
    "BUSHIDO": "BATTLE START: If in FRONT, gain ATK UP 3 and HASTE 3.",
    "DRAGOON SOUL": "TURN START: If HP is less than 50%, remove all DEBUFFS and heal to full. Once per battle.",
    "KAIJU STANCE": "BEAM moves target ALL ENEMIES. Damage reduced by 25% with multiple targets.",
    "SHARP TEETH": "BITE moves deal +30% damage.",
    "DRAGON EYE": "DRAGOON moves gain +25% CRIT CHANCE.",
    "AUTO FLARE": "FLARE gains +2 triggers.",
    "MANA GIFT": "ON HEAL ALLY: Reduce target's cooldowns by 1.",
    "SPELLSHIELD": "BATTLE START: Gain HEXPROOF 5.",
    "WONDER CHIRP": "BATTLE START: ALL ALLIES gain 1 random BUFF.",
    "ELASTIC": "ON SWAP: Gain INVINCIBLE 2.",
    "SOUL BLASTER": "DAMAGE moves now scale with RES.",
    "RES BREAKER": "MAGICAL moves have a 50% chance to apply RES BREAK 2.",
    "CLERIC": "HEAL moves gain 20 power.",
    "GUARD": "BATTLE START: Gain DEF UP 3.",
    "BARRIER": "BATTLE START: Gain RES UP 3.",
    "TANK": "SHIELD moves gain 20 power.",
    "STEEL SKIN": "Increase SHIELD gained by 15%.",
    "HEAVY PLATE": "TURN END: Gain SHIELD equal to 10% MAX HP.",
    "OVERGUARD": "ON SHIELDED: Gain DEF UP 2 and RES UP 2.",
    "METALSMITH": "HAMMER gains +2 triggers.",
    "QUICK SHIELD": "BATTLE START: Gain SHIELD equal to 10% MAX HP.",
    "EXOSKELETON": "BATTLE START: Gain SHIELD equal to 25% DEF.",
    "BOMB SCALING": "EXPLODE deals 20% more damage and leaves this MoN at 1 HP instead of fainting.",
    "MAX POLLEN": "BURN and POISON damage triggers 1 additional time.",
    "TUNNELER": "ON DAMAGED: 50% chance to gain BURROW 2. Once per battle.",
    "MULTI LEAF": "1 additional LEAF token can trigger each turn.",
    "HOT ENGINE": "TURN START: Consume 1 SUNLIGHT to trigger BURN on all enemies.",
    "FERAL": "If HP is 60% or less, DAMAGE moves that target SINGLE ENEMY gain +1 trigger.",
    "ATOMIC ROAR": "BATTLE START: 25% chance to MAG BREAK 1 and ATK BREAK 1 on all enemies.",
    "SLIMEY STUFF": "BATTLE START: Gain HEXPROOF 3. While buffed, ignore CRITS."
};
  
 const monData = {
"001 Birb": { normal: { houses: ["Fireborn"], moves: ["CLAWS", "METEOR", "FIREBALL", "BOLT", "HEAT SHIELD", "STARBOLT", "WILDFIRE", "HEATWAVE", "TALONS", "WISPS", "THUNDERCLAP", "ENFLAME", "NIGHTMARE", "FIRE TOWER", "WYRMFLARE", "WILD WIND", "VOLCANO", "FIERY REIGN", "LUSTER BEAM", "RADIANCE", "LIGHT CANNON"], passives: ["CRITICAL EYE", "ANIMATED", "SMOLDER", "SHORT REST", "SUPERCHARGE", "RAINBOW AURA", "WARP SPEED", "WILD HEART", "SUNFLARE", "FIRE TALONS", "MAX BURN", "HOT HEAD", "SPELLSHIELD", "ELECTRIFY"], stats: { hp: 100, atk: 50, mag: 73, def: 54, res: 53, spd: 60 }, sprite: "assets/001_n.png" }, sparkly: { houses: ["Nightwatch"], moves: ["CLAWS", "SHADE", "MURK", "PSIONIC", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "NULLIFY", "ENERGY WIPE", "AETHER HEAL", "ARCANA", "FIRE FLOWER", "HEX", "OBLIVION", "WYRMFLARE", "WILD WIND", "TIME BREAK", "DOOMSDAY", "FIERY REIGN", "GRAND AURA", "DARK SONG"], passives: ["CRITICAL EYE", "ANIMATED", "RANDOM POISON", "SHORT REST", "WONDER CHIRP", "CHAOS", "WARP SPEED", "WILD HEART", "PHANTOM", "CURSED", "TOXIC BODY", "SHADOW GIFT", "SPELLSHIELD", "GHOSTLY"], sprite: "assets/001_s.png" } },
 "002 Feenix": { normal: { houses: ["Fireborn", "Whimsical"], moves: ["CLAWS", "METEOR", "FIREBALL", "BOLT", "HEAT SHIELD", "STARBOLT", "WILDFIRE", "HEATWAVE", "TALONS", "WISPS", "THUNDERCLAP", "ENFLAME", "NIGHTMARE", "FIRE TOWER", "WYRMFLARE", "WILD WIND", "VOLCANO", "FIERY REIGN", "LUSTER BEAM", "RADIANCE", "LIGHT CANNON"], passives: ["CRITICAL EYE", "ANIMATED", "SMOLDER", "SHORT REST", "SUPERCHARGE", "RAINBOW AURA", "WARP SPEED", "WILD HEART", "SUNFLARE", "FIRE TALONS", "MAX BURN", "HOT HEAD", "SPELLSHIELD", "ELECTRIFY"], stats: { hp: 129, atk: 66, mag: 94, def: 72, res: 67, spd: 80 }, sprite: "assets/002_n.png" }, sparkly: { houses: ["Mystic", "Nightwatch"], moves: ["CLAWS", "SHADE", "MURK", "PSIONIC", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "NULLIFY", "ENERGY WIPE", "AETHER HEAL", "ARCANA", "FIRE FLOWER", "HEX", "OBLIVION", "WYRMFLARE", "WILD WIND", "TIME BREAK", "DOOMSDAY", "FIERY REIGN", "GRAND AURA", "DARK SONG"], passives: ["CRITICAL EYE", "ANIMATED", "RANDOM POISON", "SHORT REST", "WONDER CHIRP", "CHAOS", "WARP SPEED", "WILD HEART", "PHANTOM", "CURSED", "TOXIC BODY", "SHADOW GIFT", "SPELLSHIELD", "GHOSTLY"], sprite: "assets/002_s.png" } },
 "003 Hawkamere": { normal: { houses: ["Fireborn", "Whimsical"], moves: ["CLAWS", "METEOR", "FIREBALL", "BOLT", "HEAT SHIELD", "STARBOLT", "WILDFIRE", "HEATWAVE", "TALONS", "WISPS", "THUNDERCLAP", "ENFLAME", "NIGHTMARE", "FIRE TOWER", "WYRMFLARE", "WILD WIND", "VOLCANO", "FIERY REIGN", "LUSTER BEAM", "RADIANCE", "LIGHT CANNON"], passives: ["CRITICAL EYE", "ANIMATED", "SMOLDER", "SHORT REST", "SUPERCHARGE", "RAINBOW AURA", "WARP SPEED", "WILD HEART", "SUNFLARE", "FIRE TALONS", "MAX BURN", "HOT HEAD", "SPELLSHIELD", "ELECTRIFY"], stats: { hp: 174, atk: 80, mag: 122, def: 89, res: 86, spd: 108 }, sprite: "assets/003_n.png" }, sparkly: { houses: ["Mystic", "Nightwatch"], moves: ["CLAWS", "SHADE", "MURK", "PSIONIC", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "NULLIFY", "ENERGY WIPE", "AETHER HEAL", "ARCANA", "FIRE FLOWER", "HEX", "OBLIVION", "WYRMFLARE", "WILD WIND", "TIME BREAK", "DOOMSDAY", "FIERY REIGN", "GRAND AURA", "DARK SONG"], passives: ["CRITICAL EYE", "ANIMATED", "RANDOM POISON", "SHORT REST", "WONDER CHIRP", "CHAOS", "WARP SPEED", "WILD HEART", "PHANTOM", "CURSED", "TOXIC BODY", "SHADOW GIFT", "SPELLSHIELD", "GHOSTLY"], sprite: "assets/003_s.png" } },
 "004 Axolot": { normal: { houses: ["Atlantian", "Mystic"], moves: ["PUNCH", "DEWDROP", "DOUBLE BUBBLE", "KISS", "DANCE", "AQUALUNG", "HEAL DANCE", "JUMP KICK", "POISON PUNCH", "TIDAL WAVE", "TIME TRAVEL", "AQUA LANCE", "INFERNO PUNCH", "HEX", "SOUL PUNCH", "MAELSTROM", "RECKLESS PUNCH", "JUSTICE PUNCH", "LIGHT SONG", "LIGHT CANNON", "GRAND AURA"], passives: ["SLIMY SCALES", "DRENCH", "MANA GIFT", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "CALM MIST", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "CLERIC", "SPELLSHIELD", "LAST STAND"], stats: { hp: 110, atk: 55, mag: 55, def: 65, res: 61, spd: 45 }, sprite: "assets/004_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["PUNCH", "METEOR", "FIREBALL", "FLARE", "DANCE", "BLAZE BLAST", "BITE", "JUMP KICK", "POISON PUNCH", "FIRE TOWER", "WISPS", "FIERY HORNS", "INFERNO PUNCH", "WYRMFLARE", "SOUL PUNCH", "FIRE BEAM", "RECKLESS PUNCH", "VOLCANO", "DRAGON BEAM", "JUSTICE PUNCH", "CRUSHING JAWS"], passives: ["SMOLDER", "MAX BURN", "DRAGOON SOUL", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "HOT HEAD", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "BUSHIDO", "SUNFLARE", "LAST STAND"], sprite: "assets/004_s.png" } },
 "005 Neptoon": { normal: { houses: ["Atlantian", "Mystic"], moves: ["PUNCH", "DEWDROP", "DOUBLE BUBBLE", "KISS", "DANCE", "AQUALUNG", "HEAL DANCE", "JUMP KICK", "POISON PUNCH", "TIDAL WAVE", "TIME TRAVEL", "AQUA LANCE", "INFERNO PUNCH", "HEX", "SOUL PUNCH", "MAELSTROM", "RECKLESS PUNCH", "JUSTICE PUNCH", "LIGHT SONG", "LIGHT CANNON", "GRAND AURA"], passives: ["SLIMY SCALES", "DRENCH", "MANA GIFT", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "CALM MIST", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "CLERIC", "SPELLSHIELD", "LAST STAND"], stats: { hp: 149, atk: 73, mag: 71, def: 80, res: 75, spd: 64 }, sprite: "assets/005_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["PUNCH", "METEOR", "FIREBALL", "FLARE", "DANCE", "BLAZE BLAST", "BITE", "JUMP KICK", "POISON PUNCH", "FIRE TOWER", "WISPS", "FIERY HORNS", "INFERNO PUNCH", "WYRMFLARE", "SOUL PUNCH", "FIRE BEAM", "RECKLESS PUNCH", "VOLCANO", "DRAGON BEAM", "JUSTICE PUNCH", "CRUSHING JAWS"], passives: ["SMOLDER", "MAX BURN", "DRAGOON SOUL", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "HOT HEAD", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "BUSHIDO", "SUNFLARE", "LAST STAND"], sprite: "assets/005_s.png" } },
 "006 Salamight": { normal: { houses: ["Atlantian", "Mystic"], moves: ["PUNCH", "DEWDROP", "DOUBLE BUBBLE", "KISS", "DANCE", "AQUALUNG", "HEAL DANCE", "JUMP KICK", "POISON PUNCH", "TIDAL WAVE", "TIME TRAVEL", "AQUA LANCE", "INFERNO PUNCH", "HEX", "SOUL PUNCH", "MAELSTROM", "RECKLESS PUNCH", "JUSTICE PUNCH", "LIGHT SONG", "LIGHT CANNON", "GRAND AURA"], passives: ["SLIMY SCALES", "DRENCH", "MANA GIFT", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "CALM MIST", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "CLERIC", "SPELLSHIELD", "LAST STAND"], stats: { hp: 198, atk: 93, mag: 86, def: 105, res: 102, spd: 79 }, sprite: "assets/006_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["PUNCH", "METEOR", "FIREBALL", "FLARE", "DANCE", "BLAZE BLAST", "BITE", "JUMP KICK", "POISON PUNCH", "FIRE TOWER", "WISPS", "FIERY HORNS", "INFERNO PUNCH", "WYRMFLARE", "SOUL PUNCH", "FIRE BEAM", "RECKLESS PUNCH", "VOLCANO", "DRAGON BEAM", "JUSTICE PUNCH", "CRUSHING JAWS"], passives: ["SMOLDER", "MAX BURN", "DRAGOON SOUL", "RAINBOW AURA", "HEAVY PUNCHER", "HEALING GROVE", "BARRIER", "HOT HEAD", "GALEFORCE", "HEAVY PUNCHER", "MY HERO", "BUSHIDO", "SUNFLARE", "LAST STAND"], sprite: "assets/006_s.png" } },
 "007 Gojiru": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "PETAL", "BRAMBLE", "FIREBALL", "BREATH", "SPORES", "FORTIFY", "CRUSH", "BLOSSOM", "WOODLAND STEP", "WYRMFLARE", "BELLY FLOP", "TALONS", "ENDLESS VINES", "WYVERN ASCENT", "BOULDER BREAK", "DRAGON BEAM", "LEAF BEAM", "OBLIVION", "FIRE BEAM", "HEALING WIND"], passives: ["ANIMATED", "REGROWTH", "REGEN SCALES", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "MORE SPORE", "ATOMIC ROAR", "VICIOUS", "MAX POISON", "SHORT REST", "FIRE TALONS"], stats: { hp: 107, atk: 54, mag: 54, def: 68, res: 63, spd: 39 }, sprite: "assets/007_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "FIREBALL", "MAGIC BLAST", "STARBOLT", "FORTIFY", "ENERGY WIPE", "DAYDREAM", "LIGHT SHIELD", "HEX", "AQUA LANCE", "TALONS", "ZAP TACKLE", "HARMONIZE", "BOULDER BREAK", "LUSTER BEAM", "STARLIGHT", "DARK SONG", "FIRE BEAM", "LIGHT SONG"], passives: ["ANIMATED", "RAINBOW AURA", "SUPERCHARGE", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "FLASHBANG", "ATOMIC ROAR", "VICIOUS", "SOUL BLASTER", "SHORT REST", "FIRE TALONS"], sprite: "assets/007_s.png" } },
 "008 Gaiaru": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "PETAL", "BRAMBLE", "FIREBALL", "BREATH", "SPORES", "FORTIFY", "CRUSH", "BLOSSOM", "WOODLAND STEP", "WYRMFLARE", "BELLY FLOP", "TALONS", "ENDLESS VINES", "WYVERN ASCENT", "BOULDER BREAK", "DRAGON BEAM", "LEAF BEAM", "OBLIVION", "FIRE BEAM", "HEALING WIND"], passives: ["ANIMATED", "REGROWTH", "REGEN SCALES", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "MORE SPORE", "ATOMIC ROAR", "VICIOUS", "MAX POISON", "SHORT REST", "FIRE TALONS"], stats: { hp: 140, atk: 67, mag: 70, def: 83, res: 89, spd: 52 }, sprite: "assets/008_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "FIREBALL", "MAGIC BLAST", "STARBOLT", "FORTIFY", "ENERGY WIPE", "DAYDREAM", "LIGHT SHIELD", "HEX", "AQUA LANCE", "TALONS", "ZAP TACKLE", "HARMONIZE", "BOULDER BREAK", "LUSTER BEAM", "STARLIGHT", "DARK SONG", "FIRE BEAM", "LIGHT SONG"], passives: ["ANIMATED", "RAINBOW AURA", "SUPERCHARGE", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "FLASHBANG", "ATOMIC ROAR", "VICIOUS", "SOUL BLASTER", "SHORT REST", "FIRE TALONS"], sprite: "assets/008_s.png" } },
 "009 Gaiazard": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "PETAL", "BRAMBLE", "FIREBALL", "BREATH", "SPORES", "FORTIFY", "CRUSH", "BLOSSOM", "WOODLAND STEP", "WYRMFLARE", "BELLY FLOP", "TALONS", "ENDLESS VINES", "WYVERN ASCENT", "BOULDER BREAK", "DRAGON BEAM", "LEAF BEAM", "OBLIVION", "FIRE BEAM", "HEALING WIND"], passives: ["ANIMATED", "REGROWTH", "REGEN SCALES", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "MORE SPORE", "ATOMIC ROAR", "VICIOUS", "MAX POISON", "SHORT REST", "FIRE TALONS"], stats: { hp: 188, atk: 86, mag: 86, def: 111, res: 111, spd: 67 }, sprite: "assets/009_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "FIREBALL", "MAGIC BLAST", "STARBOLT", "FORTIFY", "ENERGY WIPE", "DAYDREAM", "LIGHT SHIELD", "HEX", "AQUA LANCE", "TALONS", "ZAP TACKLE", "HARMONIZE", "BOULDER BREAK", "LUSTER BEAM", "STARLIGHT", "DARK SONG", "FIRE BEAM", "LIGHT SONG"], passives: ["ANIMATED", "RAINBOW AURA", "SUPERCHARGE", "CHUBBY", "STALWART", "SUNFLARE", "BRUISER", "SLIMY SCALES", "FLASHBANG", "ATOMIC ROAR", "VICIOUS", "SOUL BLASTER", "SHORT REST", "FIRE TALONS"], sprite: "assets/009_s.png" } },
 "010 Pachi": { normal: { houses: ["Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "GUARD UP", "AQUALUNG", "QUAKE", "GLITTER", "MAGIC BLAST", "DAYDREAM", "BELLY FLOP", "THUNDERCLAP", "JUGGERNAUT", "TIME BREAK", "HARMONIZE", "SOUL PUNCH", "WILD WIND", "LIGHT CANNON", "STARLIGHT", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "FLASHBANG", "RAINBOW AURA", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "ELECTRIFY", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "SUPERCHARGE"], stats: { hp: 109, atk: 44, mag: 55, def: 64, res: 68, spd: 47 }, sprite: "assets/010_n.png" }, sparkly: { houses: ["Ironclad"], moves: ["PUNCH", "PETAL", "POISON PUNCH", "GUARD UP", "AQUALUNG", "QUADRA LANCE", "THWACK", "MAGIC BLAST", "BLOSSOM", "LEAF STORM", "ENDLESS VINES", "BULWARK", "TIME BREAK", "HARMONIZE", "SKEWER", "WILD WIND", "CACTUS BASH", "LEAF BEAM", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "MAX POISON", "REGROWTH", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "TANK", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "GUARD"], sprite: "assets/010_s.png" } },
 "011 Stitchi": { normal: { houses: ["Brawler", "Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "GUARD UP", "AQUALUNG", "QUAKE", "GLITTER", "MAGIC BLAST", "DAYDREAM", "BELLY FLOP", "THUNDERCLAP", "JUGGERNAUT", "TIME BREAK", "HARMONIZE", "SOUL PUNCH", "WILD WIND", "LIGHT CANNON", "STARLIGHT", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "FLASHBANG", "RAINBOW AURA", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "ELECTRIFY", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "SUPERCHARGE"], stats: { hp: 141, atk: 57, mag: 74, def: 80, res: 86, spd: 64 }, sprite: "assets/011_n.png" }, sparkly: { houses: ["Ironclad", "Overgrowth"], moves: ["PUNCH", "PETAL", "POISON PUNCH", "GUARD UP", "AQUALUNG", "QUADRA LANCE", "THWACK", "MAGIC BLAST", "BLOSSOM", "LEAF STORM", "ENDLESS VINES", "BULWARK", "TIME BREAK", "HARMONIZE", "SKEWER", "WILD WIND", "CACTUS BASH", "LEAF BEAM", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "MAX POISON", "REGROWTH", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "TANK", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "GUARD"], sprite: "assets/011_s.png" } },
 "012 Teddychi": { normal: { houses: ["Brawler", "Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "GUARD UP", "AQUALUNG", "QUAKE", "GLITTER", "MAGIC BLAST", "DAYDREAM", "BELLY FLOP", "THUNDERCLAP", "JUGGERNAUT", "TIME BREAK", "HARMONIZE", "SOUL PUNCH", "WILD WIND", "LIGHT CANNON", "STARLIGHT", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "FLASHBANG", "RAINBOW AURA", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "ELECTRIFY", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "SUPERCHARGE"], stats: { hp: 181, atk: 81, mag: 97, def: 100, res: 112, spd: 82 }, sprite: "assets/012_n.png" }, sparkly: { houses: ["Ironclad", "Overgrowth"], moves: ["PUNCH", "PETAL", "POISON PUNCH", "GUARD UP", "AQUALUNG", "QUADRA LANCE", "THWACK", "MAGIC BLAST", "BLOSSOM", "LEAF STORM", "ENDLESS VINES", "BULWARK", "TIME BREAK", "HARMONIZE", "SKEWER", "WILD WIND", "CACTUS BASH", "LEAF BEAM", "GRAND AURA", "LIGHT SONG", "DRAGON BEAM"], passives: ["SHORT REST", "MAX POISON", "REGROWTH", "CLERIC", "STALWART", "SPELLSHIELD", "CHUBBY", "WARP SPEED", "RES BREAKER", "TANK", "GALEFORCE", "MIGHTY FLUFF", "SHADOW GIFT", "GUARD"], sprite: "assets/012_s.png" } },
 "013 Demidemon": { normal: { houses: ["Nightwatch"], moves: ["CLAWS", "MURK", "BITE", "SHADE", "GHOST BREATH", "GHOST BREATH", "STARBOLT", "POISON BITE", "HORN", "NIGHTMARE", "SKYDIVE", "DARK MATTER", "HEX", "INFERNO PUNCH", "HARMONIZE", "SHADOW AXE", "SOUL PUNCH", "OBLIVION", "DRAGON BEAM", "EXPLODE", "SNEAKY STRIKES"], passives: ["PHANTOM", "WARP SPEED", "TOXIC BODY", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "DARK HARVEST", "SLUDGE", "GHOSTLY", "SPELLSHIELD", "SHADOW GIFT", "GHOSTLY", "TOXIC BODY"], stats: { hp: 106, atk: 46, mag: 70, def: 47, res: 53, spd: 70 }, sprite: "assets/013_n.png" }, sparkly: { houses: ["Mystic"], moves: ["CLAWS", "PSIONIC", "KISS", "WAVE SPLASH", "DOUBLE BUBBLE", "WHIRL", "STARBOLT", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "DARK MATTER", "TIDAL WAVE", "HEX", "DARK SONG", "HARMONIZE", "BLIZZARD BEAM", "SOUL PUNCH", "MAELSTROM", "LUSTER BEAM", "DELUGE", "GRAND AURA"], passives: ["SLIMY SCALES", "WARP SPEED", "BLUBBER", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "CALM MIST", "SLUDGE", "DRENCH", "SPELLSHIELD", "SEASHORE", "HOT WATER", "SOUL BLASTER"], sprite: "assets/013_s.png" } },
 "014 Demidevil": { normal: { houses: ["Dragoon", "Nightwatch"], moves: ["CLAWS", "MURK", "BITE", "SHADE", "GHOST BREATH", "GHOST BREATH", "STARBOLT", "POISON BITE", "HORN", "NIGHTMARE", "SKYDIVE", "DARK MATTER", "HEX", "INFERNO PUNCH", "HARMONIZE", "SHADOW AXE", "SOUL PUNCH", "OBLIVION", "DRAGON BEAM", "EXPLODE", "SNEAKY STRIKES"], passives: ["PHANTOM", "WARP SPEED", "TOXIC BODY", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "DARK HARVEST", "SLUDGE", "GHOSTLY", "SPELLSHIELD", "SHADOW GIFT", "GHOSTLY", "TOXIC BODY"], stats: { hp: 129, atk: 60, mag: 94, def: 69, res: 69, spd: 89 }, sprite: "assets/014_n.png" }, sparkly: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "PSIONIC", "KISS", "WAVE SPLASH", "DOUBLE BUBBLE", "WHIRL", "STARBOLT", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "DARK MATTER", "TIDAL WAVE", "HEX", "DARK SONG", "HARMONIZE", "BLIZZARD BEAM", "SOUL PUNCH", "MAELSTROM", "LUSTER BEAM", "DELUGE", "GRAND AURA"], passives: ["SLIMY SCALES", "WARP SPEED", "BLUBBER", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "CALM MIST", "SLUDGE", "DRENCH", "SPELLSHIELD", "SEASHORE", "HOT WATER", "SOUL BLASTER"], sprite: "assets/014_s.png" } },
 "015 Demigorgon": { normal: { houses: ["Dragoon", "Nightwatch"], moves: ["CLAWS", "MURK", "BITE", "SHADE", "GHOST BREATH", "GHOST BREATH", "STARBOLT", "POISON BITE", "HORN", "NIGHTMARE", "SKYDIVE", "DARK MATTER", "HEX", "INFERNO PUNCH", "HARMONIZE", "SHADOW AXE", "SOUL PUNCH", "OBLIVION", "DRAGON BEAM", "EXPLODE", "SNEAKY STRIKES"], passives: ["PHANTOM", "WARP SPEED", "TOXIC BODY", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "DARK HARVEST", "SLUDGE", "GHOSTLY", "SPELLSHIELD", "SHADOW GIFT", "GHOSTLY", "TOXIC BODY"], stats: { hp: 178, atk: 81, mag: 122, def: 88, res: 82, spd: 105 }, sprite: "assets/015_n.png" }, sparkly: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "PSIONIC", "KISS", "WAVE SPLASH", "DOUBLE BUBBLE", "WHIRL", "STARBOLT", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "DARK MATTER", "TIDAL WAVE", "HEX", "DARK SONG", "HARMONIZE", "BLIZZARD BEAM", "SOUL PUNCH", "MAELSTROM", "LUSTER BEAM", "DELUGE", "GRAND AURA"], passives: ["SLIMY SCALES", "WARP SPEED", "BLUBBER", "ANIMATED", "SCOUNDREL", "MAX POISON", "FLIGHT", "CALM MIST", "SLUDGE", "DRENCH", "SPELLSHIELD", "SEASHORE", "HOT WATER", "SOUL BLASTER"], sprite: "assets/015_s.png" } },
 "016 Flauna": { normal: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "GRIND", "SLASH", "PUMMEL", "BOLT", "HAMMER", "BOLT", "BLOSSOM", "STARBOLT", "BOULDER BREAK", "SKEWER", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "STEEL BLADE", "LUSTER BEAM", "TERRA CRUSH", "LIGHT SONG"], passives: ["BRUISER", "HEAVY PLATE", "QUICK SHIELD", "ANIMATED", "DEF BREAKER", "OVERGUARD", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], stats: { hp: 106, atk: 56, mag: 63, def: 51, res: 55, spd: 62 }, sprite: "assets/016_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "BITE", "SLASH", "ZAP", "BOLT", "CHOMP", "BOLT", "BLOSSOM", "STARBOLT", "SKYDIVE", "DRACO BITE", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "CRUSHING JAWS", "LUSTER BEAM", "STARLIGHT", "LIGHT SONG"], passives: ["SUPERCHARGE", "BUSHIDO", "CLOUD SEED", "ANIMATED", "ELECTRIFY", "DRAGOON SOUL", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], sprite: "assets/016_s.png" } },
 "017 Crystelle": { normal: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "GRIND", "SLASH", "PUMMEL", "BOLT", "HAMMER", "BOLT", "BLOSSOM", "STARBOLT", "BOULDER BREAK", "SKEWER", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "STEEL BLADE", "LUSTER BEAM", "TERRA CRUSH", "LIGHT SONG"], passives: ["BRUISER", "HEAVY PLATE", "QUICK SHIELD", "ANIMATED", "DEF BREAKER", "OVERGUARD", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], stats: { hp: 120, atk: 80, mag: 88, def: 67, res: 73, spd: 78 }, sprite: "assets/017_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "BITE", "SLASH", "ZAP", "BOLT", "CHOMP", "BOLT", "BLOSSOM", "STARBOLT", "SKYDIVE", "DRACO BITE", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "CRUSHING JAWS", "LUSTER BEAM", "STARLIGHT", "LIGHT SONG"], passives: ["SUPERCHARGE", "BUSHIDO", "CLOUD SEED", "ANIMATED", "ELECTRIFY", "DRAGOON SOUL", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], sprite: "assets/017_s.png" } },
 "018 Auricorn": { normal: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "GRIND", "SLASH", "PUMMEL", "BOLT", "HAMMER", "BOLT", "BLOSSOM", "STARBOLT", "BOULDER BREAK", "SKEWER", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "STEEL BLADE", "LUSTER BEAM", "TERRA CRUSH", "LIGHT SONG"], passives: ["BRUISER", "HEAVY PLATE", "QUICK SHIELD", "ANIMATED", "DEF BREAKER", "OVERGUARD", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], stats: { hp: 164, atk: 104, mag: 108, def: 86, res: 95, spd: 101 }, sprite: "assets/018_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "BITE", "SLASH", "ZAP", "BOLT", "CHOMP", "BOLT", "BLOSSOM", "STARBOLT", "SKYDIVE", "DRACO BITE", "SHADOW AXE", "TIME TRAVEL", "CLOBBER", "ZAP TACKLE", "HORN", "WILDGROWTH", "CRUSHING JAWS", "LUSTER BEAM", "STARLIGHT", "LIGHT SONG"], passives: ["SUPERCHARGE", "BUSHIDO", "CLOUD SEED", "ANIMATED", "ELECTRIFY", "DRAGOON SOUL", "STALWART", "SOUL BLASTER", "TACTICIAN", "GALEFORCE", "WILD HEART", "FOREST GUARD", "RAINBOW AURA", "BASIC STRIKER"], sprite: "assets/018_s.png" } },
 "019 Piglit": { normal: { houses: ["Brawler", "Fireborn"], moves: ["NIBBLE", "PUMMEL", "SCORCH", "FIREBALL", "QUAKE", "BIG BRAWL", "TANTRUM", "BLAZE BLAST", "JUMP KICK", "FIERY HORNS", "BARRAGE", "BOULDER BREAK", "ZAP TACKLE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "SNEAKY STRIKES", "VOLCANO", "TITAN BASH", "RECKLESS PUNCH", "ERUPTION"], passives: ["SHORT REST", "BRUISER", "HOT HEAD", "PROTECTOR", "SMOLDER", "HEAVY PUNCHER", "DEF BREAKER", "SLUGGER", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], stats: { hp: 101, atk: 54, mag: 37, def: 64, res: 55, spd: 38 }, sprite: "assets/019_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "MURK", "GRIND", "SHADE", "QUADRA LANCE", "HAMMER", "RAZOR", "POISON BITE", "JUMP KICK", "BARRAGE", "NIGHTMARE", "SKEWER", "ZAP TACKLE", "SHADOW AXE", "WOODLAND STEP", "BULWARK", "STEEL BLADE", "DARK CHOMP", "TITAN BASH", "OBLIVION", "CACTUS BASH"], passives: ["SHORT REST", "GUARD", "PROTECTOR", "RANDOM POISON", "CHAOS", "METALSMITH", "TANK", "STEEL SKIN", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], sprite: "assets/019_s.png" } },
 "020 Poghog": { normal: { houses: ["Brawler", "Fireborn"], moves: ["NIBBLE", "PUMMEL", "SCORCH", "FIREBALL", "QUAKE", "BIG BRAWL", "TANTRUM", "BLAZE BLAST", "JUMP KICK", "FIERY HORNS", "BARRAGE", "BOULDER BREAK", "ZAP TACKLE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "SNEAKY STRIKES", "VOLCANO", "TITAN BASH", "RECKLESS PUNCH", "ERUPTION"], passives: ["SHORT REST", "BRUISER", "HOT HEAD", "PROTECTOR", "SMOLDER", "HEAVY PUNCHER", "DEF BREAKER", "SLUGGER", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], stats: { hp: 139, atk: 68, mag: 52, def: 80, res: 77, spd: 43 }, sprite: "assets/020_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "MURK", "GRIND", "SHADE", "QUADRA LANCE", "HAMMER", "RAZOR", "POISON BITE", "JUMP KICK", "BARRAGE", "NIGHTMARE", "SKEWER", "ZAP TACKLE", "SHADOW AXE", "WOODLAND STEP", "BULWARK", "STEEL BLADE", "DARK CHOMP", "TITAN BASH", "OBLIVION", "CACTUS BASH"], passives: ["SHORT REST", "GUARD", "PROTECTOR", "RANDOM POISON", "CHAOS", "METALSMITH", "TANK", "STEEL SKIN", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], sprite: "assets/020_s.png" } },
 "021 Gigaboar": { normal: { houses: ["Brawler", "Fireborn"], moves: ["NIBBLE", "PUMMEL", "SCORCH", "FIREBALL", "QUAKE", "BIG BRAWL", "TANTRUM", "BLAZE BLAST", "JUMP KICK", "FIERY HORNS", "BARRAGE", "BOULDER BREAK", "ZAP TACKLE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "SNEAKY STRIKES", "VOLCANO", "TITAN BASH", "RECKLESS PUNCH", "ERUPTION"], passives: ["SHORT REST", "BRUISER", "HOT HEAD", "PROTECTOR", "SMOLDER", "HEAVY PUNCHER", "DEF BREAKER", "SLUGGER", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], stats: { hp: 168, atk: 90, mag: 67, def: 106, res: 104, spd: 57 }, sprite: "assets/021_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "MURK", "GRIND", "SHADE", "QUADRA LANCE", "HAMMER", "RAZOR", "POISON BITE", "JUMP KICK", "BARRAGE", "NIGHTMARE", "SKEWER", "ZAP TACKLE", "SHADOW AXE", "WOODLAND STEP", "BULWARK", "STEEL BLADE", "DARK CHOMP", "TITAN BASH", "OBLIVION", "CACTUS BASH"], passives: ["SHORT REST", "GUARD", "PROTECTOR", "RANDOM POISON", "CHAOS", "METALSMITH", "TANK", "STEEL SKIN", "QUICK SHIELD", "BUSHIDO", "TACTICIAN", "VICIOUS", "WARP SPEED", "BIG HEART"], sprite: "assets/021_s.png" } },
 "022 Murkjaw": { normal: { houses: ["Atlantian"], moves: ["NIBBLE", "MURK", "SHADOW", "TORRENT", "BITE", "CHOMP", "POISON BITE", "WHIRL", "FORTIFY", "HEX", "NIGHTMARE", "AQUA LANCE", "DELUGE", "DELUGE", "ZAP TACKLE", "BOULDER BREAK", "DARK CHOMP", "DARK CHOMP", "CRUSHING JAWS", "BLIZZARD LANCE", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "DRENCH", "SLIMY SCALES", "PHANTOM", "CHAOS", "LAST STAND", "SCOUNDREL", "DARK HARVEST", "DEF BREAKER", "PHANTOM", "RANDOM POISON", "SHADOW GIFT", "DRENCH"], stats: { hp: 85, atk: 64, mag: 47, def: 47, res: 45, spd: 54 }, sprite: "assets/022_n.png" }, sparkly: { houses: ["Dragoon"], moves: ["NIBBLE", "UPPERCUT", "PUMMEL", "FLARE", "BITE", "CHOMP", "QUAKE", "BREATH", "FORTIFY", "HEX", "ROCK SPELL", "SKYDIVE", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "BOULDER BREAK", "RECKLESS PUNCH", "TERRA CRUSH", "CRUSHING JAWS", "DRAGON BEAM", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "KAIJU STANCE", "DRAGOON SOUL", "BRUISER", "SLUGGER", "LAST STAND", "SCOUNDREL", "ROCK ARMOR", "DEF BREAKER", "LIMIT BREAK", "BERSERKER", "BUSHIDO", "SHARP TEETH"], sprite: "assets/022_s.png" } },
 "023 Doomfin": { normal: { houses: ["Atlantian", "Nightwatch"], moves: ["NIBBLE", "MURK", "SHADOW", "TORRENT", "BITE", "CHOMP", "POISON BITE", "WHIRL", "FORTIFY", "HEX", "NIGHTMARE", "AQUA LANCE", "DELUGE", "DELUGE", "ZAP TACKLE", "BOULDER BREAK", "DARK CHOMP", "DARK CHOMP", "CRUSHING JAWS", "BLIZZARD LANCE", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "DRENCH", "SLIMY SCALES", "PHANTOM", "CHAOS", "LAST STAND", "SCOUNDREL", "DARK HARVEST", "DEF BREAKER", "PHANTOM", "RANDOM POISON", "SHADOW GIFT", "DRENCH"], stats: { hp: 118, atk: 79, mag: 63, def: 64, res: 62, spd: 67 }, sprite: "assets/023_n.png" }, sparkly: { houses: ["Brawler", "Dragoon"], moves: ["NIBBLE", "UPPERCUT", "PUMMEL", "FLARE", "BITE", "CHOMP", "QUAKE", "BREATH", "FORTIFY", "HEX", "ROCK SPELL", "SKYDIVE", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "BOULDER BREAK", "RECKLESS PUNCH", "TERRA CRUSH", "CRUSHING JAWS", "DRAGON BEAM", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "KAIJU STANCE", "DRAGOON SOUL", "BRUISER", "SLUGGER", "LAST STAND", "SCOUNDREL", "ROCK ARMOR", "DEF BREAKER", "LIMIT BREAK", "BERSERKER", "BUSHIDO", "SHARP TEETH"], sprite: "assets/023_s.png" } },
 "024 Terrorjaw": { normal: { houses: ["Atlantian", "Nightwatch"], moves: ["NIBBLE", "MURK", "SHADOW", "TORRENT", "BITE", "CHOMP", "POISON BITE", "WHIRL", "FORTIFY", "HEX", "NIGHTMARE", "AQUA LANCE", "DELUGE", "DELUGE", "ZAP TACKLE", "BOULDER BREAK", "DARK CHOMP", "DARK CHOMP", "CRUSHING JAWS", "BLIZZARD LANCE", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "DRENCH", "SLIMY SCALES", "PHANTOM", "CHAOS", "LAST STAND", "SCOUNDREL", "DARK HARVEST", "DEF BREAKER", "PHANTOM", "RANDOM POISON", "SHADOW GIFT", "DRENCH"], stats: { hp: 146, atk: 105, mag: 83, def: 76, res: 80, spd: 94 }, sprite: "assets/024_n.png" }, sparkly: { houses: ["Brawler", "Dragoon"], moves: ["NIBBLE", "UPPERCUT", "PUMMEL", "FLARE", "BITE", "CHOMP", "QUAKE", "BREATH", "FORTIFY", "HEX", "ROCK SPELL", "SKYDIVE", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "BOULDER BREAK", "RECKLESS PUNCH", "TERRA CRUSH", "CRUSHING JAWS", "DRAGON BEAM", "TITAN BASH"], passives: ["CRITICAL EYE", "WARP SPEED", "KAIJU STANCE", "DRAGOON SOUL", "BRUISER", "SLUGGER", "LAST STAND", "SCOUNDREL", "ROCK ARMOR", "DEF BREAKER", "LIMIT BREAK", "BERSERKER", "BUSHIDO", "SHARP TEETH"], sprite: "assets/024_s.png" } },
 "025 Glub": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "BRAMBLE", "SPORES", "BLOSSOM", "VINE SLASH", "AQUALUNG", "SHOCK PUNCH", "INFERNO PUNCH", "WOODLAND STEP", "ZAP TACKLE", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "LEAF STORM", "CLOBBER", "HEALING WIND", "CACTUS BASH", "LIGHT CANNON", "TERRA CRUSH"], passives: ["CHUBBY", "FLASHBANG", "LONG REST", "SUPERCHARGE", "BLUBBER", "MAX POISON", "TOXIC BODY", "ELECTRIFY", "MANA GIFT", "RAINBOW AURA", "OVERGUARD", "SAPROLING", "CLOUD SEED", "TOXIC BODY"], stats: { hp: 96, atk: 40, mag: 53, def: 52, res: 59, spd: 48 }, sprite: "assets/025_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["PUNCH", "UPPERCUT", "HEAL DANCE", "PUMMEL", "ENERGY WIPE", "MAGIC BLAST", "FAERIE FIRE", "AQUALUNG", "QUAKE", "INFERNO PUNCH", "HARMONIZE", "BOULDER BREAK", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "ARCANA", "CLOBBER", "LIGHT SONG", "LUSTER BEAM", "RECKLESS PUNCH", "TERRA CRUSH"], passives: ["CHUBBY", "HEAVY PUNCHER", "LONG REST", "BRUISER", "BLUBBER", "SOUL BLASTER", "TOXIC BODY", "LIMIT BREAK", "MANA GIFT", "DEF BREAKER", "OVERGUARD", "ROCK ARMOR", "SPELLSHIELD", "TOXIC BODY"], sprite: "assets/025_s.png" } },
 "026 Tadglub": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "BRAMBLE", "SPORES", "BLOSSOM", "VINE SLASH", "AQUALUNG", "SHOCK PUNCH", "INFERNO PUNCH", "WOODLAND STEP", "ZAP TACKLE", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "LEAF STORM", "CLOBBER", "HEALING WIND", "CACTUS BASH", "LIGHT CANNON", "TERRA CRUSH"], passives: ["CHUBBY", "FLASHBANG", "LONG REST", "SUPERCHARGE", "BLUBBER", "MAX POISON", "TOXIC BODY", "ELECTRIFY", "MANA GIFT", "RAINBOW AURA", "OVERGUARD", "SAPROLING", "CLOUD SEED", "TOXIC BODY"], stats: { hp: 126, atk: 52, mag: 74, def: 71, res: 72, spd: 60 }, sprite: "assets/026_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["PUNCH", "UPPERCUT", "HEAL DANCE", "PUMMEL", "ENERGY WIPE", "MAGIC BLAST", "FAERIE FIRE", "AQUALUNG", "QUAKE", "INFERNO PUNCH", "HARMONIZE", "BOULDER BREAK", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "ARCANA", "CLOBBER", "LIGHT SONG", "LUSTER BEAM", "RECKLESS PUNCH", "TERRA CRUSH"], passives: ["CHUBBY", "HEAVY PUNCHER", "LONG REST", "BRUISER", "BLUBBER", "SOUL BLASTER", "TOXIC BODY", "LIMIT BREAK", "MANA GIFT", "DEF BREAKER", "OVERGUARD", "ROCK ARMOR", "SPELLSHIELD", "TOXIC BODY"], sprite: "assets/026_s.png" } },
 "027 Froglob": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["PUNCH", "BOLT", "DANCE", "BRAMBLE", "SPORES", "BLOSSOM", "VINE SLASH", "AQUALUNG", "SHOCK PUNCH", "INFERNO PUNCH", "WOODLAND STEP", "ZAP TACKLE", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "LEAF STORM", "CLOBBER", "HEALING WIND", "CACTUS BASH", "LIGHT CANNON", "TERRA CRUSH"], passives: ["CHUBBY", "FLASHBANG", "LONG REST", "SUPERCHARGE", "BLUBBER", "MAX POISON", "TOXIC BODY", "ELECTRIFY", "MANA GIFT", "RAINBOW AURA", "OVERGUARD", "SAPROLING", "CLOUD SEED", "TOXIC BODY"], stats: { hp: 163, atk: 71, mag: 86, def: 88, res: 95, spd: 78 }, sprite: "assets/027_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["PUNCH", "UPPERCUT", "HEAL DANCE", "PUMMEL", "ENERGY WIPE", "MAGIC BLAST", "FAERIE FIRE", "AQUALUNG", "QUAKE", "INFERNO PUNCH", "HARMONIZE", "BOULDER BREAK", "TIME TRAVEL", "BULWARK", "JUGGERNAUT", "ARCANA", "CLOBBER", "LIGHT SONG", "LUSTER BEAM", "RECKLESS PUNCH", "TERRA CRUSH"], passives: ["CHUBBY", "HEAVY PUNCHER", "LONG REST", "BRUISER", "BLUBBER", "SOUL BLASTER", "TOXIC BODY", "LIMIT BREAK", "MANA GIFT", "DEF BREAKER", "OVERGUARD", "ROCK ARMOR", "SPELLSHIELD", "TOXIC BODY"], sprite: "assets/027_s.png" } },
 "028 Moomu": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["BONK", "ZAP", "GRIND", "BOLT", "BITE", "QUAKE", "HAMMER", "SHIELD BASH", "HEAT SHIELD", "JUGGERNAUT", "THUNDERCLAP", "HORN", "FIERY HORNS", "BULWARK", "SKEWER", "ZAP TACKLE", "RADIANCE", "TITAN BASH", "LIGHT CANNON", "RECKLESS PUNCH", "GRAND AURA"], passives: ["GUARD", "HEAVY PLATE", "STEEL SKIN", "BARRIER", "BRUISER", "RAINBOW AURA", "CURSED", "SOUL BLASTER", "DEF BREAKER", "OVERGUARD", "FLASHBANG", "METALSMITH", "SPELLSHIELD", "COUNTER STANCE"], stats: { hp: 97, atk: 50, mag: 37, def: 64, res: 68, spd: 33 }, sprite: "assets/028_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "UPPERCUT", "PUMMEL", "BITE", "QUAKE", "TANTRUM", "BLAZE BLAST", "HEAT SHIELD", "JUGGERNAUT", "BIG BRAWL", "HORN", "FIERY HORNS", "ENFLAME", "BOULDER BREAK", "INFERNO PUNCH", "ERUPTION", "TERRA CRUSH", "VOLCANO", "RECKLESS PUNCH", "GRAND AURA"], passives: ["ROCK ARMOR", "SLUGGER", "LIMIT BREAK", "SUNFLARE", "BRUISER", "SMOLDER", "CURSED", "SOUL BLASTER", "DEF BREAKER", "BERSERKER", "HEAVY PUNCHER", "MAX BURN", "SPELLSHIELD", "COUNTER STANCE"], sprite: "assets/028_s.png" } },
 "029 Bullwark": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["BONK", "ZAP", "GRIND", "BOLT", "BITE", "QUAKE", "HAMMER", "SHIELD BASH", "HEAT SHIELD", "JUGGERNAUT", "THUNDERCLAP", "HORN", "FIERY HORNS", "BULWARK", "SKEWER", "ZAP TACKLE", "RADIANCE", "TITAN BASH", "LIGHT CANNON", "RECKLESS PUNCH", "GRAND AURA"], passives: ["GUARD", "HEAVY PLATE", "STEEL SKIN", "BARRIER", "BRUISER", "RAINBOW AURA", "CURSED", "SOUL BLASTER", "DEF BREAKER", "OVERGUARD", "FLASHBANG", "METALSMITH", "SPELLSHIELD", "COUNTER STANCE"], stats: { hp: 129, atk: 61, mag: 43, def: 82, res: 86, spd: 48 }, sprite: "assets/029_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "UPPERCUT", "PUMMEL", "BITE", "QUAKE", "TANTRUM", "BLAZE BLAST", "HEAT SHIELD", "JUGGERNAUT", "BIG BRAWL", "HORN", "FIERY HORNS", "ENFLAME", "BOULDER BREAK", "INFERNO PUNCH", "ERUPTION", "TERRA CRUSH", "VOLCANO", "RECKLESS PUNCH", "GRAND AURA"], passives: ["ROCK ARMOR", "SLUGGER", "LIMIT BREAK", "SUNFLARE", "BRUISER", "SMOLDER", "CURSED", "SOUL BLASTER", "DEF BREAKER", "BERSERKER", "HEAVY PUNCHER", "MAX BURN", "SPELLSHIELD", "COUNTER STANCE"], sprite: "assets/029_s.png" } },
 "030 Aegitaur": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["BONK", "ZAP", "GRIND", "BOLT", "BITE", "QUAKE", "HAMMER", "SHIELD BASH", "HEAT SHIELD", "JUGGERNAUT", "THUNDERCLAP", "HORN", "FIERY HORNS", "BULWARK", "SKEWER", "ZAP TACKLE", "RADIANCE", "TITAN BASH", "LIGHT CANNON", "RECKLESS PUNCH", "GRAND AURA"], passives: ["GUARD", "HEAVY PLATE", "STEEL SKIN", "BARRIER", "BRUISER", "RAINBOW AURA", "CURSED", "SOUL BLASTER", "DEF BREAKER", "OVERGUARD", "FLASHBANG", "METALSMITH", "SPELLSHIELD", "COUNTER STANCE"], stats: { hp: 171, atk: 86, mag: 60, def: 105, res: 113, spd: 56 }, sprite: "assets/030_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "UPPERCUT", "PUMMEL", "BITE", "QUAKE", "TANTRUM", "BLAZE BLAST", "HEAT SHIELD", "JUGGERNAUT", "BIG BRAWL", "HORN", "FIERY HORNS", "ENFLAME", "BOULDER BREAK", "INFERNO PUNCH", "ERUPTION", "TERRA CRUSH", "VOLCANO", "RECKLESS PUNCH", "GRAND AURA"], passives: ["ROCK ARMOR", "SLUGGER", "LIMIT BREAK", "SUNFLARE", "BRUISER", "SMOLDER", "CURSED", "SOUL BLASTER", "DEF BREAKER", "BERSERKER", "HEAVY PUNCHER", "MAX BURN", "SPELLSHIELD", "COUNTER STANCE"], sprite: "assets/030_s.png" } },
 "031 Ecto": { normal: { houses: ["Nightwatch"], moves: ["SHADE", "SHADOW", "GHOST BREATH", "BOLT", "WISPS", "POISON BITE", "DAYDREAM", "DAZZLE", "BREATH", "SHADOW AXE", "NIGHTMARE", "ZAP TACKLE", "HARMONIZE", "HEX", "THUNDERCLAP", "SKYDIVE", "DARK CHOMP", "OBLIVION", "LIGHT SONG", "STEEL BLADE", "DARK SONG"], passives: ["PHANTOM", "CURSED", "MAX POISON", "SLUDGE", "SHADOW GIFT", "CLERIC", "RANDOM POISON", "MANA GIFT", "GHOSTLY", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "CLOUD SEED"], stats: { hp: 85, atk: 44, mag: 60, def: 49, res: 51, spd: 60 }, sprite: "assets/031_n.png" }, sparkly: { houses: ["Dragoon"], moves: ["PETAL", "FLARE", "SPORES", "METEOR", "WISPS", "SCATHE", "BLOSSOM", "STARBOLT", "BREATH", "WILD WIND", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "HEX", "WYRMFLARE", "DRAGON BEAM", "HEALING WIND", "LEAF BEAM", "LIGHT SONG", "WILDGROWTH", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "SLUDGE", "MAX POISON", "DRAGOON SOUL", "CLERIC", "MORE SPORE", "MANA GIFT", "REGEN SCALES", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "BUSHIDO"], sprite: "assets/031_s.png" } },
 "032 Toxlic": { normal: { houses: ["Nightwatch", "Whimsical"], moves: ["SHADE", "SHADOW", "GHOST BREATH", "BOLT", "WISPS", "POISON BITE", "DAYDREAM", "DAZZLE", "BREATH", "SHADOW AXE", "NIGHTMARE", "ZAP TACKLE", "HARMONIZE", "HEX", "THUNDERCLAP", "SKYDIVE", "DARK CHOMP", "OBLIVION", "LIGHT SONG", "STEEL BLADE", "DARK SONG"], passives: ["PHANTOM", "CURSED", "MAX POISON", "SLUDGE", "SHADOW GIFT", "CLERIC", "RANDOM POISON", "MANA GIFT", "GHOSTLY", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "CLOUD SEED"], stats: { hp: 112, atk: 58, mag: 77, def: 60, res: 66, spd: 79 }, sprite: "assets/032_n.png" }, sparkly: { houses: ["Dragoon", "Overgrowth"], moves: ["PETAL", "FLARE", "SPORES", "METEOR", "WISPS", "SCATHE", "BLOSSOM", "STARBOLT", "BREATH", "WILD WIND", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "HEX", "WYRMFLARE", "DRAGON BEAM", "HEALING WIND", "LEAF BEAM", "LIGHT SONG", "WILDGROWTH", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "SLUDGE", "MAX POISON", "DRAGOON SOUL", "CLERIC", "MORE SPORE", "MANA GIFT", "REGEN SCALES", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "BUSHIDO"], sprite: "assets/032_s.png" } },
 "033 Noxecution": { normal: { houses: ["Nightwatch", "Whimsical"], moves: ["SHADE", "SHADOW", "GHOST BREATH", "BOLT", "WISPS", "POISON BITE", "DAYDREAM", "DAZZLE", "BREATH", "SHADOW AXE", "NIGHTMARE", "ZAP TACKLE", "HARMONIZE", "HEX", "THUNDERCLAP", "SKYDIVE", "DARK CHOMP", "OBLIVION", "LIGHT SONG", "STEEL BLADE", "DARK SONG"], passives: ["PHANTOM", "CURSED", "MAX POISON", "SLUDGE", "SHADOW GIFT", "CLERIC", "RANDOM POISON", "MANA GIFT", "GHOSTLY", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "CLOUD SEED"], stats: { hp: 130, atk: 71, mag: 105, def: 80, res: 85, spd: 108 }, sprite: "assets/033_n.png" }, sparkly: { houses: ["Dragoon", "Overgrowth"], moves: ["PETAL", "FLARE", "SPORES", "METEOR", "WISPS", "SCATHE", "BLOSSOM", "STARBOLT", "BREATH", "WILD WIND", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "HEX", "WYRMFLARE", "DRAGON BEAM", "HEALING WIND", "LEAF BEAM", "LIGHT SONG", "WILDGROWTH", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "SLUDGE", "MAX POISON", "DRAGOON SOUL", "CLERIC", "MORE SPORE", "MANA GIFT", "REGEN SCALES", "GALEFORCE", "VICIOUS", "WARP SPEED", "CRITICAL EYE", "BUSHIDO"], sprite: "assets/033_s.png" } },
 "034 Nibblesaur": { normal: { houses: ["Brawler", "Dragoon"], moves: ["NIBBLE", "UPPERCUT", "BITE", "FLARE", "PSIONIC", "QUAKE", "POISON BITE", "TANTRUM", "SHOCK PUNCH", "BOULDER BREAK", "WYVERN ASCENT", "ZAP TACKLE", "WOODLAND STEP", "DRACO BITE", "JUGGERNAUT", "BULWARK", "TITAN BASH", "CRUSHING JAWS", "TERRA CRUSH", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "BERSERKER", "BIG HEART", "SHARP TEETH", "SUNFLARE", "LONG REST", "BRUISER", "QUICK SHIELD", "DEF BREAKER", "HOT HEAD", "ROCK ARMOR", "SLUGGER", "FERAL", "DRAGOON SOUL"], stats: { hp: 88, atk: 73, mag: 41, def: 51, res: 59, spd: 42 }, sprite: "assets/034_n.png" }, sparkly: { houses: ["Fireborn", "Mystic"], moves: ["NIBBLE", "BONK", "SCORCH", "PUNCH", "STAB", "BLAZE BLAST", "POISON BITE", "TAIL SLAM", "SHOCK PUNCH", "INFERNO PUNCH", "ENFLAME", "ZAP TACKLE", "WOODLAND STEP", "ERUPTION", "FIERY HORNS", "BULWARK", "TITAN BASH", "VOLCANO", "CLOBBER", "GRAND AURA", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "BIG HEART", "SOUL BLASTER", "SUNFLARE", "LONG REST", "WONDER CHIRP", "QUICK SHIELD", "SMOLDER", "HOT HEAD", "RES BREAKER", "ELASTIC", "FERAL", "SHORT REST"], sprite: "assets/034_s.png" } },
 "035 Rubblesaur": { normal: { houses: ["Brawler", "Dragoon"], moves: ["NIBBLE", "UPPERCUT", "BITE", "FLARE", "PSIONIC", "QUAKE", "POISON BITE", "TANTRUM", "SHOCK PUNCH", "BOULDER BREAK", "WYVERN ASCENT", "ZAP TACKLE", "WOODLAND STEP", "DRACO BITE", "JUGGERNAUT", "BULWARK", "TITAN BASH", "CRUSHING JAWS", "TERRA CRUSH", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "BERSERKER", "BIG HEART", "SHARP TEETH", "SUNFLARE", "LONG REST", "BRUISER", "QUICK SHIELD", "DEF BREAKER", "HOT HEAD", "ROCK ARMOR", "SLUGGER", "FERAL", "DRAGOON SOUL"], stats: { hp: 115, atk: 98, mag: 49, def: 73, res: 73, spd: 52 }, sprite: "assets/035_n.png" }, sparkly: { houses: ["Fireborn", "Mystic"], moves: ["NIBBLE", "BONK", "SCORCH", "PUNCH", "STAB", "BLAZE BLAST", "POISON BITE", "TAIL SLAM", "SHOCK PUNCH", "INFERNO PUNCH", "ENFLAME", "ZAP TACKLE", "WOODLAND STEP", "ERUPTION", "FIERY HORNS", "BULWARK", "TITAN BASH", "VOLCANO", "CLOBBER", "GRAND AURA", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "BIG HEART", "SOUL BLASTER", "SUNFLARE", "LONG REST", "WONDER CHIRP", "QUICK SHIELD", "SMOLDER", "HOT HEAD", "RES BREAKER", "ELASTIC", "FERAL", "SHORT REST"], sprite: "assets/035_s.png" } },
 "036 Tyrannox": { normal: { houses: ["Brawler", "Dragoon"], moves: ["NIBBLE", "UPPERCUT", "BITE", "FLARE", "PSIONIC", "QUAKE", "POISON BITE", "TANTRUM", "SHOCK PUNCH", "BOULDER BREAK", "WYVERN ASCENT", "ZAP TACKLE", "WOODLAND STEP", "DRACO BITE", "JUGGERNAUT", "BULWARK", "TITAN BASH", "CRUSHING JAWS", "TERRA CRUSH", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "BERSERKER", "BIG HEART", "SHARP TEETH", "SUNFLARE", "LONG REST", "BRUISER", "QUICK SHIELD", "DEF BREAKER", "HOT HEAD", "ROCK ARMOR", "SLUGGER", "FERAL", "DRAGOON SOUL"], stats: { hp: 159, atk: 119, mag: 63, def: 87, res: 92, spd: 71 }, sprite: "assets/036_n.png" }, sparkly: { houses: ["Fireborn", "Mystic"], moves: ["NIBBLE", "BONK", "SCORCH", "PUNCH", "STAB", "BLAZE BLAST", "POISON BITE", "TAIL SLAM", "SHOCK PUNCH", "INFERNO PUNCH", "ENFLAME", "ZAP TACKLE", "WOODLAND STEP", "ERUPTION", "FIERY HORNS", "BULWARK", "TITAN BASH", "VOLCANO", "CLOBBER", "GRAND AURA", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "BIG HEART", "SOUL BLASTER", "SUNFLARE", "LONG REST", "WONDER CHIRP", "QUICK SHIELD", "SMOLDER", "HOT HEAD", "RES BREAKER", "ELASTIC", "FERAL", "SHORT REST"], sprite: "assets/036_s.png" } },
 "037 Gnoblin": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "UPPERCUT", "PUMMEL", "POISON PUNCH", "MURK", "JUMP KICK", "THWACK", "BIG BRAWL", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "BOULDER BREAK", "FROST PUNCH", "ZAP TACKLE", "SNEAKY STRIKES", "RECKLESS PUNCH", "CLOBBER", "TITAN BASH", "CACTUS BASH"], passives: ["SCOUNDREL", "BRUISER", "BIG HEART", "TACTICIAN", "HEAVY PUNCHER", "SLUGGER", "SPELLSHIELD", "REGROWTH", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], stats: { hp: 98, atk: 63, mag: 42, def: 47, res: 49, spd: 55 }, sprite: "assets/037_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["STAB", "BONK", "BITE", "PUNCH", "MURK", "JUMP KICK", "CHOMP", "TAIL SLAM", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WYVERN ASCENT", "HARMONIZE", "BLACK STORM", "FROST PUNCH", "ZAP TACKLE", "CRUSHING JAWS", "SPIKY TAIL", "CLOBBER", "TITAN BASH", "SKYDIVE"], passives: ["SCOUNDREL", "WONDER CHIRP", "BIG HEART", "TACTICIAN", "SOUL BLASTER", "RES BREAKER", "SPELLSHIELD", "BUSHIDO", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], sprite: "assets/037_s.png" } },
 "038 Snagglin": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "UPPERCUT", "PUMMEL", "POISON PUNCH", "MURK", "JUMP KICK", "THWACK", "BIG BRAWL", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "BOULDER BREAK", "FROST PUNCH", "ZAP TACKLE", "SNEAKY STRIKES", "RECKLESS PUNCH", "CLOBBER", "TITAN BASH", "CACTUS BASH"], passives: ["SCOUNDREL", "BRUISER", "BIG HEART", "TACTICIAN", "HEAVY PUNCHER", "SLUGGER", "SPELLSHIELD", "REGROWTH", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], stats: { hp: 117, atk: 89, mag: 54, def: 61, res: 67, spd: 71 }, sprite: "assets/038_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["STAB", "BONK", "BITE", "PUNCH", "MURK", "JUMP KICK", "CHOMP", "TAIL SLAM", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WYVERN ASCENT", "HARMONIZE", "BLACK STORM", "FROST PUNCH", "ZAP TACKLE", "CRUSHING JAWS", "SPIKY TAIL", "CLOBBER", "TITAN BASH", "SKYDIVE"], passives: ["SCOUNDREL", "WONDER CHIRP", "BIG HEART", "TACTICIAN", "SOUL BLASTER", "RES BREAKER", "SPELLSHIELD", "BUSHIDO", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], sprite: "assets/038_s.png" } },
 "039 Garuogre": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "UPPERCUT", "PUMMEL", "POISON PUNCH", "MURK", "JUMP KICK", "THWACK", "BIG BRAWL", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WOODLAND STEP", "JUGGERNAUT", "BOULDER BREAK", "FROST PUNCH", "ZAP TACKLE", "SNEAKY STRIKES", "RECKLESS PUNCH", "CLOBBER", "TITAN BASH", "CACTUS BASH"], passives: ["SCOUNDREL", "BRUISER", "BIG HEART", "TACTICIAN", "HEAVY PUNCHER", "SLUGGER", "SPELLSHIELD", "REGROWTH", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], stats: { hp: 152, atk: 111, mag: 67, def: 84, res: 81, spd: 94 }, sprite: "assets/039_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["STAB", "BONK", "BITE", "PUNCH", "MURK", "JUMP KICK", "CHOMP", "TAIL SLAM", "CRUSH", "BARRAGE", "INFERNO PUNCH", "WYVERN ASCENT", "HARMONIZE", "BLACK STORM", "FROST PUNCH", "ZAP TACKLE", "CRUSHING JAWS", "SPIKY TAIL", "CLOBBER", "TITAN BASH", "SKYDIVE"], passives: ["SCOUNDREL", "WONDER CHIRP", "BIG HEART", "TACTICIAN", "SOUL BLASTER", "RES BREAKER", "SPELLSHIELD", "BUSHIDO", "CHUBBY", "BASIC STRIKER", "WILD HEART", "HOT HEAD", "OVERGUARD", "HEALING GROVE"], sprite: "assets/039_s.png" } },
 "040 Dragini": { normal: { houses: ["Mystic"], moves: ["NIBBLE", "KISS", "PSIONIC", "FLARE", "ENERGY WIPE", "FAERIE FIRE", "CRUSH", "SCATHE", "MAGIC BLAST", "AETHER HEAL", "HARMONIZE", "WYRMFLARE", "DRACO BITE", "ARCANA", "HEX", "FIRE TOWER", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "DRAGON BEAM", "GRAND AURA"], passives: ["GALEFORCE", "MANA GIFT", "CLERIC", "ANIMATED", "RES BREAKER", "SUNFLARE", "CALM MIST", "WARP SPEED", "SMOLDER", "SPELLSHIELD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], stats: { hp: 91, atk: 34, mag: 64, def: 51, res: 49, spd: 61 }, sprite: "assets/040_n.png" }, sparkly: { houses: ["Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "DOUBLE BUBBLE", "FIREBALL", "FIRE BREATH", "HEATWAVE", "WHIRL", "WILDFIRE", "METEOR", "WISPS", "GLACIAL ORBS", "FIRE FLOWER", "ENFLAME", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "FIRE BEAM", "DRAGON BEAM"], passives: ["GALEFORCE", "SLIMY SCALES", "ANIMATED", "BLUBBER", "SEASHORE", "SUNFLARE", "SMOLDER", "WARP SPEED", "CALM MIST", "HOT HEAD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], sprite: "assets/040_s.png" } },
 "041 Luvdra": { normal: { houses: ["Dragoon", "Mystic"], moves: ["NIBBLE", "KISS", "PSIONIC", "FLARE", "ENERGY WIPE", "FAERIE FIRE", "CRUSH", "SCATHE", "MAGIC BLAST", "AETHER HEAL", "HARMONIZE", "WYRMFLARE", "DRACO BITE", "ARCANA", "HEX", "FIRE TOWER", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "DRAGON BEAM", "GRAND AURA"], passives: ["GALEFORCE", "MANA GIFT", "CLERIC", "ANIMATED", "RES BREAKER", "SUNFLARE", "CALM MIST", "WARP SPEED", "SMOLDER", "SPELLSHIELD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], stats: { hp: 115, atk: 41, mag: 89, def: 63, res: 72, spd: 75 }, sprite: "assets/041_n.png" }, sparkly: { houses: ["Atlantian", "Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "DOUBLE BUBBLE", "FIREBALL", "FIRE BREATH", "HEATWAVE", "WHIRL", "WILDFIRE", "METEOR", "WISPS", "GLACIAL ORBS", "FIRE FLOWER", "ENFLAME", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "FIRE BEAM", "DRAGON BEAM"], passives: ["GALEFORCE", "SLIMY SCALES", "ANIMATED", "BLUBBER", "SEASHORE", "SUNFLARE", "SMOLDER", "WARP SPEED", "CALM MIST", "HOT HEAD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], sprite: "assets/041_s.png" } },
 "042 Dragalia": { normal: { houses: ["Dragoon", "Mystic"], moves: ["NIBBLE", "KISS", "PSIONIC", "FLARE", "ENERGY WIPE", "FAERIE FIRE", "CRUSH", "SCATHE", "MAGIC BLAST", "AETHER HEAL", "HARMONIZE", "WYRMFLARE", "DRACO BITE", "ARCANA", "HEX", "FIRE TOWER", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "DRAGON BEAM", "GRAND AURA"], passives: ["GALEFORCE", "MANA GIFT", "CLERIC", "ANIMATED", "RES BREAKER", "SUNFLARE", "CALM MIST", "WARP SPEED", "SMOLDER", "SPELLSHIELD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], stats: { hp: 145, atk: 55, mag: 107, def: 86, res: 87, spd: 101 }, sprite: "assets/042_n.png" }, sparkly: { houses: ["Atlantian", "Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "DOUBLE BUBBLE", "FIREBALL", "FIRE BREATH", "HEATWAVE", "WHIRL", "WILDFIRE", "METEOR", "WISPS", "GLACIAL ORBS", "FIRE FLOWER", "ENFLAME", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "FIRE BEAM", "DRAGON BEAM"], passives: ["GALEFORCE", "SLIMY SCALES", "ANIMATED", "BLUBBER", "SEASHORE", "SUNFLARE", "SMOLDER", "WARP SPEED", "CALM MIST", "HOT HEAD", "FLIGHT", "CLOUD SEED", "LAST STAND", "MAX BURN"], sprite: "assets/042_s.png" } },
 "043 Poplit": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["PUNCH", "FIREBALL", "PETAL", "BRAMBLE", "BLAZE BLAST", "WILDFIRE", "SPORES", "HEAT SHIELD", "HEATWAVE", "FIRE FLOWER", "WISPS", "NECTAR DRAIN", "THUNDERCLAP", "LEAF STORM", "ARCANA", "ENFLAME", "HEALING WIND", "FIRE BEAM", "LEAF BEAM", "WILDGROWTH", "SEISMIC PULSE"], passives: ["REGROWTH", "SAPROLING", "SUNFLARE", "CLERIC", "QUICK SHIELD", "DARK HARVEST", "MORE SPORE", "SAPROLING", "SOUL BLASTER", "MAX POISON", "MAX BURN", "HOT HEAD", "MANA GIFT", "MORE SPORE"], stats: { hp: 106, atk: 30, mag: 63, def: 48, res: 53, spd: 56 }, sprite: "assets/043_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["PUNCH", "WAVE SPLASH", "SHADE", "MURK", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "MAGIC BLAST", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "FIRE TOWER", "THUNDERCLAP", "WILD WIND", "ARCANA", "TIDAL WAVE", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "MAELSTROM", "SEISMIC PULSE"], passives: ["SEASHORE", "CURSED", "SLIMY SCALES", "BLUBBER", "QUICK SHIELD", "DARK HARVEST", "GHOSTLY", "TOXIC BODY", "SOUL BLASTER", "RANDOM POISON", "DRENCH", "CALM MIST", "MANA GIFT", "VENOMOUS"], sprite: "assets/043_s.png" } },
 "044 Emberlily": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["PUNCH", "FIREBALL", "PETAL", "BRAMBLE", "BLAZE BLAST", "WILDFIRE", "SPORES", "HEAT SHIELD", "HEATWAVE", "FIRE FLOWER", "WISPS", "NECTAR DRAIN", "THUNDERCLAP", "LEAF STORM", "ARCANA", "ENFLAME", "HEALING WIND", "FIRE BEAM", "LEAF BEAM", "WILDGROWTH", "SEISMIC PULSE"], passives: ["REGROWTH", "SAPROLING", "SUNFLARE", "CLERIC", "QUICK SHIELD", "DARK HARVEST", "MORE SPORE", "SAPROLING", "SOUL BLASTER", "MAX POISON", "MAX BURN", "HOT HEAD", "MANA GIFT", "MORE SPORE"], stats: { hp: 126, atk: 38, mag: 84, def: 61, res: 81, spd: 74 }, sprite: "assets/044_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["PUNCH", "WAVE SPLASH", "SHADE", "MURK", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "MAGIC BLAST", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "FIRE TOWER", "THUNDERCLAP", "WILD WIND", "ARCANA", "TIDAL WAVE", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "MAELSTROM", "SEISMIC PULSE"], passives: ["SEASHORE", "CURSED", "SLIMY SCALES", "BLUBBER", "QUICK SHIELD", "DARK HARVEST", "GHOSTLY", "TOXIC BODY", "SOUL BLASTER", "RANDOM POISON", "DRENCH", "CALM MIST", "MANA GIFT", "VENOMOUS"], sprite: "assets/044_s.png" } },
 "045 Flamora": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["PUNCH", "FIREBALL", "PETAL", "BRAMBLE", "BLAZE BLAST", "WILDFIRE", "SPORES", "HEAT SHIELD", "HEATWAVE", "FIRE FLOWER", "WISPS", "NECTAR DRAIN", "THUNDERCLAP", "LEAF STORM", "ARCANA", "ENFLAME", "HEALING WIND", "FIRE BEAM", "LEAF BEAM", "WILDGROWTH", "SEISMIC PULSE"], passives: ["REGROWTH", "SAPROLING", "SUNFLARE", "CLERIC", "QUICK SHIELD", "DARK HARVEST", "MORE SPORE", "SAPROLING", "SOUL BLASTER", "MAX POISON", "MAX BURN", "HOT HEAD", "MANA GIFT", "MORE SPORE"], stats: { hp: 166, atk: 54, mag: 107, def: 78, res: 92, spd: 99 }, sprite: "assets/045_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["PUNCH", "WAVE SPLASH", "SHADE", "MURK", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "MAGIC BLAST", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "FIRE TOWER", "THUNDERCLAP", "WILD WIND", "ARCANA", "TIDAL WAVE", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "MAELSTROM", "SEISMIC PULSE"], passives: ["SEASHORE", "CURSED", "SLIMY SCALES", "BLUBBER", "QUICK SHIELD", "DARK HARVEST", "GHOSTLY", "TOXIC BODY", "SOUL BLASTER", "RANDOM POISON", "DRENCH", "CALM MIST", "MANA GIFT", "VENOMOUS"], sprite: "assets/045_s.png" } },
 "046 Terrabone": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "GRIND", "GUARD UP", "BITE", "BREATH", "CRUSH", "HAMMER", "SHIELD BASH", "HORN", "BULWARK", "SPIKY TAIL", "DRACO BITE", "BOULDER BREAK", "JUGGERNAUT", "SKEWER", "WYVERN ASCENT", "CRUSHING JAWS", "TITAN BASH", "DRAGON BEAM", "VOLCANO", "BLIZZARD LANCE"], passives: ["STEEL SKIN", "TANK", "QUICK SHIELD", "GUARD", "DRAGON EYE", "SLUGGER", "HEAVY PLATE", "SHARP TEETH", "METALSMITH", "STEEL SKIN", "REGEN SCALES", "OVERGUARD", "ROCK ARMOR", "LIMIT BREAK"], stats: { hp: 94, atk: 58, mag: 39, def: 64, res: 61, spd: 36 }, sprite: "assets/046_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["BONK", "MURK", "SHADOW", "ZAP", "STAR", "SHOCK PUNCH", "POISON CLOUD", "POISON BITE", "HORN", "LIGHT SHIELD", "ZAP TACKLE", "SHADOW AXE", "BOULDER BREAK", "DAZZLE", "NIGHTMARE", "JUGGERNAUT", "LIGHT CANNON", "DARK CHOMP", "CLOBBER", "VOLCANO", "BLIZZARD LANCE"], passives: ["PHANTOM", "CURSED", "SUPERCHARGE", "CLOUD SEED", "FLASHBANG", "SLUGGER", "TOXIC BODY", "SHARP TEETH", "VENOMOUS", "RANDOM POISON", "REGEN SCALES", "CHAOS", "ROCK ARMOR", "LIMIT BREAK"], sprite: "assets/046_s.png" } },
 "047 Terrahorn": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "GRIND", "GUARD UP", "BITE", "BREATH", "CRUSH", "HAMMER", "SHIELD BASH", "HORN", "BULWARK", "SPIKY TAIL", "DRACO BITE", "BOULDER BREAK", "JUGGERNAUT", "SKEWER", "WYVERN ASCENT", "CRUSHING JAWS", "TITAN BASH", "DRAGON BEAM", "VOLCANO", "BLIZZARD LANCE"], passives: ["STEEL SKIN", "TANK", "QUICK SHIELD", "GUARD", "DRAGON EYE", "SLUGGER", "HEAVY PLATE", "SHARP TEETH", "METALSMITH", "STEEL SKIN", "REGEN SCALES", "OVERGUARD", "ROCK ARMOR", "LIMIT BREAK"], stats: { hp: 130, atk: 74, mag: 54, def: 84, res: 71, spd: 41 }, sprite: "assets/047_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["BONK", "MURK", "SHADOW", "ZAP", "STAR", "SHOCK PUNCH", "POISON CLOUD", "POISON BITE", "HORN", "LIGHT SHIELD", "ZAP TACKLE", "SHADOW AXE", "BOULDER BREAK", "DAZZLE", "NIGHTMARE", "JUGGERNAUT", "LIGHT CANNON", "DARK CHOMP", "CLOBBER", "VOLCANO", "BLIZZARD LANCE"], passives: ["PHANTOM", "CURSED", "SUPERCHARGE", "CLOUD SEED", "FLASHBANG", "SLUGGER", "TOXIC BODY", "SHARP TEETH", "VENOMOUS", "RANDOM POISON", "REGEN SCALES", "CHAOS", "ROCK ARMOR", "LIMIT BREAK"], sprite: "assets/047_s.png" } },
 "048 Terraclops": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "GRIND", "GUARD UP", "BITE", "BREATH", "CRUSH", "HAMMER", "SHIELD BASH", "HORN", "BULWARK", "SPIKY TAIL", "DRACO BITE", "BOULDER BREAK", "JUGGERNAUT", "SKEWER", "WYVERN ASCENT", "CRUSHING JAWS", "TITAN BASH", "DRAGON BEAM", "VOLCANO", "BLIZZARD LANCE"], passives: ["STEEL SKIN", "TANK", "QUICK SHIELD", "GUARD", "DRAGON EYE", "SLUGGER", "HEAVY PLATE", "SHARP TEETH", "METALSMITH", "STEEL SKIN", "REGEN SCALES", "OVERGUARD", "ROCK ARMOR", "LIMIT BREAK"], stats: { hp: 166, atk: 93, mag: 68, def: 111, res: 99, spd: 57 }, sprite: "assets/048_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["BONK", "MURK", "SHADOW", "ZAP", "STAR", "SHOCK PUNCH", "POISON CLOUD", "POISON BITE", "HORN", "LIGHT SHIELD", "ZAP TACKLE", "SHADOW AXE", "BOULDER BREAK", "DAZZLE", "NIGHTMARE", "JUGGERNAUT", "LIGHT CANNON", "DARK CHOMP", "CLOBBER", "VOLCANO", "BLIZZARD LANCE"], passives: ["PHANTOM", "CURSED", "SUPERCHARGE", "CLOUD SEED", "FLASHBANG", "SLUGGER", "TOXIC BODY", "SHARP TEETH", "VENOMOUS", "RANDOM POISON", "REGEN SCALES", "CHAOS", "ROCK ARMOR", "LIMIT BREAK"], sprite: "assets/048_s.png" } },
 "049 Bloaty": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["DOUBLE BUBBLE", "SCORCH", "FIREBALL", "DEWDROP", "LIGHT RAIN", "WHIRL", "HEAT SHIELD", "AQUALUNG", "TIDAL WAVE", "TIDAL WAVE", "HORN", "ENFLAME", "NEEDLE LANCE", "AQUA LANCE", "FIRE TOWER", "THUNDERCLAP", "STEAM SHOOT", "EXPLODE", "RADIANCE", "MAELSTROM", "BLIZZARD LANCE"], passives: ["QUICK SHIELD", "MAX BURN", "BLUBBER", "HOT WATER", "SPELLSHIELD", "TOXIC BODY", "REGEN SCALES", "CHUBBY", "FLASHBANG", "HOT HEAD", "HEAVY PLATE", "SUNFLARE", "OVERGUARD", "MAX BURN"], stats: { hp: 100, atk: 52, mag: 49, def: 54, res: 58, spd: 39 }, sprite: "assets/049_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["KISS", "PSIONIC", "GRIND", "HEAL DANCE", "FORTIFY", "ENERGY WIPE", "HAMMER", "RAZOR", "ARCANA", "HORN", "SKEWER", "BULWARK", "NEEDLE LANCE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "TITAN BASH", "EXPLODE", "RADIANCE", "DARK SONG", "STEEL BLADE"], passives: ["QUICK SHIELD", "SOUL BLASTER", "TANK", "METALSMITH", "SPELLSHIELD", "TOXIC BODY", "CHUBBY", "REGEN SCALES", "RES BREAKER", "MANA GIFT", "HEAVY PLATE", "WONDER CHIRP", "OVERGUARD", "ELASTIC"], sprite: "assets/049_s.png" } },
 "050 Pinpuffer": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["DOUBLE BUBBLE", "SCORCH", "FIREBALL", "DEWDROP", "LIGHT RAIN", "WHIRL", "HEAT SHIELD", "AQUALUNG", "TIDAL WAVE", "TIDAL WAVE", "HORN", "ENFLAME", "NEEDLE LANCE", "AQUA LANCE", "FIRE TOWER", "THUNDERCLAP", "STEAM SHOOT", "EXPLODE", "RADIANCE", "MAELSTROM", "BLIZZARD LANCE"], passives: ["QUICK SHIELD", "MAX BURN", "BLUBBER", "HOT WATER", "SPELLSHIELD", "TOXIC BODY", "REGEN SCALES", "CHUBBY", "FLASHBANG", "HOT HEAD", "HEAVY PLATE", "SUNFLARE", "OVERGUARD", "MAX BURN"], stats: { hp: 133, atk: 69, mag: 61, def: 71, res: 71, spd: 49 }, sprite: "assets/050_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["KISS", "PSIONIC", "GRIND", "HEAL DANCE", "FORTIFY", "ENERGY WIPE", "HAMMER", "RAZOR", "ARCANA", "HORN", "SKEWER", "BULWARK", "NEEDLE LANCE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "TITAN BASH", "EXPLODE", "RADIANCE", "DARK SONG", "STEEL BLADE"], passives: ["QUICK SHIELD", "SOUL BLASTER", "TANK", "METALSMITH", "SPELLSHIELD", "TOXIC BODY", "CHUBBY", "REGEN SCALES", "RES BREAKER", "MANA GIFT", "HEAVY PLATE", "WONDER CHIRP", "OVERGUARD", "ELASTIC"], sprite: "assets/050_s.png" } },
 "051 Tetramine": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["DOUBLE BUBBLE", "SCORCH", "FIREBALL", "DEWDROP", "LIGHT RAIN", "WHIRL", "HEAT SHIELD", "AQUALUNG", "TIDAL WAVE", "TIDAL WAVE", "HORN", "ENFLAME", "NEEDLE LANCE", "AQUA LANCE", "FIRE TOWER", "THUNDERCLAP", "STEAM SHOOT", "EXPLODE", "RADIANCE", "MAELSTROM", "BLIZZARD LANCE"], passives: ["QUICK SHIELD", "MAX BURN", "BLUBBER", "HOT WATER", "SPELLSHIELD", "TOXIC BODY", "REGEN SCALES", "CHUBBY", "FLASHBANG", "HOT HEAD", "HEAVY PLATE", "SUNFLARE", "OVERGUARD", "MAX BURN"], stats: { hp: 172, atk: 85, mag: 84, def: 89, res: 89, spd: 67 }, sprite: "assets/051_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["KISS", "PSIONIC", "GRIND", "HEAL DANCE", "FORTIFY", "ENERGY WIPE", "HAMMER", "RAZOR", "ARCANA", "HORN", "SKEWER", "BULWARK", "NEEDLE LANCE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "TITAN BASH", "EXPLODE", "RADIANCE", "DARK SONG", "STEEL BLADE"], passives: ["QUICK SHIELD", "SOUL BLASTER", "TANK", "METALSMITH", "SPELLSHIELD", "TOXIC BODY", "CHUBBY", "REGEN SCALES", "RES BREAKER", "MANA GIFT", "HEAVY PLATE", "WONDER CHIRP", "OVERGUARD", "ELASTIC"], sprite: "assets/051_s.png" } },
 "052 Harebelle": { normal: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "GUARD UP", "KISS", "HEAL DANCE", "MAGIC BLAST", "FORTIFY", "HAMMER", "TANTRUM", "JUMP KICK", "METAL BALL", "HEX", "HARMONIZE", "AETHER HEAL", "ARCANA", "SKEWER", "SPIKY TAIL", "LUSTER BEAM", "TITAN BASH", "GRAND AURA", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["STEEL SKIN", "CRITICAL EYE", "OVERGUARD", "TACTICIAN", "ANIMATED", "SCOUNDREL", "METALSMITH", "LAST STAND", "GUARD", "TANK", "QUICK SHIELD", "STALWART", "MANA GIFT", "WILD HEART"], stats: { hp: 85, atk: 59, mag: 53, def: 44, res: 48, spd: 63 }, sprite: "assets/052_n.png" }, sparkly: { houses: ["Dragoon", "Nightwatch"], moves: ["BITE", "SHADOW", "SHADE", "MURK", "POISON BITE", "CRUSH", "CHOMP", "TANTRUM", "JUMP KICK", "SKYDIVE", "SHADOW AXE", "BARRAGE", "WYVERN ASCENT", "NIGHTMARE", "DRACO BITE", "SPIKY TAIL", "OBLIVION", "CRUSHING JAWS", "DOOMSDAY", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["BUSHIDO", "CRITICAL EYE", "DRAGOON SOUL", "TACTICIAN", "ANIMATED", "SCOUNDREL", "SHARP TEETH", "LAST STAND", "PHANTOM", "DRAGON EYE", "CURSED", "STALWART", "TOXIC BODY", "WILD HEART"], sprite: "assets/052_s.png" } },
 "053 Rowdibelle": { normal: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "GUARD UP", "KISS", "HEAL DANCE", "MAGIC BLAST", "FORTIFY", "HAMMER", "TANTRUM", "JUMP KICK", "METAL BALL", "HEX", "HARMONIZE", "AETHER HEAL", "ARCANA", "SKEWER", "SPIKY TAIL", "LUSTER BEAM", "TITAN BASH", "GRAND AURA", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["STEEL SKIN", "CRITICAL EYE", "OVERGUARD", "TACTICIAN", "ANIMATED", "SCOUNDREL", "METALSMITH", "LAST STAND", "GUARD", "TANK", "QUICK SHIELD", "STALWART", "MANA GIFT", "WILD HEART"], stats: { hp: 110, atk: 76, mag: 70, def: 57, res: 61, spd: 83 }, sprite: "assets/053_n.png" }, sparkly: { houses: ["Dragoon", "Nightwatch"], moves: ["BITE", "SHADOW", "SHADE", "MURK", "POISON BITE", "CRUSH", "CHOMP", "TANTRUM", "JUMP KICK", "SKYDIVE", "SHADOW AXE", "BARRAGE", "WYVERN ASCENT", "NIGHTMARE", "DRACO BITE", "SPIKY TAIL", "OBLIVION", "CRUSHING JAWS", "DOOMSDAY", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["BUSHIDO", "CRITICAL EYE", "DRAGOON SOUL", "TACTICIAN", "ANIMATED", "SCOUNDREL", "SHARP TEETH", "LAST STAND", "PHANTOM", "DRAGON EYE", "CURSED", "STALWART", "TOXIC BODY", "WILD HEART"], sprite: "assets/053_s.png" } },
 "054 Bellarina": { normal: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "GUARD UP", "KISS", "HEAL DANCE", "MAGIC BLAST", "FORTIFY", "HAMMER", "TANTRUM", "JUMP KICK", "METAL BALL", "HEX", "HARMONIZE", "AETHER HEAL", "ARCANA", "SKEWER", "SPIKY TAIL", "LUSTER BEAM", "TITAN BASH", "GRAND AURA", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["STEEL SKIN", "CRITICAL EYE", "OVERGUARD", "TACTICIAN", "ANIMATED", "SCOUNDREL", "METALSMITH", "LAST STAND", "GUARD", "TANK", "QUICK SHIELD", "STALWART", "MANA GIFT", "WILD HEART"], stats: { hp: 156, atk: 99, mag: 92, def: 71, res: 77, spd: 99 }, sprite: "assets/054_n.png" }, sparkly: { houses: ["Dragoon", "Nightwatch"], moves: ["BITE", "SHADOW", "SHADE", "MURK", "POISON BITE", "CRUSH", "CHOMP", "TANTRUM", "JUMP KICK", "SKYDIVE", "SHADOW AXE", "BARRAGE", "WYVERN ASCENT", "NIGHTMARE", "DRACO BITE", "SPIKY TAIL", "OBLIVION", "CRUSHING JAWS", "DOOMSDAY", "TERRA CRUSH", "SEISMIC PULSE"], passives: ["BUSHIDO", "CRITICAL EYE", "DRAGOON SOUL", "TACTICIAN", "ANIMATED", "SCOUNDREL", "SHARP TEETH", "LAST STAND", "PHANTOM", "DRAGON EYE", "CURSED", "STALWART", "TOXIC BODY", "WILD HEART"], sprite: "assets/054_s.png" } },
 "055 Lilitad": { normal: { houses: ["Mystic", "Overgrowth"], moves: ["NIBBLE", "PETAL", "DOUBLE BUBBLE", "DEWDROP", "SPORES", "MAGIC BLAST", "LIGHT RAIN", "BLOSSOM", "VINE SLASH", "WOODLAND STEP", "TIME TRAVEL", "TIDAL WAVE", "AETHER HEAL", "HARMONIZE", "LEAF STORM", "LICK", "MIRROR BURST", "HEALING WIND", "BLIZZARD BEAM", "LUSTER BEAM", "LIGHT SONG"], passives: ["REGROWTH", "CALM MIST", "REGEN SCALES", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "CLERIC", "MORE SPORE", "SOUL BLASTER", "SPELLSHIELD", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], stats: { hp: 96, atk: 32, mag: 59, def: 51, res: 64, spd: 53 }, sprite: "assets/055_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["NIBBLE", "DEWDROP", "DOUBLE BUBBLE", "SHADE", "GHOST BREATH", "STARBOLT", "LIGHT RAIN", "MAGIC BLAST", "BREATH", "JUGGERNAUT", "ROCK SPELL", "TIDAL WAVE", "SOUL PUNCH", "OBLIVION", "MIRROR BURST", "LUSTER BEAM", "MAELSTROM", "DOOMSDAY", "BLIZZARD BEAM", "DARK SONG", "SEISMIC PULSE"], passives: ["RANDOM POISON", "CALM MIST", "PHANTOM", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "LIMIT BREAK", "GHOSTLY", "BERSERKER", "BRUISER", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], sprite: "assets/055_s.png" } },
 "056 Lilipet": { normal: { houses: ["Mystic", "Overgrowth"], moves: ["NIBBLE", "PETAL", "DOUBLE BUBBLE", "DEWDROP", "SPORES", "MAGIC BLAST", "LIGHT RAIN", "BLOSSOM", "VINE SLASH", "WOODLAND STEP", "TIME TRAVEL", "TIDAL WAVE", "AETHER HEAL", "HARMONIZE", "LEAF STORM", "LICK", "MIRROR BURST", "HEALING WIND", "BLIZZARD BEAM", "LUSTER BEAM", "LIGHT SONG"], passives: ["REGROWTH", "CALM MIST", "REGEN SCALES", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "CLERIC", "MORE SPORE", "SOUL BLASTER", "SPELLSHIELD", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], stats: { hp: 128, atk: 43, mag: 76, def: 66, res: 77, spd: 64 }, sprite: "assets/056_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["NIBBLE", "DEWDROP", "DOUBLE BUBBLE", "SHADE", "GHOST BREATH", "STARBOLT", "LIGHT RAIN", "MAGIC BLAST", "BREATH", "JUGGERNAUT", "ROCK SPELL", "TIDAL WAVE", "SOUL PUNCH", "OBLIVION", "MIRROR BURST", "LUSTER BEAM", "MAELSTROM", "DOOMSDAY", "BLIZZARD BEAM", "DARK SONG", "SEISMIC PULSE"], passives: ["RANDOM POISON", "CALM MIST", "PHANTOM", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "LIMIT BREAK", "GHOSTLY", "BERSERKER", "BRUISER", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], sprite: "assets/056_s.png" } },
 "057 Lilifrog": { normal: { houses: ["Mystic", "Overgrowth"], moves: ["NIBBLE", "PETAL", "DOUBLE BUBBLE", "DEWDROP", "SPORES", "MAGIC BLAST", "LIGHT RAIN", "BLOSSOM", "VINE SLASH", "WOODLAND STEP", "TIME TRAVEL", "TIDAL WAVE", "AETHER HEAL", "HARMONIZE", "LEAF STORM", "LICK", "MIRROR BURST", "HEALING WIND", "BLIZZARD BEAM", "LUSTER BEAM", "LIGHT SONG"], passives: ["REGROWTH", "CALM MIST", "REGEN SCALES", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "CLERIC", "MORE SPORE", "SOUL BLASTER", "SPELLSHIELD", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], stats: { hp: 165, atk: 61, mag: 92, def: 84, res: 103, spd: 86 }, sprite: "assets/057_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["NIBBLE", "DEWDROP", "DOUBLE BUBBLE", "SHADE", "GHOST BREATH", "STARBOLT", "LIGHT RAIN", "MAGIC BLAST", "BREATH", "JUGGERNAUT", "ROCK SPELL", "TIDAL WAVE", "SOUL PUNCH", "OBLIVION", "MIRROR BURST", "LUSTER BEAM", "MAELSTROM", "DOOMSDAY", "BLIZZARD BEAM", "DARK SONG", "SEISMIC PULSE"], passives: ["RANDOM POISON", "CALM MIST", "PHANTOM", "RAINBOW AURA", "WARP SPEED", "HEALING GROVE", "LIMIT BREAK", "GHOSTLY", "BERSERKER", "BRUISER", "CHUBBY", "CLOUD SEED", "HEALING GROVE", "SLIMY SCALES"], sprite: "assets/057_s.png" } },
 "058 Shellin": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "GUARD UP", "TORRENT", "DEWDROP", "AQUALUNG", "FORTIFY", "WOODLAND STEP", "METAL MAGIC", "ENERGY WIPE", "AQUA LANCE", "TIME TRAVEL", "WYRMFLARE", "HEX", "BULWARK", "SKEWER", "TIME BREAK", "NEEDLE LANCE", "STEEL BLADE", "BLIZZARD LANCE", "MAELSTROM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "SEASHORE", "GUARD", "LANCER", "STEEL SKIN", "REGEN SCALES", "HEAVY PLATE", "TACTICIAN", "PROTECTOR", "QUICK SHIELD", "BLUBBER", "VICIOUS", "SLUGGER", "GALEFORCE"], stats: { hp: 96, atk: 40, mag: 54, def: 56, res: 63, spd: 46 }, sprite: "assets/058_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "PETAL", "FAERIE FIRE", "WOODLAND STEP", "MAGIC BLAST", "ENERGY WIPE", "WILD WIND", "TIME TRAVEL", "WYRMFLARE", "HEX", "HARMONIZE", "ARCANA", "TIME BREAK", "DARK SONG", "LUSTER BEAM", "CACTUS BASH", "LEAF BEAM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "REGROWTH", "SONGBIRD", "SPELLSHIELD", "SOUL BLASTER", "REGEN SCALES", "MANA GIFT", "TACTICIAN", "PROTECTOR", "WONDER CHIRP", "MAX POISON", "VICIOUS", "SLUGGER", "GALEFORCE"], sprite: "assets/058_s.png" } },
 "059 Glorpin": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "GUARD UP", "TORRENT", "DEWDROP", "AQUALUNG", "FORTIFY", "WOODLAND STEP", "METAL MAGIC", "ENERGY WIPE", "AQUA LANCE", "TIME TRAVEL", "WYRMFLARE", "HEX", "BULWARK", "SKEWER", "TIME BREAK", "NEEDLE LANCE", "STEEL BLADE", "BLIZZARD LANCE", "MAELSTROM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "SEASHORE", "GUARD", "LANCER", "STEEL SKIN", "REGEN SCALES", "HEAVY PLATE", "TACTICIAN", "PROTECTOR", "QUICK SHIELD", "BLUBBER", "VICIOUS", "SLUGGER", "GALEFORCE"], stats: { hp: 134, atk: 53, mag: 70, def: 70, res: 80, spd: 58 }, sprite: "assets/059_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "PETAL", "FAERIE FIRE", "WOODLAND STEP", "MAGIC BLAST", "ENERGY WIPE", "WILD WIND", "TIME TRAVEL", "WYRMFLARE", "HEX", "HARMONIZE", "ARCANA", "TIME BREAK", "DARK SONG", "LUSTER BEAM", "CACTUS BASH", "LEAF BEAM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "REGROWTH", "SONGBIRD", "SPELLSHIELD", "SOUL BLASTER", "REGEN SCALES", "MANA GIFT", "TACTICIAN", "PROTECTOR", "WONDER CHIRP", "MAX POISON", "VICIOUS", "SLUGGER", "GALEFORCE"], sprite: "assets/059_s.png" } },
 "060 Glorpius": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "GUARD UP", "TORRENT", "DEWDROP", "AQUALUNG", "FORTIFY", "WOODLAND STEP", "METAL MAGIC", "ENERGY WIPE", "AQUA LANCE", "TIME TRAVEL", "WYRMFLARE", "HEX", "BULWARK", "SKEWER", "TIME BREAK", "NEEDLE LANCE", "STEEL BLADE", "BLIZZARD LANCE", "MAELSTROM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "SEASHORE", "GUARD", "LANCER", "STEEL SKIN", "REGEN SCALES", "HEAVY PLATE", "TACTICIAN", "PROTECTOR", "QUICK SHIELD", "BLUBBER", "VICIOUS", "SLUGGER", "GALEFORCE"], stats: { hp: 172, atk: 67, mag: 94, def: 89, res: 104, spd: 71 }, sprite: "assets/060_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "PETAL", "FAERIE FIRE", "WOODLAND STEP", "MAGIC BLAST", "ENERGY WIPE", "WILD WIND", "TIME TRAVEL", "WYRMFLARE", "HEX", "HARMONIZE", "ARCANA", "TIME BREAK", "DARK SONG", "LUSTER BEAM", "CACTUS BASH", "LEAF BEAM", "SEISMIC PULSE"], passives: ["COUNTER STANCE", "REGROWTH", "SONGBIRD", "SPELLSHIELD", "SOUL BLASTER", "REGEN SCALES", "MANA GIFT", "TACTICIAN", "PROTECTOR", "WONDER CHIRP", "MAX POISON", "VICIOUS", "SLUGGER", "GALEFORCE"], sprite: "assets/060_s.png" } },
 "061 Zagon": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAR", "BOLT", "FLARE", "BITE", "DAZZLE", "DAZZLE", "STARBOLT", "SCATHE", "POISON BITE", "WYVERN ASCENT", "WYRMFLARE", "ZAP TACKLE", "HEX", "DRACO BITE", "FIRE BREATH", "ARCANA", "JUGGERNAUT", "DRAGON BEAM", "LUSTER BEAM", "LIGHT CANNON", "STARLIGHT"], passives: ["LAST STAND", "FLASHBANG", "AUTO BOLT", "SHARP TEETH", "SUPERCHARGE", "DRAGOON SOUL", "VICIOUS", "RES BREAKER", "ELECTRIFY", "LIMIT BREAK", "FLASHBANG", "LONG REST", "TACTICIAN", "GALEFORCE"], stats: { hp: 89, atk: 63, mag: 51, def: 51, res: 48, spd: 55 }, sprite: "assets/061_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "WAVE SPLASH", "DOUBLE BUBBLE", "TORRENT", "AQUALUNG", "WHIRL", "SKY CANNON", "RAZOR", "POISON BITE", "BULWARK", "SKEWER", "FROST PUNCH", "HEX", "FIRE BREATH", "METAL BALL", "ARCANA", "JUGGERNAUT", "STEEL BLADE", "LUSTER BEAM", "BLIZZARD LANCE", "BLIZZARD BEAM"], passives: ["LAST STAND", "DRENCH", "SEASHORE", "TANK", "HOT WATER", "CALM MIST", "VICIOUS", "RES BREAKER", "BLUBBER", "LIMIT BREAK", "SLIMY SCALES", "LONG REST", "TACTICIAN", "GALEFORCE"], sprite: "assets/061_s.png" } },
 "062 Zellgon": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAR", "BOLT", "FLARE", "BITE", "DAZZLE", "DAZZLE", "STARBOLT", "SCATHE", "POISON BITE", "WYVERN ASCENT", "WYRMFLARE", "ZAP TACKLE", "HEX", "DRACO BITE", "FIRE BREATH", "ARCANA", "JUGGERNAUT", "DRAGON BEAM", "LUSTER BEAM", "LIGHT CANNON", "STARLIGHT"], passives: ["LAST STAND", "FLASHBANG", "AUTO BOLT", "SHARP TEETH", "SUPERCHARGE", "DRAGOON SOUL", "VICIOUS", "RES BREAKER", "ELECTRIFY", "LIMIT BREAK", "FLASHBANG", "LONG REST", "TACTICIAN", "GALEFORCE"], stats: { hp: 115, atk: 76, mag: 73, def: 61, res: 63, spd: 71 }, sprite: "assets/062_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "WAVE SPLASH", "DOUBLE BUBBLE", "TORRENT", "AQUALUNG", "WHIRL", "SKY CANNON", "RAZOR", "POISON BITE", "BULWARK", "SKEWER", "FROST PUNCH", "HEX", "FIRE BREATH", "METAL BALL", "ARCANA", "JUGGERNAUT", "STEEL BLADE", "LUSTER BEAM", "BLIZZARD LANCE", "BLIZZARD BEAM"], passives: ["LAST STAND", "DRENCH", "SEASHORE", "TANK", "HOT WATER", "CALM MIST", "VICIOUS", "RES BREAKER", "BLUBBER", "LIMIT BREAK", "SLIMY SCALES", "LONG REST", "TACTICIAN", "GALEFORCE"], sprite: "assets/062_s.png" } },
 "063 Zagnarok": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAR", "BOLT", "FLARE", "BITE", "DAZZLE", "DAZZLE", "STARBOLT", "SCATHE", "POISON BITE", "WYVERN ASCENT", "WYRMFLARE", "ZAP TACKLE", "HEX", "DRACO BITE", "FIRE BREATH", "ARCANA", "JUGGERNAUT", "DRAGON BEAM", "LUSTER BEAM", "LIGHT CANNON", "STARLIGHT"], passives: ["LAST STAND", "FLASHBANG", "AUTO BOLT", "SHARP TEETH", "SUPERCHARGE", "DRAGOON SOUL", "VICIOUS", "RES BREAKER", "ELECTRIFY", "LIMIT BREAK", "FLASHBANG", "LONG REST", "TACTICIAN", "GALEFORCE"], stats: { hp: 151, atk: 97, mag: 89, def: 86, res: 83, spd: 96 }, sprite: "assets/063_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "WAVE SPLASH", "DOUBLE BUBBLE", "TORRENT", "AQUALUNG", "WHIRL", "SKY CANNON", "RAZOR", "POISON BITE", "BULWARK", "SKEWER", "FROST PUNCH", "HEX", "FIRE BREATH", "METAL BALL", "ARCANA", "JUGGERNAUT", "STEEL BLADE", "LUSTER BEAM", "BLIZZARD LANCE", "BLIZZARD BEAM"], passives: ["LAST STAND", "DRENCH", "SEASHORE", "TANK", "HOT WATER", "CALM MIST", "VICIOUS", "RES BREAKER", "BLUBBER", "LIMIT BREAK", "SLIMY SCALES", "LONG REST", "TACTICIAN", "GALEFORCE"], sprite: "assets/063_s.png" } },
 "064 Cubskull": { normal: { houses: ["Brawler", "Nightwatch"], moves: ["CLAWS", "UPPERCUT", "MURK", "SHADOW", "THWACK", "SLASH", "REND", "TANTRUM", "BOULDER BREAK", "JUGGERNAUT", "CRUSH", "SHADOW AXE", "ZAP TACKLE", "WILD WIND", "FROST PUNCH", "NIGHTMARE", "CLOBBER", "TERRA CRUSH", "RECKLESS PUNCH", "CRUSHING JAWS", "SNEAKY STRIKES"], passives: ["FERAL", "BRUISER", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "DARK HARVEST", "CHAOS", "DEF BREAKER", "BERSERKER", "SHADOW GIFT", "QUICK SHIELD", "WILD HEART"], stats: { hp: 93, atk: 56, mag: 45, def: 58, res: 58, spd: 45 }, sprite: "assets/064_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "BITE", "SCORCH", "BONK", "THWACK", "SLASH", "BLAZE BLAST", "CHOMP", "SKYDIVE", "WYVERN ASCENT", "CRUSH", "INFERNO PUNCH", "ZAP TACKLE", "ERUPTION", "FROST PUNCH", "FIERY HORNS", "CLOBBER", "BLACK STORM", "VOLCANO", "CRUSHING JAWS", "SPIKY TAIL"], passives: ["CHUBBY", "BUSHIDO", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "MAX BURN", "DRAGOON SOUL", "SHARP TEETH", "SHARP TEETH", "SMOLDER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/064_s.png" } },
 "065 Gloomcub": { normal: { houses: ["Brawler", "Nightwatch"], moves: ["CLAWS", "UPPERCUT", "MURK", "SHADOW", "THWACK", "SLASH", "REND", "TANTRUM", "BOULDER BREAK", "JUGGERNAUT", "CRUSH", "SHADOW AXE", "ZAP TACKLE", "WILD WIND", "FROST PUNCH", "NIGHTMARE", "CLOBBER", "TERRA CRUSH", "RECKLESS PUNCH", "CRUSHING JAWS", "SNEAKY STRIKES"], passives: ["FERAL", "BRUISER", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "DARK HARVEST", "CHAOS", "DEF BREAKER", "BERSERKER", "SHADOW GIFT", "QUICK SHIELD", "WILD HEART"], stats: { hp: 115, atk: 83, mag: 56, def: 78, res: 71, spd: 60 }, sprite: "assets/065_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "BITE", "SCORCH", "BONK", "THWACK", "SLASH", "BLAZE BLAST", "CHOMP", "SKYDIVE", "WYVERN ASCENT", "CRUSH", "INFERNO PUNCH", "ZAP TACKLE", "ERUPTION", "FROST PUNCH", "FIERY HORNS", "CLOBBER", "BLACK STORM", "VOLCANO", "CRUSHING JAWS", "SPIKY TAIL"], passives: ["CHUBBY", "BUSHIDO", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "MAX BURN", "DRAGOON SOUL", "SHARP TEETH", "SHARP TEETH", "SMOLDER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/065_s.png" } },
 "066 Grislybear": { normal: { houses: ["Brawler", "Nightwatch"], moves: ["CLAWS", "UPPERCUT", "MURK", "SHADOW", "THWACK", "SLASH", "REND", "TANTRUM", "BOULDER BREAK", "JUGGERNAUT", "CRUSH", "SHADOW AXE", "ZAP TACKLE", "WILD WIND", "FROST PUNCH", "NIGHTMARE", "CLOBBER", "TERRA CRUSH", "RECKLESS PUNCH", "CRUSHING JAWS", "SNEAKY STRIKES"], passives: ["FERAL", "BRUISER", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "DARK HARVEST", "CHAOS", "DEF BREAKER", "BERSERKER", "SHADOW GIFT", "QUICK SHIELD", "WILD HEART"], stats: { hp: 156, atk: 102, mag: 75, def: 96, res: 95, spd: 82 }, sprite: "assets/066_n.png" }, sparkly: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "BITE", "SCORCH", "BONK", "THWACK", "SLASH", "BLAZE BLAST", "CHOMP", "SKYDIVE", "WYVERN ASCENT", "CRUSH", "INFERNO PUNCH", "ZAP TACKLE", "ERUPTION", "FROST PUNCH", "FIERY HORNS", "CLOBBER", "BLACK STORM", "VOLCANO", "CRUSHING JAWS", "SPIKY TAIL"], passives: ["CHUBBY", "BUSHIDO", "STALWART", "HOT HEAD", "VICIOUS", "BIG HEART", "BASIC STRIKER", "MAX BURN", "DRAGOON SOUL", "SHARP TEETH", "SHARP TEETH", "SMOLDER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/066_s.png" } },
 "067 Embpurr": { normal: { houses: ["Fireborn", "Mystic"], moves: ["CLAWS", "FIREBALL", "SCORCH", "PSIONIC", "ENERGY WIPE", "FIRE BREATH", "FAERIE FIRE", "HEAT SHIELD", "TANTRUM", "FIRE TOWER", "ENFLAME", "HEX", "WYRMFLARE", "STARBOLT", "HARMONIZE", "ARCANA", "GRAND AURA", "LUSTER BEAM", "FIRE BEAM", "STARLIGHT", "OBLIVION"], passives: ["SUNFLARE", "MAX BURN", "TACTICIAN", "SMOLDER", "SHORT REST", "RAINBOW AURA", "SUPERCHARGE", "SOUL BLASTER", "MANA GIFT", "BARRIER", "WARP SPEED", "PROTECTOR", "SUNFLARE", "SPELLSHIELD"], stats: { hp: 94, atk: 44, mag: 64, def: 50, res: 50, spd: 55 }, sprite: "assets/067_n.png" }, sparkly: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "WAVE SPLASH", "DOUBLE BUBBLE", "DEWDROP", "SHADE", "BERSERK", "WHIRL", "LIGHT RAIN", "MAGIC BLAST", "SOUL PUNCH", "GLACIAL ORBS", "DELUGE", "WYRMFLARE", "STARBOLT", "ROCK SPELL", "TIDAL WAVE", "SEISMIC PULSE", "OBLIVION", "BLIZZARD BEAM", "STARLIGHT", "MAELSTROM"], passives: ["SEASHORE", "BLUBBER", "CALM MIST", "TACTICIAN", "SHORT REST", "RAINBOW AURA", "BRUISER", "LIMIT BREAK", "SUPERCHARGE", "BARRIER", "WARP SPEED", "PROTECTOR", "SLIMY SCALES", "DEF BREAKER"], sprite: "assets/067_s.png" } },
 "068 Pyremane": { normal: { houses: ["Fireborn", "Mystic"], moves: ["CLAWS", "FIREBALL", "SCORCH", "PSIONIC", "ENERGY WIPE", "FIRE BREATH", "FAERIE FIRE", "HEAT SHIELD", "TANTRUM", "FIRE TOWER", "ENFLAME", "HEX", "WYRMFLARE", "STARBOLT", "HARMONIZE", "ARCANA", "GRAND AURA", "LUSTER BEAM", "FIRE BEAM", "STARLIGHT", "OBLIVION"], passives: ["SUNFLARE", "MAX BURN", "TACTICIAN", "SMOLDER", "SHORT REST", "RAINBOW AURA", "SUPERCHARGE", "SOUL BLASTER", "MANA GIFT", "BARRIER", "WARP SPEED", "PROTECTOR", "SUNFLARE", "SPELLSHIELD"], stats: { hp: 122, atk: 58, mag: 83, def: 63, res: 75, spd: 67 }, sprite: "assets/068_n.png" }, sparkly: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "WAVE SPLASH", "DOUBLE BUBBLE", "DEWDROP", "SHADE", "BERSERK", "WHIRL", "LIGHT RAIN", "MAGIC BLAST", "SOUL PUNCH", "GLACIAL ORBS", "DELUGE", "WYRMFLARE", "STARBOLT", "ROCK SPELL", "TIDAL WAVE", "SEISMIC PULSE", "OBLIVION", "BLIZZARD BEAM", "STARLIGHT", "MAELSTROM"], passives: ["SEASHORE", "BLUBBER", "CALM MIST", "TACTICIAN", "SHORT REST", "RAINBOW AURA", "BRUISER", "LIMIT BREAK", "SUPERCHARGE", "BARRIER", "WARP SPEED", "PROTECTOR", "SLIMY SCALES", "DEF BREAKER"], sprite: "assets/068_s.png" } },
 "069 Solareon": { normal: { houses: ["Fireborn", "Mystic"], moves: ["CLAWS", "FIREBALL", "SCORCH", "PSIONIC", "ENERGY WIPE", "FIRE BREATH", "FAERIE FIRE", "HEAT SHIELD", "TANTRUM", "FIRE TOWER", "ENFLAME", "HEX", "WYRMFLARE", "STARBOLT", "HARMONIZE", "ARCANA", "GRAND AURA", "LUSTER BEAM", "FIRE BEAM", "STARLIGHT", "OBLIVION"], passives: ["SUNFLARE", "MAX BURN", "TACTICIAN", "SMOLDER", "SHORT REST", "RAINBOW AURA", "SUPERCHARGE", "SOUL BLASTER", "MANA GIFT", "BARRIER", "WARP SPEED", "PROTECTOR", "SUNFLARE", "SPELLSHIELD"], stats: { hp: 162, atk: 73, mag: 109, def: 82, res: 88, spd: 87 }, sprite: "assets/069_n.png" }, sparkly: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "WAVE SPLASH", "DOUBLE BUBBLE", "DEWDROP", "SHADE", "BERSERK", "WHIRL", "LIGHT RAIN", "MAGIC BLAST", "SOUL PUNCH", "GLACIAL ORBS", "DELUGE", "WYRMFLARE", "STARBOLT", "ROCK SPELL", "TIDAL WAVE", "SEISMIC PULSE", "OBLIVION", "BLIZZARD BEAM", "STARLIGHT", "MAELSTROM"], passives: ["SEASHORE", "BLUBBER", "CALM MIST", "TACTICIAN", "SHORT REST", "RAINBOW AURA", "BRUISER", "LIMIT BREAK", "SUPERCHARGE", "BARRIER", "WARP SPEED", "PROTECTOR", "SLIMY SCALES", "DEF BREAKER"], sprite: "assets/069_s.png" } },
 "070 Wyrmpool": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["FLARE", "DEWDROP", "WAVE SPLASH", "BITE", "BLOSSOM", "BREATH", "MAGIC BLAST", "LIGHT RAIN", "TIDAL WAVE", "WYRMFLARE", "DELUGE", "WYVERN ASCENT", "MAELSTROM", "TIME TRAVEL", "GLACIAL ORBS", "AETHER HEAL", "HEALING WIND", "DRAGON BEAM", "BLIZZARD BEAM", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "CALM MIST", "GALEFORCE", "FLIGHT", "AUTO FLARE", "DRAGOON SOUL", "DRAGON EYE", "SPELLSHIELD", "CRITICAL EYE"], stats: { hp: 90, atk: 43, mag: 65, def: 44, res: 46, spd: 67 }, sprite: "assets/070_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "HEAL DANCE", "KISS", "PSIONIC", "BLOSSOM", "NULLIFY", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "HEX", "THUNDERCLAP", "BULWARK", "TIME BREAK", "TIME TRAVEL", "HARMONIZE", "AETHER HEAL", "HEALING WIND", "LUSTER BEAM", "DARK SONG", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "WONDER CHIRP", "GALEFORCE", "FLIGHT", "GUARD", "BARRIER", "HEAVY PLATE", "SPELLSHIELD", "CRITICAL EYE"], sprite: "assets/070_s.png" } },
 "071 Wyrmwind": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["FLARE", "DEWDROP", "WAVE SPLASH", "BITE", "BLOSSOM", "BREATH", "MAGIC BLAST", "LIGHT RAIN", "TIDAL WAVE", "WYRMFLARE", "DELUGE", "WYVERN ASCENT", "MAELSTROM", "TIME TRAVEL", "GLACIAL ORBS", "AETHER HEAL", "HEALING WIND", "DRAGON BEAM", "BLIZZARD BEAM", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "CALM MIST", "GALEFORCE", "FLIGHT", "AUTO FLARE", "DRAGOON SOUL", "DRAGON EYE", "SPELLSHIELD", "CRITICAL EYE"], stats: { hp: 118, atk: 51, mag: 83, def: 59, res: 58, spd: 93 }, sprite: "assets/071_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "HEAL DANCE", "KISS", "PSIONIC", "BLOSSOM", "NULLIFY", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "HEX", "THUNDERCLAP", "BULWARK", "TIME BREAK", "TIME TRAVEL", "HARMONIZE", "AETHER HEAL", "HEALING WIND", "LUSTER BEAM", "DARK SONG", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "WONDER CHIRP", "GALEFORCE", "FLIGHT", "GUARD", "BARRIER", "HEAVY PLATE", "SPELLSHIELD", "CRITICAL EYE"], sprite: "assets/071_s.png" } },
 "072 Glaedria": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["FLARE", "DEWDROP", "WAVE SPLASH", "BITE", "BLOSSOM", "BREATH", "MAGIC BLAST", "LIGHT RAIN", "TIDAL WAVE", "WYRMFLARE", "DELUGE", "WYVERN ASCENT", "MAELSTROM", "TIME TRAVEL", "GLACIAL ORBS", "AETHER HEAL", "HEALING WIND", "DRAGON BEAM", "BLIZZARD BEAM", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "CALM MIST", "GALEFORCE", "FLIGHT", "AUTO FLARE", "DRAGOON SOUL", "DRAGON EYE", "SPELLSHIELD", "CRITICAL EYE"], stats: { hp: 154, atk: 76, mag: 103, def: 79, res: 74, spd: 109 }, sprite: "assets/072_n.png" }, sparkly: { houses: ["Ironclad", "Mystic"], moves: ["GRIND", "HEAL DANCE", "KISS", "PSIONIC", "BLOSSOM", "NULLIFY", "MAGIC BLAST", "FAERIE FIRE", "ARCANA", "HEX", "THUNDERCLAP", "BULWARK", "TIME BREAK", "TIME TRAVEL", "HARMONIZE", "AETHER HEAL", "HEALING WIND", "LUSTER BEAM", "DARK SONG", "LIGHT SONG", "STARLIGHT"], passives: ["WARP SPEED", "LEVIATHAN", "APEX MON", "RAINBOW AURA", "MANA GIFT", "CLERIC", "WONDER CHIRP", "GALEFORCE", "FLIGHT", "GUARD", "BARRIER", "HEAVY PLATE", "SPELLSHIELD", "CRITICAL EYE"], sprite: "assets/072_s.png" } },
 "073 Snok": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["NIBBLE", "MURK", "BITE", "KISS", "FIRE BREATH", "TAIL SLAM", "POISON BITE", "CHOMP", "WYVERN ASCENT", "NIGHTMARE", "LICK", "DRACO BITE", "SPIKY TAIL", "HEX", "SHADOW AXE", "AETHER HEAL", "JUGGERNAUT", "OBLIVION", "DARK CHOMP", "DARK SONG", "WILDGROWTH"], passives: ["TOXIC BODY", "ANIMATED", "BIG HEART", "SLUDGE", "RANDOM POISON", "DARK HARVEST", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "RANDOM POISON", "PHANTOM", "APEX MON"], stats: { hp: 80, atk: 54, mag: 55, def: 48, res: 50, spd: 66 }, sprite: "assets/073_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["NIBBLE", "TORRENT", "BITE", "FLARE", "FIRE BREATH", "TAIL SLAM", "AQUALUNG", "CHOMP", "WYVERN ASCENT", "AQUA LANCE", "LICK", "DRACO BITE", "SPIKY TAIL", "WYRMFLARE", "FROST PUNCH", "GLACIAL ORBS", "JUGGERNAUT", "MAELSTROM", "BLIZZARD LANCE", "DRAGON BEAM", "WILDGROWTH"], passives: ["BLUBBER", "ANIMATED", "BIG HEART", "SLUDGE", "CALM MIST", "SLIMY SCALES", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "SEASHORE", "DRAGOON SOUL", "APEX MON"], sprite: "assets/073_s.png" } },
 "074 Lunaconda": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["NIBBLE", "MURK", "BITE", "KISS", "FIRE BREATH", "TAIL SLAM", "POISON BITE", "CHOMP", "WYVERN ASCENT", "NIGHTMARE", "LICK", "DRACO BITE", "SPIKY TAIL", "HEX", "SHADOW AXE", "AETHER HEAL", "JUGGERNAUT", "OBLIVION", "DARK CHOMP", "DARK SONG", "WILDGROWTH"], passives: ["TOXIC BODY", "ANIMATED", "BIG HEART", "SLUDGE", "RANDOM POISON", "DARK HARVEST", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "RANDOM POISON", "PHANTOM", "APEX MON"], stats: { hp: 109, atk: 70, mag: 75, def: 60, res: 68, spd: 82 }, sprite: "assets/074_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["NIBBLE", "TORRENT", "BITE", "FLARE", "FIRE BREATH", "TAIL SLAM", "AQUALUNG", "CHOMP", "WYVERN ASCENT", "AQUA LANCE", "LICK", "DRACO BITE", "SPIKY TAIL", "WYRMFLARE", "FROST PUNCH", "GLACIAL ORBS", "JUGGERNAUT", "MAELSTROM", "BLIZZARD LANCE", "DRAGON BEAM", "WILDGROWTH"], passives: ["BLUBBER", "ANIMATED", "BIG HEART", "SLUDGE", "CALM MIST", "SLIMY SCALES", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "SEASHORE", "DRAGOON SOUL", "APEX MON"], sprite: "assets/074_s.png" } },
 "075 Cobraclysm": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["NIBBLE", "MURK", "BITE", "KISS", "FIRE BREATH", "TAIL SLAM", "POISON BITE", "CHOMP", "WYVERN ASCENT", "NIGHTMARE", "LICK", "DRACO BITE", "SPIKY TAIL", "HEX", "SHADOW AXE", "AETHER HEAL", "JUGGERNAUT", "OBLIVION", "DARK CHOMP", "DARK SONG", "WILDGROWTH"], passives: ["TOXIC BODY", "ANIMATED", "BIG HEART", "SLUDGE", "RANDOM POISON", "DARK HARVEST", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "RANDOM POISON", "PHANTOM", "APEX MON"], stats: { hp: 133, atk: 93, mag: 99, def: 79, res: 86, spd: 108 }, sprite: "assets/075_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["NIBBLE", "TORRENT", "BITE", "FLARE", "FIRE BREATH", "TAIL SLAM", "AQUALUNG", "CHOMP", "WYVERN ASCENT", "AQUA LANCE", "LICK", "DRACO BITE", "SPIKY TAIL", "WYRMFLARE", "FROST PUNCH", "GLACIAL ORBS", "JUGGERNAUT", "MAELSTROM", "BLIZZARD LANCE", "DRAGON BEAM", "WILDGROWTH"], passives: ["BLUBBER", "ANIMATED", "BIG HEART", "SLUDGE", "CALM MIST", "SLIMY SCALES", "MAX POISON", "TAIL THRASHER", "CRITICAL EYE", "REGEN SCALES", "SHORT REST", "SEASHORE", "DRAGOON SOUL", "APEX MON"], sprite: "assets/075_s.png" } },
 "076 Poppeep": { normal: { houses: ["Mystic", "Whimsical"], moves: ["WINGS", "MAGIC SONG", "BOLT", "DANCE", "STARBOLT", "POCO SONG", "GLITTER", "MAGIC BLAST", "NULLIFY", "THUNDERCLAP", "WYRMFLARE", "ARCANA", "HARMONIZE", "TIME TRAVEL", "HEX", "LIGHT SHIELD", "DARK SONG", "LIGHT SONG", "STARLIGHT", "LUSTER BEAM", "FIRE BEAM"], passives: ["WONDER CHIRP", "RAINBOW AURA", "SONGBIRD", "SHORT REST", "MANA GIFT", "AUTO BOLT", "FLIGHT", "RAINBOW AURA", "TACTICIAN", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "SUPERCHARGE", "SPELLSHIELD"], stats: { hp: 95, atk: 39, mag: 63, def: 49, res: 55, spd: 56 }, sprite: "assets/076_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["WINGS", "SHADE", "METEOR", "SHADOW", "WAVE SPLASH", "BERSERK", "GHOST BREATH", "STARBOLT", "POCO SONG", "ARCANA", "WYRMFLARE", "ROCK SPELL", "SOUL PUNCH", "MAELSTROM", "JUGGERNAUT", "LEAF BEAM", "SEISMIC PULSE", "BLIZZARD BEAM", "OBLIVION", "DARK SONG", "DOOMSDAY"], passives: ["BRUISER", "SLUGGER", "GHOSTLY", "SHORT REST", "DEF BREAKER", "VENOMOUS", "TACTICIAN", "FLIGHT", "RANDOM POISON", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "PHANTOM", "SLUGGER"], sprite: "assets/076_s.png" } },
 "077 Faequill": { normal: { houses: ["Mystic", "Whimsical"], moves: ["WINGS", "MAGIC SONG", "BOLT", "DANCE", "STARBOLT", "POCO SONG", "GLITTER", "MAGIC BLAST", "NULLIFY", "THUNDERCLAP", "WYRMFLARE", "ARCANA", "HARMONIZE", "TIME TRAVEL", "HEX", "LIGHT SHIELD", "DARK SONG", "LIGHT SONG", "STARLIGHT", "LUSTER BEAM", "FIRE BEAM"], passives: ["WONDER CHIRP", "RAINBOW AURA", "SONGBIRD", "SHORT REST", "MANA GIFT", "AUTO BOLT", "FLIGHT", "RAINBOW AURA", "TACTICIAN", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "SUPERCHARGE", "SPELLSHIELD"], stats: { hp: 115, atk: 54, mag: 87, def: 57, res: 76, spd: 75 }, sprite: "assets/077_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["WINGS", "SHADE", "METEOR", "SHADOW", "WAVE SPLASH", "BERSERK", "GHOST BREATH", "STARBOLT", "POCO SONG", "ARCANA", "WYRMFLARE", "ROCK SPELL", "SOUL PUNCH", "MAELSTROM", "JUGGERNAUT", "LEAF BEAM", "SEISMIC PULSE", "BLIZZARD BEAM", "OBLIVION", "DARK SONG", "DOOMSDAY"], passives: ["BRUISER", "SLUGGER", "GHOSTLY", "SHORT REST", "DEF BREAKER", "VENOMOUS", "TACTICIAN", "FLIGHT", "RANDOM POISON", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "PHANTOM", "SLUGGER"], sprite: "assets/077_s.png" } },
 "078 Pocobo": { normal: { houses: ["Mystic", "Whimsical"], moves: ["WINGS", "MAGIC SONG", "BOLT", "DANCE", "STARBOLT", "POCO SONG", "GLITTER", "MAGIC BLAST", "NULLIFY", "THUNDERCLAP", "WYRMFLARE", "ARCANA", "HARMONIZE", "TIME TRAVEL", "HEX", "LIGHT SHIELD", "DARK SONG", "LIGHT SONG", "STARLIGHT", "LUSTER BEAM", "FIRE BEAM"], passives: ["WONDER CHIRP", "RAINBOW AURA", "SONGBIRD", "SHORT REST", "MANA GIFT", "AUTO BOLT", "FLIGHT", "RAINBOW AURA", "TACTICIAN", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "SUPERCHARGE", "SPELLSHIELD"], stats: { hp: 152, atk: 63, mag: 113, def: 84, res: 102, spd: 93 }, sprite: "assets/078_n.png" }, sparkly: { houses: ["Brawler", "Nightwatch"], moves: ["WINGS", "SHADE", "METEOR", "SHADOW", "WAVE SPLASH", "BERSERK", "GHOST BREATH", "STARBOLT", "POCO SONG", "ARCANA", "WYRMFLARE", "ROCK SPELL", "SOUL PUNCH", "MAELSTROM", "JUGGERNAUT", "LEAF BEAM", "SEISMIC PULSE", "BLIZZARD BEAM", "OBLIVION", "DARK SONG", "DOOMSDAY"], passives: ["BRUISER", "SLUGGER", "GHOSTLY", "SHORT REST", "DEF BREAKER", "VENOMOUS", "TACTICIAN", "FLIGHT", "RANDOM POISON", "GALEFORCE", "HEALING GROVE", "CRITICAL EYE", "PHANTOM", "SLUGGER"], sprite: "assets/078_s.png" } },
 "079 Gardslug": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["GRIND", "GUARD UP", "PETAL", "ROOT", "SPORES", "SHIELD BASH", "THWACK", "HAMMER", "FORTIFY", "BULWARK", "SHRAPNEL", "JUGGERNAUT", "ENDLESS VINES", "WOODLAND STEP", "LEAF STORM", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "CACTUS BASH", "WILDGROWTH", "TITAN BASH"], passives: ["EXOSKELETON", "SAPROLING", "STALWART", "TANK", "STEEL SKIN", "SLUDGE", "METALSMITH", "OVERGUARD", "HEAVY PLATE", "REGROWTH", "BIG HEART", "WILD HEART", "STINKY", "MORE SPORE"], stats: { hp: 107, atk: 52, mag: 44, def: 63, res: 63, spd: 30 }, sprite: "assets/079_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "ZAP", "STAR", "STARBOLT", "DAYDREAM", "DAZZLE", "TANTRUM", "BERSERK", "LIGHT SHIELD", "SOUL PUNCH", "JUGGERNAUT", "ZAP TACKLE", "THUNDERCLAP", "ROCK SPELL", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "LIGHT CANNON", "STARLIGHT", "RECKLESS PUNCH"], passives: ["BRUISER", "ROCK ARMOR", "STALWART", "LIMIT BREAK", "DEF BREAKER", "RAINBOW AURA", "HEAVY PUNCHER", "SLUGGER", "BERSERKER", "SUPERCHARGE", "BIG HEART", "WILD HEART", "STINKY", "FLASHBANG"], sprite: "assets/079_s.png" } },
 "080 Cadeetle": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["GRIND", "GUARD UP", "PETAL", "ROOT", "SPORES", "SHIELD BASH", "THWACK", "HAMMER", "FORTIFY", "BULWARK", "SHRAPNEL", "JUGGERNAUT", "ENDLESS VINES", "WOODLAND STEP", "LEAF STORM", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "CACTUS BASH", "WILDGROWTH", "TITAN BASH"], passives: ["EXOSKELETON", "SAPROLING", "STALWART", "TANK", "STEEL SKIN", "SLUDGE", "METALSMITH", "OVERGUARD", "HEAVY PLATE", "REGROWTH", "BIG HEART", "WILD HEART", "STINKY", "MORE SPORE"], stats: { hp: 141, atk: 69, mag: 58, def: 83, res: 80, spd: 36 }, sprite: "assets/080_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "ZAP", "STAR", "STARBOLT", "DAYDREAM", "DAZZLE", "TANTRUM", "BERSERK", "LIGHT SHIELD", "SOUL PUNCH", "JUGGERNAUT", "ZAP TACKLE", "THUNDERCLAP", "ROCK SPELL", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "LIGHT CANNON", "STARLIGHT", "RECKLESS PUNCH"], passives: ["BRUISER", "ROCK ARMOR", "STALWART", "LIMIT BREAK", "DEF BREAKER", "RAINBOW AURA", "HEAVY PUNCHER", "SLUGGER", "BERSERKER", "SUPERCHARGE", "BIG HEART", "WILD HEART", "STINKY", "FLASHBANG"], sprite: "assets/080_s.png" } },
 "081 Bugbastion": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["GRIND", "GUARD UP", "PETAL", "ROOT", "SPORES", "SHIELD BASH", "THWACK", "HAMMER", "FORTIFY", "BULWARK", "SHRAPNEL", "JUGGERNAUT", "ENDLESS VINES", "WOODLAND STEP", "LEAF STORM", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "CACTUS BASH", "WILDGROWTH", "TITAN BASH"], passives: ["EXOSKELETON", "SAPROLING", "STALWART", "TANK", "STEEL SKIN", "SLUDGE", "METALSMITH", "OVERGUARD", "HEAVY PLATE", "REGROWTH", "BIG HEART", "WILD HEART", "STINKY", "MORE SPORE"], stats: { hp: 181, atk: 87, mag: 78, def: 107, res: 108, spd: 46 }, sprite: "assets/081_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "ZAP", "STAR", "STARBOLT", "DAYDREAM", "DAZZLE", "TANTRUM", "BERSERK", "LIGHT SHIELD", "SOUL PUNCH", "JUGGERNAUT", "ZAP TACKLE", "THUNDERCLAP", "ROCK SPELL", "BOULDER BREAK", "RADIANCE", "TERRA CRUSH", "LIGHT CANNON", "STARLIGHT", "RECKLESS PUNCH"], passives: ["BRUISER", "ROCK ARMOR", "STALWART", "LIMIT BREAK", "DEF BREAKER", "RAINBOW AURA", "HEAVY PUNCHER", "SLUGGER", "BERSERKER", "SUPERCHARGE", "BIG HEART", "WILD HEART", "STINKY", "FLASHBANG"], sprite: "assets/081_s.png" } },
 "082 Squito": { normal: { houses: ["Nightwatch", "Overgrowth"], moves: ["STAB", "BLOSSOM", "SPORES", "MURK", "BOLT", "POISON CLOUD", "SCATHE", "BLOSSOM", "WOODLAND STEP", "LEAF STORM", "EXPUNGE", "NECTAR DRAIN", "HEX", "NIGHTMARE", "WILD WIND", "NEEDLE LANCE", "BLIZZARD LANCE", "WILDGROWTH", "LEAF BEAM", "OBLIVION", "DARK SONG"], passives: ["RANDOM POISON", "MORE SPORE", "REGROWTH", "MORE SPORE", "FLIGHT", "MAX POISON", "MAX POISON", "EXOSKELETON", "BERSERKER", "FLASHBANG", "ANIMATED", "VENOMOUS", "RANDOM POISON", "STINKY"], stats: { hp: 85, atk: 55, mag: 60, def: 37, res: 51, spd: 68 }, sprite: "assets/082_n.png" }, sparkly: { houses: ["Atlantian", "Fireborn"], moves: ["STAB", "LIGHT RAIN", "WILDFIRE", "TORRENT", "BOLT", "SKY CANNON", "SCATHE", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "EXPUNGE", "ZAP TACKLE", "HEX", "AQUA LANCE", "FIRE TOWER", "NEEDLE LANCE", "BLIZZARD LANCE", "FIRE BEAM", "VOLCANO", "MAELSTROM", "DARK SONG"], passives: ["CALM MIST", "VICIOUS", "SEASHORE", "MAX BURN", "FLIGHT", "BLUBBER", "SMOLDER", "EXOSKELETON", "BERSERKER", "DRENCH", "ANIMATED", "HOT WATER", "HOT HEAD", "STINKY"], sprite: "assets/082_s.png" } },
 "083 Mossquito": { normal: { houses: ["Nightwatch", "Overgrowth"], moves: ["STAB", "BLOSSOM", "SPORES", "MURK", "BOLT", "POISON CLOUD", "SCATHE", "BLOSSOM", "WOODLAND STEP", "LEAF STORM", "EXPUNGE", "NECTAR DRAIN", "HEX", "NIGHTMARE", "WILD WIND", "NEEDLE LANCE", "BLIZZARD LANCE", "WILDGROWTH", "LEAF BEAM", "OBLIVION", "DARK SONG"], passives: ["RANDOM POISON", "MORE SPORE", "REGROWTH", "MORE SPORE", "FLIGHT", "MAX POISON", "MAX POISON", "EXOSKELETON", "BERSERKER", "FLASHBANG", "ANIMATED", "VENOMOUS", "RANDOM POISON", "STINKY"], stats: { hp: 118, atk: 68, mag: 79, def: 49, res: 65, spd: 83 }, sprite: "assets/083_n.png" }, sparkly: { houses: ["Atlantian", "Fireborn"], moves: ["STAB", "LIGHT RAIN", "WILDFIRE", "TORRENT", "BOLT", "SKY CANNON", "SCATHE", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "EXPUNGE", "ZAP TACKLE", "HEX", "AQUA LANCE", "FIRE TOWER", "NEEDLE LANCE", "BLIZZARD LANCE", "FIRE BEAM", "VOLCANO", "MAELSTROM", "DARK SONG"], passives: ["CALM MIST", "VICIOUS", "SEASHORE", "MAX BURN", "FLIGHT", "BLUBBER", "SMOLDER", "EXOSKELETON", "BERSERKER", "DRENCH", "ANIMATED", "HOT WATER", "HOT HEAD", "STINKY"], sprite: "assets/083_s.png" } },
 "084 Venomite": { normal: { houses: ["Nightwatch", "Overgrowth"], moves: ["STAB", "BLOSSOM", "SPORES", "MURK", "BOLT", "POISON CLOUD", "SCATHE", "BLOSSOM", "WOODLAND STEP", "LEAF STORM", "EXPUNGE", "NECTAR DRAIN", "HEX", "NIGHTMARE", "WILD WIND", "NEEDLE LANCE", "BLIZZARD LANCE", "WILDGROWTH", "LEAF BEAM", "OBLIVION", "DARK SONG"], passives: ["RANDOM POISON", "MORE SPORE", "REGROWTH", "MORE SPORE", "FLIGHT", "MAX POISON", "MAX POISON", "EXOSKELETON", "BERSERKER", "FLASHBANG", "ANIMATED", "VENOMOUS", "RANDOM POISON", "STINKY"], stats: { hp: 137, atk: 90, mag: 109, def: 65, res: 83, spd: 117 }, sprite: "assets/084_n.png" }, sparkly: { houses: ["Atlantian", "Fireborn"], moves: ["STAB", "LIGHT RAIN", "WILDFIRE", "TORRENT", "BOLT", "SKY CANNON", "SCATHE", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "EXPUNGE", "ZAP TACKLE", "HEX", "AQUA LANCE", "FIRE TOWER", "NEEDLE LANCE", "BLIZZARD LANCE", "FIRE BEAM", "VOLCANO", "MAELSTROM", "DARK SONG"], passives: ["CALM MIST", "VICIOUS", "SEASHORE", "MAX BURN", "FLIGHT", "BLUBBER", "SMOLDER", "EXOSKELETON", "BERSERKER", "DRENCH", "ANIMATED", "HOT WATER", "HOT HEAD", "STINKY"], sprite: "assets/084_s.png" } },
 "085 Polly": { normal: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "DEWDROP", "PUMMEL", "TORRENT", "STAR", "SKY CANNON", "QUAKE", "BIG BRAWL", "THUNDERCLAP", "AQUA LANCE", "LIGHT SHIELD", "GLACIAL ORBS", "METAL BALL", "BOULDER BREAK", "JUGGERNAUT", "WILD WIND", "LIGHT CANNON", "TERRA CRUSH", "OBLIVION", "BLIZZARD LANCE", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "BRUISER", "SEASHORE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "DEF BREAKER", "SHORT REST", "GALEFORCE"], stats: { hp: 88, atk: 65, mag: 48, def: 50, res: 51, spd: 62 }, sprite: "assets/085_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["CLAWS", "DANCE", "SHARDS", "ZAP", "STAR", "QUADRA LANCE", "DAZZLE", "HAMMER", "SHOCK PUNCH", "LIGHT SHIELD", "ZAP TACKLE", "BULWARK", "RAZOR", "SKEWER", "LICK", "DISARM", "LIGHT CANNON", "RADIANCE", "TITAN BASH", "CLOBBER", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "GUARD", "SUPERCHARGE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "TANK", "SHORT REST", "GALEFORCE"], sprite: "assets/085_s.png" } },
 "086 Cluccaneer": { normal: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "DEWDROP", "PUMMEL", "TORRENT", "STAR", "SKY CANNON", "QUAKE", "BIG BRAWL", "THUNDERCLAP", "AQUA LANCE", "LIGHT SHIELD", "GLACIAL ORBS", "METAL BALL", "BOULDER BREAK", "JUGGERNAUT", "WILD WIND", "LIGHT CANNON", "TERRA CRUSH", "OBLIVION", "BLIZZARD LANCE", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "BRUISER", "SEASHORE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "DEF BREAKER", "SHORT REST", "GALEFORCE"], stats: { hp: 114, atk: 89, mag: 59, def: 62, res: 66, spd: 77 }, sprite: "assets/086_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["CLAWS", "DANCE", "SHARDS", "ZAP", "STAR", "QUADRA LANCE", "DAZZLE", "HAMMER", "SHOCK PUNCH", "LIGHT SHIELD", "ZAP TACKLE", "BULWARK", "RAZOR", "SKEWER", "LICK", "DISARM", "LIGHT CANNON", "RADIANCE", "TITAN BASH", "CLOBBER", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "GUARD", "SUPERCHARGE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "TANK", "SHORT REST", "GALEFORCE"], sprite: "assets/086_s.png" } },
 "087 Beakbeard": { normal: { houses: ["Atlantian", "Brawler"], moves: ["CLAWS", "DEWDROP", "PUMMEL", "TORRENT", "STAR", "SKY CANNON", "QUAKE", "BIG BRAWL", "THUNDERCLAP", "AQUA LANCE", "LIGHT SHIELD", "GLACIAL ORBS", "METAL BALL", "BOULDER BREAK", "JUGGERNAUT", "WILD WIND", "LIGHT CANNON", "TERRA CRUSH", "OBLIVION", "BLIZZARD LANCE", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "BRUISER", "SEASHORE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "DEF BREAKER", "SHORT REST", "GALEFORCE"], stats: { hp: 147, atk: 111, mag: 75, def: 82, res: 86, spd: 104 }, sprite: "assets/087_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["CLAWS", "DANCE", "SHARDS", "ZAP", "STAR", "QUADRA LANCE", "DAZZLE", "HAMMER", "SHOCK PUNCH", "LIGHT SHIELD", "ZAP TACKLE", "BULWARK", "RAZOR", "SKEWER", "LICK", "DISARM", "LIGHT CANNON", "RADIANCE", "TITAN BASH", "CLOBBER", "STEEL BLADE"], passives: ["CRITICAL EYE", "TACTICIAN", "WILD HEART", "WARP SPEED", "SCOUNDREL", "RAINBOW AURA", "GUARD", "SUPERCHARGE", "CANNONEER", "CLOUD SEED", "QUICK SHIELD", "TANK", "SHORT REST", "GALEFORCE"], sprite: "assets/087_s.png" } },
 "088 Dracobull": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["BONK", "SCORCH", "BITE", "FLARE", "PUMMEL", "CHOMP", "BLAZE BLAST", "TALONS", "POISON BITE", "HORN", "INFERNO PUNCH", "DRACO BITE", "BOULDER BREAK", "FIERY HORNS", "WYVERN ASCENT", "JUGGERNAUT", "CLOBBER", "CRUSHING JAWS", "TITAN BASH", "VOLCANO", "ERUPTION"], passives: ["BERSERKER", "SLUGGER", "SMOLDER", "SUNFLARE", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "HOT HEAD", "FIRE TALONS", "SHARP TEETH", "DRAGON EYE", "QUICK SHIELD", "WILD HEART"], stats: { hp: 103, atk: 53, mag: 44, def: 63, res: 55, spd: 38 }, sprite: "assets/088_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["BONK", "ROOT", "KISS", "PSIONIC", "PUMMEL", "MAGIC BLAST", "VINE SLASH", "TALONS", "POISON BITE", "HORN", "WILD WIND", "HEX", "BOULDER BREAK", "ENDLESS VINES", "WOODLAND STEP", "JUGGERNAUT", "CLOBBER", "LUSTER BEAM", "TITAN BASH", "CACTUS BASH", "TERRA CRUSH"], passives: ["BERSERKER", "SLUGGER", "REGROWTH", "SPELLSHIELD", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "SAPROLING", "MAX POISON", "SOUL BLASTER", "RES BREAKER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/088_s.png" } },
 "089 Dracohorn": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["BONK", "SCORCH", "BITE", "FLARE", "PUMMEL", "CHOMP", "BLAZE BLAST", "TALONS", "POISON BITE", "HORN", "INFERNO PUNCH", "DRACO BITE", "BOULDER BREAK", "FIERY HORNS", "WYVERN ASCENT", "JUGGERNAUT", "CLOBBER", "CRUSHING JAWS", "TITAN BASH", "VOLCANO", "ERUPTION"], passives: ["BERSERKER", "SLUGGER", "SMOLDER", "SUNFLARE", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "HOT HEAD", "FIRE TALONS", "SHARP TEETH", "DRAGON EYE", "QUICK SHIELD", "WILD HEART"], stats: { hp: 135, atk: 71, mag: 57, def: 81, res: 71, spd: 51 }, sprite: "assets/089_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["BONK", "ROOT", "KISS", "PSIONIC", "PUMMEL", "MAGIC BLAST", "VINE SLASH", "TALONS", "POISON BITE", "HORN", "WILD WIND", "HEX", "BOULDER BREAK", "ENDLESS VINES", "WOODLAND STEP", "JUGGERNAUT", "CLOBBER", "LUSTER BEAM", "TITAN BASH", "CACTUS BASH", "TERRA CRUSH"], passives: ["BERSERKER", "SLUGGER", "REGROWTH", "SPELLSHIELD", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "SAPROLING", "MAX POISON", "SOUL BLASTER", "RES BREAKER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/089_s.png" } },
 "090 Bullzerker": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["BONK", "SCORCH", "BITE", "FLARE", "PUMMEL", "CHOMP", "BLAZE BLAST", "TALONS", "POISON BITE", "HORN", "INFERNO PUNCH", "DRACO BITE", "BOULDER BREAK", "FIERY HORNS", "WYVERN ASCENT", "JUGGERNAUT", "CLOBBER", "CRUSHING JAWS", "TITAN BASH", "VOLCANO", "ERUPTION"], passives: ["BERSERKER", "SLUGGER", "SMOLDER", "SUNFLARE", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "HOT HEAD", "FIRE TALONS", "SHARP TEETH", "DRAGON EYE", "QUICK SHIELD", "WILD HEART"], stats: { hp: 175, atk: 91, mag: 79, def: 107, res: 93, spd: 60 }, sprite: "assets/090_n.png" }, sparkly: { houses: ["Mystic", "Overgrowth"], moves: ["BONK", "ROOT", "KISS", "PSIONIC", "PUMMEL", "MAGIC BLAST", "VINE SLASH", "TALONS", "POISON BITE", "HORN", "WILD WIND", "HEX", "BOULDER BREAK", "ENDLESS VINES", "WOODLAND STEP", "JUGGERNAUT", "CLOBBER", "LUSTER BEAM", "TITAN BASH", "CACTUS BASH", "TERRA CRUSH"], passives: ["BERSERKER", "SLUGGER", "REGROWTH", "SPELLSHIELD", "ANIMATED", "TACTICIAN", "VICIOUS", "WARP SPEED", "SAPROLING", "MAX POISON", "SOUL BLASTER", "RES BREAKER", "QUICK SHIELD", "WILD HEART"], sprite: "assets/090_s.png" } },
 "091 Gillywatt": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["DEWDROP", "BOLT", "BITE", "TORRENT", "WHIRL", "AQUALUNG", "STARBOLT", "DAZZLE", "POISON BITE", "DELUGE", "TIDAL WAVE", "ZAP TACKLE", "AQUA LANCE", "THUNDERCLAP", "DRACO BITE", "BOULDER BREAK", "BLIZZARD LANCE", "CRUSHING JAWS", "MAELSTROM", "RADIANCE", "LIGHT CANNON"], passives: ["ELECTRIFY", "SLIMY SCALES", "BLUBBER", "FLASHBANG", "SEASHORE", "SUPERCHARGE", "AUTO BOLT", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "FLASHBANG", "CHUBBY", "SHARP TEETH"], stats: { hp: 97, atk: 50, mag: 62, def: 46, res: 53, spd: 59 }, sprite: "assets/091_n.png" }, sparkly: { houses: ["Mystic", "Nightwatch"], moves: ["HEAL DANCE", "BITE", "PSIONIC", "MURK", "POISON CLOUD", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "POISON BITE", "SHADOW AXE", "TIME BREAK", "HEX", "NIGHTMARE", "ARCANA", "DRACO BITE", "BOULDER BREAK", "DARK CHOMP", "CRUSHING JAWS", "OBLIVION", "GRAND AURA", "LUSTER BEAM"], passives: ["GHOSTLY", "PHANTOM", "CURSED", "VENOMOUS", "RANDOM POISON", "SPELLSHIELD", "SOUL BLASTER", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "MANA GIFT", "CHUBBY", "SHARP TEETH"], sprite: "assets/091_s.png" } },
 "092 Gulpawatt": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["DEWDROP", "BOLT", "BITE", "TORRENT", "WHIRL", "AQUALUNG", "STARBOLT", "DAZZLE", "POISON BITE", "DELUGE", "TIDAL WAVE", "ZAP TACKLE", "AQUA LANCE", "THUNDERCLAP", "DRACO BITE", "BOULDER BREAK", "BLIZZARD LANCE", "CRUSHING JAWS", "MAELSTROM", "RADIANCE", "LIGHT CANNON"], passives: ["ELECTRIFY", "SLIMY SCALES", "BLUBBER", "FLASHBANG", "SEASHORE", "SUPERCHARGE", "AUTO BOLT", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "FLASHBANG", "CHUBBY", "SHARP TEETH"], stats: { hp: 123, atk: 67, mag: 74, def: 61, res: 72, spd: 77 }, sprite: "assets/092_n.png" }, sparkly: { houses: ["Mystic", "Nightwatch"], moves: ["HEAL DANCE", "BITE", "PSIONIC", "MURK", "POISON CLOUD", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "POISON BITE", "SHADOW AXE", "TIME BREAK", "HEX", "NIGHTMARE", "ARCANA", "DRACO BITE", "BOULDER BREAK", "DARK CHOMP", "CRUSHING JAWS", "OBLIVION", "GRAND AURA", "LUSTER BEAM"], passives: ["GHOSTLY", "PHANTOM", "CURSED", "VENOMOUS", "RANDOM POISON", "SPELLSHIELD", "SOUL BLASTER", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "MANA GIFT", "CHUBBY", "SHARP TEETH"], sprite: "assets/092_s.png" } },
 "093 Lanterror": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["DEWDROP", "BOLT", "BITE", "TORRENT", "WHIRL", "AQUALUNG", "STARBOLT", "DAZZLE", "POISON BITE", "DELUGE", "TIDAL WAVE", "ZAP TACKLE", "AQUA LANCE", "THUNDERCLAP", "DRACO BITE", "BOULDER BREAK", "BLIZZARD LANCE", "CRUSHING JAWS", "MAELSTROM", "RADIANCE", "LIGHT CANNON"], passives: ["ELECTRIFY", "SLIMY SCALES", "BLUBBER", "FLASHBANG", "SEASHORE", "SUPERCHARGE", "AUTO BOLT", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "FLASHBANG", "CHUBBY", "SHARP TEETH"], stats: { hp: 167, atk: 88, mag: 98, def: 83, res: 88, spd: 93 }, sprite: "assets/093_n.png" }, sparkly: { houses: ["Mystic", "Nightwatch"], moves: ["HEAL DANCE", "BITE", "PSIONIC", "MURK", "POISON CLOUD", "GHOST BREATH", "FAERIE FIRE", "MAGIC BLAST", "POISON BITE", "SHADOW AXE", "TIME BREAK", "HEX", "NIGHTMARE", "ARCANA", "DRACO BITE", "BOULDER BREAK", "DARK CHOMP", "CRUSHING JAWS", "OBLIVION", "GRAND AURA", "LUSTER BEAM"], passives: ["GHOSTLY", "PHANTOM", "CURSED", "VENOMOUS", "RANDOM POISON", "SPELLSHIELD", "SOUL BLASTER", "BRUISER", "RES BREAKER", "TACTICIAN", "ANIMATED", "MANA GIFT", "CHUBBY", "SHARP TEETH"], sprite: "assets/093_s.png" } },
 "094 Charchunk": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "GUARD UP", "FIREBALL", "SCORCH", "BONK", "HAMMER", "HEAT SHIELD", "FORTIFY", "METAL MAGIC", "BULWARK", "METAL BALL", "ENFLAME", "INFERNO PUNCH", "FIRE TOWER", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "TITAN BASH", "EXPLODE", "SEISMIC PULSE"], passives: ["STEEL SKIN", "TANK", "SMOLDER", "TACTICIAN", "HOT HEAD", "HEAVY PLATE", "EXOSKELETON", "METALSMITH", "MAX BURN", "CRITICAL EYE", "HEAVY PLATE", "OVERGUARD", "HOT ENGINE", "WILD HEART"], stats: { hp: 104, atk: 48, mag: 56, def: 52, res: 60, spd: 48 }, sprite: "assets/094_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "STAR", "ZAP", "BONK", "DAYDREAM", "TANTRUM", "BERSERK", "HARMONIZE", "LIGHT SHIELD", "SOUL PUNCH", "THUNDERCLAP", "ROCK SPELL", "HORN", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "RECKLESS PUNCH", "EXPLODE", "SEISMIC PULSE"], passives: ["DEF BREAKER", "LIMIT BREAK", "RAINBOW AURA", "TACTICIAN", "SUPERCHARGE", "BRUISER", "CLOUD SEED", "HEAVY PUNCHER", "BERSERKER", "CRITICAL EYE", "ROCK ARMOR", "FLASHBANG", "HOT ENGINE", "WILD HEART"], sprite: "assets/094_s.png" } },
 "095 Infernace": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "GUARD UP", "FIREBALL", "SCORCH", "BONK", "HAMMER", "HEAT SHIELD", "FORTIFY", "METAL MAGIC", "BULWARK", "METAL BALL", "ENFLAME", "INFERNO PUNCH", "FIRE TOWER", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "TITAN BASH", "EXPLODE", "SEISMIC PULSE"], passives: ["STEEL SKIN", "TANK", "SMOLDER", "TACTICIAN", "HOT HEAD", "HEAVY PLATE", "EXOSKELETON", "METALSMITH", "MAX BURN", "CRITICAL EYE", "HEAVY PLATE", "OVERGUARD", "HOT ENGINE", "WILD HEART"], stats: { hp: 129, atk: 62, mag: 74, def: 71, res: 78, spd: 62 }, sprite: "assets/095_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "STAR", "ZAP", "BONK", "DAYDREAM", "TANTRUM", "BERSERK", "HARMONIZE", "LIGHT SHIELD", "SOUL PUNCH", "THUNDERCLAP", "ROCK SPELL", "HORN", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "RECKLESS PUNCH", "EXPLODE", "SEISMIC PULSE"], passives: ["DEF BREAKER", "LIMIT BREAK", "RAINBOW AURA", "TACTICIAN", "SUPERCHARGE", "BRUISER", "CLOUD SEED", "HEAVY PUNCHER", "BERSERKER", "CRITICAL EYE", "ROCK ARMOR", "FLASHBANG", "HOT ENGINE", "WILD HEART"], sprite: "assets/095_s.png" } },
 "096 Hadrion": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "GUARD UP", "FIREBALL", "SCORCH", "BONK", "HAMMER", "HEAT SHIELD", "FORTIFY", "METAL MAGIC", "BULWARK", "METAL BALL", "ENFLAME", "INFERNO PUNCH", "FIRE TOWER", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "TITAN BASH", "EXPLODE", "SEISMIC PULSE"], passives: ["STEEL SKIN", "TANK", "SMOLDER", "TACTICIAN", "HOT HEAD", "HEAVY PLATE", "EXOSKELETON", "METALSMITH", "MAX BURN", "CRITICAL EYE", "HEAVY PLATE", "OVERGUARD", "HOT ENGINE", "WILD HEART"], stats: { hp: 165, atk: 91, mag: 97, def: 85, res: 101, spd: 80 }, sprite: "assets/096_n.png" }, sparkly: { houses: ["Brawler", "Whimsical"], moves: ["UPPERCUT", "DANCE", "STAR", "ZAP", "BONK", "DAYDREAM", "TANTRUM", "BERSERK", "HARMONIZE", "LIGHT SHIELD", "SOUL PUNCH", "THUNDERCLAP", "ROCK SPELL", "HORN", "ZAP TACKLE", "BOULDER BREAK", "JUGGERNAUT", "TERRA CRUSH", "RECKLESS PUNCH", "EXPLODE", "SEISMIC PULSE"], passives: ["DEF BREAKER", "LIMIT BREAK", "RAINBOW AURA", "TACTICIAN", "SUPERCHARGE", "BRUISER", "CLOUD SEED", "HEAVY PUNCHER", "BERSERKER", "CRITICAL EYE", "ROCK ARMOR", "FLASHBANG", "HOT ENGINE", "WILD HEART"], sprite: "assets/096_s.png" } },
 "097 Dumblo": { normal: { houses: ["Brawler", "Mystic"], moves: ["BONK", "KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "MAGIC BLAST", "QUAKE", "NULLIFY", "SOUL PUNCH", "ROCK SPELL", "AETHER HEAL", "TIME TRAVEL", "LIGHT SONG", "MIRROR BURST", "BOULDER BREAK", "HARMONIZE", "SEISMIC PULSE", "DARK SONG", "LUSTER BEAM", "GRAND AURA", "RADIANCE"], passives: ["MANA GIFT", "BIG HEART", "SONGBIRD", "CLERIC", "ROCK ARMOR", "WONDER CHIRP", "RES BREAKER", "CALM MIST", "TACTICIAN", "CHUBBY", "SPELLSHIELD", "BRUISER", "LAST STAND", "LONG REST"], stats: { hp: 105, atk: 35, mag: 58, def: 56, res: 60, spd: 44 }, sprite: "assets/097_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["BONK", "GRIND", "DEWDROP", "WAVE SPLASH", "FORTIFY", "WHIRL", "METAL MAGIC", "DOUBLE BUBBLE", "DELUGE", "TIDAL WAVE", "BULWARK", "GLACIAL ORBS", "SHRAPNEL", "OBLIVION", "DOOMSDAY", "METAL BALL", "MAELSTROM", "SEISMIC PULSE", "BLIZZARD BEAM", "STARLIGHT", "RADIANCE"], passives: ["GUARD", "BIG HEART", "DRENCH", "TANK", "BLUBBER", "BARRIER", "STEEL SKIN", "CALM MIST", "TACTICIAN", "CHUBBY", "QUICK SHIELD", "SEASHORE", "LAST STAND", "LONG REST"], sprite: "assets/097_s.png" } },
 "098 Driftusk": { normal: { houses: ["Brawler", "Mystic"], moves: ["BONK", "KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "MAGIC BLAST", "QUAKE", "NULLIFY", "SOUL PUNCH", "ROCK SPELL", "AETHER HEAL", "TIME TRAVEL", "LIGHT SONG", "MIRROR BURST", "BOULDER BREAK", "HARMONIZE", "SEISMIC PULSE", "DARK SONG", "LUSTER BEAM", "GRAND AURA", "RADIANCE"], passives: ["MANA GIFT", "BIG HEART", "SONGBIRD", "CLERIC", "ROCK ARMOR", "WONDER CHIRP", "RES BREAKER", "CALM MIST", "TACTICIAN", "CHUBBY", "SPELLSHIELD", "BRUISER", "LAST STAND", "LONG REST"], stats: { hp: 140, atk: 45, mag: 77, def: 70, res: 80, spd: 53 }, sprite: "assets/098_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["BONK", "GRIND", "DEWDROP", "WAVE SPLASH", "FORTIFY", "WHIRL", "METAL MAGIC", "DOUBLE BUBBLE", "DELUGE", "TIDAL WAVE", "BULWARK", "GLACIAL ORBS", "SHRAPNEL", "OBLIVION", "DOOMSDAY", "METAL BALL", "MAELSTROM", "SEISMIC PULSE", "BLIZZARD BEAM", "STARLIGHT", "RADIANCE"], passives: ["GUARD", "BIG HEART", "DRENCH", "TANK", "BLUBBER", "BARRIER", "STEEL SKIN", "CALM MIST", "TACTICIAN", "CHUBBY", "QUICK SHIELD", "SEASHORE", "LAST STAND", "LONG REST"], sprite: "assets/098_s.png" } },
 "099 Lullaphant": { normal: { houses: ["Brawler", "Mystic"], moves: ["BONK", "KISS", "MAGIC SONG", "PSIONIC", "HEAL DANCE", "MAGIC BLAST", "QUAKE", "NULLIFY", "SOUL PUNCH", "ROCK SPELL", "AETHER HEAL", "TIME TRAVEL", "LIGHT SONG", "MIRROR BURST", "BOULDER BREAK", "HARMONIZE", "SEISMIC PULSE", "DARK SONG", "LUSTER BEAM", "GRAND AURA", "RADIANCE"], passives: ["MANA GIFT", "BIG HEART", "SONGBIRD", "CLERIC", "ROCK ARMOR", "WONDER CHIRP", "RES BREAKER", "CALM MIST", "TACTICIAN", "CHUBBY", "SPELLSHIELD", "BRUISER", "LAST STAND", "LONG REST"], stats: { hp: 189, atk: 57, mag: 92, def: 91, res: 105, spd: 69 }, sprite: "assets/099_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["BONK", "GRIND", "DEWDROP", "WAVE SPLASH", "FORTIFY", "WHIRL", "METAL MAGIC", "DOUBLE BUBBLE", "DELUGE", "TIDAL WAVE", "BULWARK", "GLACIAL ORBS", "SHRAPNEL", "OBLIVION", "DOOMSDAY", "METAL BALL", "MAELSTROM", "SEISMIC PULSE", "BLIZZARD BEAM", "STARLIGHT", "RADIANCE"], passives: ["GUARD", "BIG HEART", "DRENCH", "TANK", "BLUBBER", "BARRIER", "STEEL SKIN", "CALM MIST", "TACTICIAN", "CHUBBY", "QUICK SHIELD", "SEASHORE", "LAST STAND", "LONG REST"], sprite: "assets/099_s.png" } },
 "100 Helmkin": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "SHADE", "GRIND", "SHADOW", "REND", "GHOST BREATH", "METAL MAGIC", "FORTIFY", "SHADOW AXE", "BULWARK", "NIGHTMARE", "SKEWER", "DOOMSDAY", "METAL BALL", "LEAF STORM", "JUGGERNAUT", "STEEL BLADE", "TITAN BASH", "OBLIVION", "DARK CHOMP", "FIRE BEAM"], passives: ["GUARD", "PHANTOM", "DARK HARVEST", "STEEL SKIN", "BRUISER", "COUNTER STANCE", "OVERGUARD", "CHAOS", "LAST STAND", "GHOSTLY", "SHADOW GIFT", "HEAVY PLATE", "SPELLSHIELD", "MY HERO"], stats: { hp: 97, atk: 52, mag: 56, def: 56, res: 56, spd: 47 }, sprite: "assets/100_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["STAB", "ZAP", "WAVE SPLASH", "DANCE", "SKY CANNON", "GLITTER", "AQUALUNG", "LIGHT RAIN", "FROST PUNCH", "LIGHT SHIELD", "AQUA LANCE", "ZAP TACKLE", "MAELSTROM", "THUNDERCLAP", "TIDAL WAVE", "JUGGERNAUT", "STARLIGHT", "LIGHT CANNON", "BLIZZARD BEAM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["SUPERCHARGE", "SLIMY SCALES", "RAINBOW AURA", "BLUBBER", "BRUISER", "COUNTER STANCE", "CLOUD SEED", "CALM MIST", "LAST STAND", "FLASHBANG", "SEASHORE", "LANCER", "SPELLSHIELD", "MY HERO"], sprite: "assets/100_s.png" } },
 "101 Hollowisp": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "SHADE", "GRIND", "SHADOW", "REND", "GHOST BREATH", "METAL MAGIC", "FORTIFY", "SHADOW AXE", "BULWARK", "NIGHTMARE", "SKEWER", "DOOMSDAY", "METAL BALL", "LEAF STORM", "JUGGERNAUT", "STEEL BLADE", "TITAN BASH", "OBLIVION", "DARK CHOMP", "FIRE BEAM"], passives: ["GUARD", "PHANTOM", "DARK HARVEST", "STEEL SKIN", "BRUISER", "COUNTER STANCE", "OVERGUARD", "CHAOS", "LAST STAND", "GHOSTLY", "SHADOW GIFT", "HEAVY PLATE", "SPELLSHIELD", "MY HERO"], stats: { hp: 117, atk: 72, mag: 74, def: 78, res: 67, spd: 60 }, sprite: "assets/101_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["STAB", "ZAP", "WAVE SPLASH", "DANCE", "SKY CANNON", "GLITTER", "AQUALUNG", "LIGHT RAIN", "FROST PUNCH", "LIGHT SHIELD", "AQUA LANCE", "ZAP TACKLE", "MAELSTROM", "THUNDERCLAP", "TIDAL WAVE", "JUGGERNAUT", "STARLIGHT", "LIGHT CANNON", "BLIZZARD BEAM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["SUPERCHARGE", "SLIMY SCALES", "RAINBOW AURA", "BLUBBER", "BRUISER", "COUNTER STANCE", "CLOUD SEED", "CALM MIST", "LAST STAND", "FLASHBANG", "SEASHORE", "LANCER", "SPELLSHIELD", "MY HERO"], sprite: "assets/101_s.png" } },
 "102 Knightgeist": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "SHADE", "GRIND", "SHADOW", "REND", "GHOST BREATH", "METAL MAGIC", "FORTIFY", "SHADOW AXE", "BULWARK", "NIGHTMARE", "SKEWER", "DOOMSDAY", "METAL BALL", "LEAF STORM", "JUGGERNAUT", "STEEL BLADE", "TITAN BASH", "OBLIVION", "DARK CHOMP", "FIRE BEAM"], passives: ["GUARD", "PHANTOM", "DARK HARVEST", "STEEL SKIN", "BRUISER", "COUNTER STANCE", "OVERGUARD", "CHAOS", "LAST STAND", "GHOSTLY", "SHADOW GIFT", "HEAVY PLATE", "SPELLSHIELD", "MY HERO"], stats: { hp: 150, atk: 93, mag: 96, def: 97, res: 92, spd: 88 }, sprite: "assets/102_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["STAB", "ZAP", "WAVE SPLASH", "DANCE", "SKY CANNON", "GLITTER", "AQUALUNG", "LIGHT RAIN", "FROST PUNCH", "LIGHT SHIELD", "AQUA LANCE", "ZAP TACKLE", "MAELSTROM", "THUNDERCLAP", "TIDAL WAVE", "JUGGERNAUT", "STARLIGHT", "LIGHT CANNON", "BLIZZARD BEAM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["SUPERCHARGE", "SLIMY SCALES", "RAINBOW AURA", "BLUBBER", "BRUISER", "COUNTER STANCE", "CLOUD SEED", "CALM MIST", "LAST STAND", "FLASHBANG", "SEASHORE", "LANCER", "SPELLSHIELD", "MY HERO"], sprite: "assets/102_s.png" } },
 "103 Nessie": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["TORRENT", "WAVE SPLASH", "ROOT", "BRAMBLE", "TAIL SLAM", "AQUALUNG", "TYPHOON", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "WOODLAND STEP", "FROST PUNCH", "WILDGROWTH", "TIDAL WAVE", "LEAF STORM", "HORN", "MAELSTROM", "BLIZZARD BEAM", "HEALING WIND", "CLOBBER", "DRAGON BEAM"], passives: ["SEASHORE", "BLUBBER", "CHUBBY", "STALWART", "REGEN SCALES", "TAIL THRASHER", "CALM MIST", "SAPROLING", "ROCK ARMOR", "CLOUD SEED", "SLIMY SCALES", "BIG HEART", "PROTECTOR", "LEVIATHAN"], stats: { hp: 105, atk: 40, mag: 52, def: 63, res: 58, spd: 43 }, sprite: "assets/103_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["FIREBALL", "METEOR", "GRIND", "SHARDS", "TAIL SLAM", "BLAZE BLAST", "TYPHOON", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "BULWARK", "INFERNO PUNCH", "TITAN BASH", "FIRE TOWER", "SKEWER", "HORN", "FIRE BEAM", "VOLCANO", "STEEL BLADE", "CLOBBER", "DRAGON BEAM"], passives: ["SMOLDER", "MAX BURN", "CHUBBY", "STALWART", "HEAVY PLATE", "TAIL THRASHER", "HOT HEAD", "GUARD", "ROCK ARMOR", "CLOUD SEED", "SUNFLARE", "BIG HEART", "PROTECTOR", "LEVIATHAN"], sprite: "assets/103_s.png" } },
 "104 Moxasaur": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["TORRENT", "WAVE SPLASH", "ROOT", "BRAMBLE", "TAIL SLAM", "AQUALUNG", "TYPHOON", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "WOODLAND STEP", "FROST PUNCH", "WILDGROWTH", "TIDAL WAVE", "LEAF STORM", "HORN", "MAELSTROM", "BLIZZARD BEAM", "HEALING WIND", "CLOBBER", "DRAGON BEAM"], passives: ["SEASHORE", "BLUBBER", "CHUBBY", "STALWART", "REGEN SCALES", "TAIL THRASHER", "CALM MIST", "SAPROLING", "ROCK ARMOR", "CLOUD SEED", "SLIMY SCALES", "BIG HEART", "PROTECTOR", "LEVIATHAN"], stats: { hp: 144, atk: 57, mag: 63, def: 76, res: 78, spd: 51 }, sprite: "assets/104_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["FIREBALL", "METEOR", "GRIND", "SHARDS", "TAIL SLAM", "BLAZE BLAST", "TYPHOON", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "BULWARK", "INFERNO PUNCH", "TITAN BASH", "FIRE TOWER", "SKEWER", "HORN", "FIRE BEAM", "VOLCANO", "STEEL BLADE", "CLOBBER", "DRAGON BEAM"], passives: ["SMOLDER", "MAX BURN", "CHUBBY", "STALWART", "HEAVY PLATE", "TAIL THRASHER", "HOT HEAD", "GUARD", "ROCK ARMOR", "CLOUD SEED", "SUNFLARE", "BIG HEART", "PROTECTOR", "LEVIATHAN"], sprite: "assets/104_s.png" } },
 "105 Coralodon": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["TORRENT", "WAVE SPLASH", "ROOT", "BRAMBLE", "TAIL SLAM", "AQUALUNG", "TYPHOON", "LIGHT RAIN", "GLACIAL ORBS", "DELUGE", "WOODLAND STEP", "FROST PUNCH", "WILDGROWTH", "TIDAL WAVE", "LEAF STORM", "HORN", "MAELSTROM", "BLIZZARD BEAM", "HEALING WIND", "CLOBBER", "DRAGON BEAM"], passives: ["SEASHORE", "BLUBBER", "CHUBBY", "STALWART", "REGEN SCALES", "TAIL THRASHER", "CALM MIST", "SAPROLING", "ROCK ARMOR", "CLOUD SEED", "SLIMY SCALES", "BIG HEART", "PROTECTOR", "LEVIATHAN"], stats: { hp: 186, atk: 73, mag: 79, def: 103, res: 105, spd: 66 }, sprite: "assets/105_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["FIREBALL", "METEOR", "GRIND", "SHARDS", "TAIL SLAM", "BLAZE BLAST", "TYPHOON", "HEAT SHIELD", "ENFLAME", "FIRE FLOWER", "BULWARK", "INFERNO PUNCH", "TITAN BASH", "FIRE TOWER", "SKEWER", "HORN", "FIRE BEAM", "VOLCANO", "STEEL BLADE", "CLOBBER", "DRAGON BEAM"], passives: ["SMOLDER", "MAX BURN", "CHUBBY", "STALWART", "HEAVY PLATE", "TAIL THRASHER", "HOT HEAD", "GUARD", "ROCK ARMOR", "CLOUD SEED", "SUNFLARE", "BIG HEART", "PROTECTOR", "LEVIATHAN"], sprite: "assets/105_s.png" } },
 "106 Wilowisp": { normal: { houses: ["Fireborn", "Nightwatch"], moves: ["STAB", "FIREBALL", "SHADE", "METEOR", "GHOST BREATH", "WILDFIRE", "FIRE BREATH", "REND", "NIGHTMARE", "SHADOW AXE", "FIRE TOWER", "TIME BREAK", "OBLIVION", "WISPS", "THUNDERCLAP", "FIRE FLOWER", "BLIZZARD BEAM", "FIRE BEAM", "DOOMSDAY", "DARK CHOMP", "DARK SONG"], passives: ["SMOLDER", "DARK HARVEST", "MAX BURN", "CHAOS", "CRITICAL EYE", "GHOSTLY", "SCOUNDREL", "HOT HEAD", "WARP SPEED", "APEX MON", "SHADOW GIFT", "SUNFLARE", "LAST STAND", "PHANTOM"], stats: { hp: 97, atk: 56, mag: 60, def: 41, res: 48, spd: 58 }, sprite: "assets/106_n.png" }, sparkly: { houses: ["Dragoon", "Overgrowth"], moves: ["STAB", "PETAL", "FLARE", "BRAMBLE", "BREATH", "THWACK", "VINE SLASH", "CHOMP", "SKYDIVE", "WILD WIND", "DRACO BITE", "TIME BREAK", "DRAGON BEAM", "WOODLAND STEP", "WYRMFLARE", "LEAF STORM", "LEAF BEAM", "NECTAR DRAIN", "CRUSHING JAWS", "HEALING WIND", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "DRAGOON SOUL", "CRITICAL EYE", "AUTO FLARE", "WARP SPEED", "REGEN SCALES", "SCOUNDREL", "APEX MON", "BUSHIDO", "SLUDGE", "LAST STAND", "KAIJU STANCE"], sprite: "assets/106_s.png" } },
 "107 Wilowraith": { normal: { houses: ["Fireborn", "Nightwatch"], moves: ["STAB", "FIREBALL", "SHADE", "METEOR", "GHOST BREATH", "WILDFIRE", "FIRE BREATH", "REND", "NIGHTMARE", "SHADOW AXE", "FIRE TOWER", "TIME BREAK", "OBLIVION", "WISPS", "THUNDERCLAP", "FIRE FLOWER", "BLIZZARD BEAM", "FIRE BEAM", "DOOMSDAY", "DARK CHOMP", "DARK SONG"], passives: ["SMOLDER", "DARK HARVEST", "MAX BURN", "CHAOS", "CRITICAL EYE", "GHOSTLY", "SCOUNDREL", "HOT HEAD", "WARP SPEED", "APEX MON", "SHADOW GIFT", "SUNFLARE", "LAST STAND", "PHANTOM"], stats: { hp: 128, atk: 68, mag: 74, def: 48, res: 61, spd: 86 }, sprite: "assets/107_n.png" }, sparkly: { houses: ["Dragoon", "Overgrowth"], moves: ["STAB", "PETAL", "FLARE", "BRAMBLE", "BREATH", "THWACK", "VINE SLASH", "CHOMP", "SKYDIVE", "WILD WIND", "DRACO BITE", "TIME BREAK", "DRAGON BEAM", "WOODLAND STEP", "WYRMFLARE", "LEAF STORM", "LEAF BEAM", "NECTAR DRAIN", "CRUSHING JAWS", "HEALING WIND", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "DRAGOON SOUL", "CRITICAL EYE", "AUTO FLARE", "WARP SPEED", "REGEN SCALES", "SCOUNDREL", "APEX MON", "BUSHIDO", "SLUDGE", "LAST STAND", "KAIJU STANCE"], sprite: "assets/107_s.png" } },
 "108 Revreaper": { normal: { houses: ["Fireborn", "Nightwatch"], moves: ["STAB", "FIREBALL", "SHADE", "METEOR", "GHOST BREATH", "WILDFIRE", "FIRE BREATH", "REND", "NIGHTMARE", "SHADOW AXE", "FIRE TOWER", "TIME BREAK", "OBLIVION", "WISPS", "THUNDERCLAP", "FIRE FLOWER", "BLIZZARD BEAM", "FIRE BEAM", "DOOMSDAY", "DARK CHOMP", "DARK SONG"], passives: ["SMOLDER", "DARK HARVEST", "MAX BURN", "CHAOS", "CRITICAL EYE", "GHOSTLY", "SCOUNDREL", "HOT HEAD", "WARP SPEED", "APEX MON", "SHADOW GIFT", "SUNFLARE", "LAST STAND", "PHANTOM"], stats: { hp: 158, atk: 85, mag: 102, def: 70, res: 80, spd: 109 }, sprite: "assets/108_n.png" }, sparkly: { houses: ["Dragoon", "Overgrowth"], moves: ["STAB", "PETAL", "FLARE", "BRAMBLE", "BREATH", "THWACK", "VINE SLASH", "CHOMP", "SKYDIVE", "WILD WIND", "DRACO BITE", "TIME BREAK", "DRAGON BEAM", "WOODLAND STEP", "WYRMFLARE", "LEAF STORM", "LEAF BEAM", "NECTAR DRAIN", "CRUSHING JAWS", "HEALING WIND", "DARK SONG"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "DRAGOON SOUL", "CRITICAL EYE", "AUTO FLARE", "WARP SPEED", "REGEN SCALES", "SCOUNDREL", "APEX MON", "BUSHIDO", "SLUDGE", "LAST STAND", "KAIJU STANCE"], sprite: "assets/108_s.png" } },
 "109 Alligyle": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "NIBBLE", "DOUBLE BUBBLE", "CHOMP", "AQUALUNG", "CRUSH", "SKY CANNON", "DRACO BITE", "AQUA LANCE", "SPIKY TAIL", "DELUGE", "CRUSHING JAWS", "FROST PUNCH", "SKYDIVE", "WYRMFLARE", "STEAM SHOOT", "BLIZZARD BEAM", "DRAGON BEAM", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "TACTICIAN", "SHARP TEETH", "DRENCH", "DEF BREAKER", "DRAGON EYE", "BUSHIDO", "SLIMY SCALES", "FERAL", "CANNONEER", "ROCK ARMOR", "KAIJU STANCE", "LIMIT BREAK", "COUNTER STANCE"], stats: { hp: 86, atk: 67, mag: 52, def: 50, res: 42, spd: 57 }, sprite: "assets/109_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["ROOT", "FIREBALL", "NIBBLE", "METEOR", "VINE SLASH", "BLAZE BLAST", "SPORES", "WILDFIRE", "WILD WIND", "INFERNO PUNCH", "ENDLESS VINES", "FIRE FLOWER", "THWACK", "FIRE TOWER", "LEAF STORM", "FIERY HORNS", "VOLCANO", "FIRE BEAM", "LEAF BEAM", "ERUPTION", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "MORE SPORE", "MAX POISON", "DEF BREAKER", "REGROWTH", "SUNFLARE", "SMOLDER", "FERAL", "HOT HEAD", "ROCK ARMOR", "SAPROLING", "LIMIT BREAK", "COUNTER STANCE"], sprite: "assets/109_s.png" } },
 "110 Waddlgator": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "NIBBLE", "DOUBLE BUBBLE", "CHOMP", "AQUALUNG", "CRUSH", "SKY CANNON", "DRACO BITE", "AQUA LANCE", "SPIKY TAIL", "DELUGE", "CRUSHING JAWS", "FROST PUNCH", "SKYDIVE", "WYRMFLARE", "STEAM SHOOT", "BLIZZARD BEAM", "DRAGON BEAM", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "TACTICIAN", "SHARP TEETH", "DRENCH", "DEF BREAKER", "DRAGON EYE", "BUSHIDO", "SLIMY SCALES", "FERAL", "CANNONEER", "ROCK ARMOR", "KAIJU STANCE", "LIMIT BREAK", "COUNTER STANCE"], stats: { hp: 116, atk: 83, mag: 66, def: 63, res: 56, spd: 76 }, sprite: "assets/110_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["ROOT", "FIREBALL", "NIBBLE", "METEOR", "VINE SLASH", "BLAZE BLAST", "SPORES", "WILDFIRE", "WILD WIND", "INFERNO PUNCH", "ENDLESS VINES", "FIRE FLOWER", "THWACK", "FIRE TOWER", "LEAF STORM", "FIERY HORNS", "VOLCANO", "FIRE BEAM", "LEAF BEAM", "ERUPTION", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "MORE SPORE", "MAX POISON", "DEF BREAKER", "REGROWTH", "SUNFLARE", "SMOLDER", "FERAL", "HOT HEAD", "ROCK ARMOR", "SAPROLING", "LIMIT BREAK", "COUNTER STANCE"], sprite: "assets/110_s.png" } },
 "111 Crocolossus": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "NIBBLE", "DOUBLE BUBBLE", "CHOMP", "AQUALUNG", "CRUSH", "SKY CANNON", "DRACO BITE", "AQUA LANCE", "SPIKY TAIL", "DELUGE", "CRUSHING JAWS", "FROST PUNCH", "SKYDIVE", "WYRMFLARE", "STEAM SHOOT", "BLIZZARD BEAM", "DRAGON BEAM", "BLACK STORM", "DARK CHOMP"], passives: ["VICIOUS", "TACTICIAN", "SHARP TEETH", "DRENCH", "DEF BREAKER", "DRAGON EYE", "BUSHIDO", "SLIMY SCALES", "FERAL", "CANNONEER", "ROCK ARMOR", "KAIJU STANCE", "LIMIT BREAK", "COUNTER STANCE"], stats: { hp: 152, atk: 111, mag: 88, def: 80, res: 72, spd: 96 }, sprite: "assets/111_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["ROOT", "FIREBALL", "NIBBLE", "METEOR", "VINE SLASH", "BLAZE BLAST", "SPORES", "WILDFIRE", "WILD WIND", "INFERNO PUNCH", "ENDLESS VINES", "FIRE FLOWER", "THWACK", "FIRE TOWER", "LEAF STORM", "FIERY HORNS", "VOLCANO", "FIRE BEAM", "LEAF BEAM", "ERUPTION", "DARK CHOMP"], passives: ["VICIOUS", "MAX BURN", "MORE SPORE", "MAX POISON", "DEF BREAKER", "REGROWTH", "SUNFLARE", "SMOLDER", "FERAL", "HOT HEAD", "ROCK ARMOR", "SAPROLING", "LIMIT BREAK", "COUNTER STANCE"], sprite: "assets/111_s.png" } },
 "112 Redcap": { normal: { houses: ["Fireborn", "Mystic"], moves: ["BONK", "SCORCH", "FIREBALL", "KISS", "FAERIE FIRE", "WILDFIRE", "SPORES", "MAGIC BLAST", "WISPS", "FIRE FLOWER", "WOODLAND STEP", "HARMONIZE", "ARCANA", "AETHER HEAL", "WYRMFLARE", "FIRE TOWER", "EXPLODE", "FIRE BEAM", "HEALING WIND", "LIGHT SONG", "LUSTER BEAM"], passives: ["SMOLDER", "SUNFLARE", "MAX BURN", "LUCKY CHARM", "HEALING GROVE", "SUNFLARE", "HOT HEAD", "MORE SPORE", "MAX BURN", "RAINBOW AURA", "LONG REST", "SUPERCHARGE", "CLERIC", "SPELLSHIELD"], stats: { hp: 99, atk: 35, mag: 57, def: 47, res: 63, spd: 61 }, sprite: "assets/112_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["BONK", "PETAL", "METEOR", "SHADE", "WAVE SPLASH", "GHOST BREATH", "SPORES", "BLOSSOM", "LEAF STORM", "WILD WIND", "WOODLAND STEP", "MIRROR BURST", "NECTAR DRAIN", "DOOMSDAY", "WYRMFLARE", "BLIZZARD BEAM", "DRAGON BEAM", "LEAF BEAM", "HEALING WIND", "WILDGROWTH", "OBLIVION"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "LUCKY CHARM", "HEALING GROVE", "REGEN SCALES", "MORE SPORE", "RANDOM POISON", "SLUDGE", "RAINBOW AURA", "PHANTOM", "SUPERCHARGE", "LONG REST", "CURSED"], sprite: "assets/112_s.png" } },
 "113 Sporch": { normal: { houses: ["Fireborn", "Mystic"], moves: ["BONK", "SCORCH", "FIREBALL", "KISS", "FAERIE FIRE", "WILDFIRE", "SPORES", "MAGIC BLAST", "WISPS", "FIRE FLOWER", "WOODLAND STEP", "HARMONIZE", "ARCANA", "AETHER HEAL", "WYRMFLARE", "FIRE TOWER", "EXPLODE", "FIRE BEAM", "HEALING WIND", "LIGHT SONG", "LUSTER BEAM"], passives: ["SMOLDER", "SUNFLARE", "MAX BURN", "LUCKY CHARM", "HEALING GROVE", "SUNFLARE", "HOT HEAD", "MORE SPORE", "MAX BURN", "RAINBOW AURA", "LONG REST", "SUPERCHARGE", "CLERIC", "SPELLSHIELD"], stats: { hp: 128, atk: 48, mag: 69, def: 62, res: 83, spd: 74 }, sprite: "assets/113_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["BONK", "PETAL", "METEOR", "SHADE", "WAVE SPLASH", "GHOST BREATH", "SPORES", "BLOSSOM", "LEAF STORM", "WILD WIND", "WOODLAND STEP", "MIRROR BURST", "NECTAR DRAIN", "DOOMSDAY", "WYRMFLARE", "BLIZZARD BEAM", "DRAGON BEAM", "LEAF BEAM", "HEALING WIND", "WILDGROWTH", "OBLIVION"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "LUCKY CHARM", "HEALING GROVE", "REGEN SCALES", "MORE SPORE", "RANDOM POISON", "SLUDGE", "RAINBOW AURA", "PHANTOM", "SUPERCHARGE", "LONG REST", "CURSED"], sprite: "assets/113_s.png" } },
 "114 Gloomshroom": { normal: { houses: ["Fireborn", "Mystic"], moves: ["BONK", "SCORCH", "FIREBALL", "KISS", "FAERIE FIRE", "WILDFIRE", "SPORES", "MAGIC BLAST", "WISPS", "FIRE FLOWER", "WOODLAND STEP", "HARMONIZE", "ARCANA", "AETHER HEAL", "WYRMFLARE", "FIRE TOWER", "EXPLODE", "FIRE BEAM", "HEALING WIND", "LIGHT SONG", "LUSTER BEAM"], passives: ["SMOLDER", "SUNFLARE", "MAX BURN", "LUCKY CHARM", "HEALING GROVE", "SUNFLARE", "HOT HEAD", "MORE SPORE", "MAX BURN", "RAINBOW AURA", "LONG REST", "SUPERCHARGE", "CLERIC", "SPELLSHIELD"], stats: { hp: 157, atk: 60, mag: 94, def: 79, res: 105, spd: 103 }, sprite: "assets/114_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["BONK", "PETAL", "METEOR", "SHADE", "WAVE SPLASH", "GHOST BREATH", "SPORES", "BLOSSOM", "LEAF STORM", "WILD WIND", "WOODLAND STEP", "MIRROR BURST", "NECTAR DRAIN", "DOOMSDAY", "WYRMFLARE", "BLIZZARD BEAM", "DRAGON BEAM", "LEAF BEAM", "HEALING WIND", "WILDGROWTH", "OBLIVION"], passives: ["REGROWTH", "SAPROLING", "MAX POISON", "LUCKY CHARM", "HEALING GROVE", "REGEN SCALES", "MORE SPORE", "RANDOM POISON", "SLUDGE", "RAINBOW AURA", "PHANTOM", "SUPERCHARGE", "LONG REST", "CURSED"], sprite: "assets/114_s.png" } },
 "115 Psyclod": { normal: { houses: ["Nightwatch", "Brawler"], moves: ["PUNCH", "PUMMEL", "SHADE", "SHADOW", "TANTRUM", "GHOST BREATH", "QUAKE", "MAGIC BLAST", "SOUL PUNCH", "ROCK SPELL", "LICK", "SHADOW AXE", "THUNDERCLAP", "NIGHTMARE", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "OBLIVION", "SEISMIC PULSE", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "SHADOW GIFT", "CURSED", "ROCK ARMOR", "RES BREAKER", "SOUL BLASTER", "GHOSTLY", "DARK HARVEST", "PHANTOM", "TACTICIAN", "BIG TONGUE", "LAST STAND", "SPELLSHIELD"], stats: { hp: 94, atk: 40, mag: 63, def: 52, res: 55, spd: 63 }, sprite: "assets/115_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["PUNCH", "GRIND", "FLARE", "GUARD UP", "WAVE SPLASH", "BREATH", "SCATHE", "MAGIC BLAST", "METAL MAGIC", "METAL BALL", "WYRMFLARE", "ROCK SPELL", "THUNDERCLAP", "BLIZZARD BEAM", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "DRAGON BEAM", "OBLIVION", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "DRAGOON SOUL", "BUSHIDO", "OVERGUARD", "RES BREAKER", "SOUL BLASTER", "AUTO FLARE", "GUARD", "BARRIER", "TACTICIAN", "KAIJU STANCE", "LAST STAND", "SPELLSHIELD"], sprite: "assets/115_s.png" } },
 "116 Psytongue": { normal: { houses: ["Brawler", "Nightwatch"], moves: ["PUNCH", "PUMMEL", "SHADE", "SHADOW", "TANTRUM", "GHOST BREATH", "QUAKE", "MAGIC BLAST", "SOUL PUNCH", "ROCK SPELL", "LICK", "SHADOW AXE", "THUNDERCLAP", "NIGHTMARE", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "OBLIVION", "SEISMIC PULSE", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "SHADOW GIFT", "CURSED", "ROCK ARMOR", "RES BREAKER", "SOUL BLASTER", "GHOSTLY", "DARK HARVEST", "PHANTOM", "TACTICIAN", "BIG TONGUE", "LAST STAND", "SPELLSHIELD"], stats: { hp: 121, atk: 49, mag: 80, def: 71, res: 75, spd: 76 }, sprite: "assets/116_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["PUNCH", "GRIND", "FLARE", "GUARD UP", "WAVE SPLASH", "BREATH", "SCATHE", "MAGIC BLAST", "METAL MAGIC", "METAL BALL", "WYRMFLARE", "ROCK SPELL", "THUNDERCLAP", "BLIZZARD BEAM", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "DRAGON BEAM", "OBLIVION", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "DRAGOON SOUL", "BUSHIDO", "OVERGUARD", "RES BREAKER", "SOUL BLASTER", "AUTO FLARE", "GUARD", "BARRIER", "TACTICIAN", "KAIJU STANCE", "LAST STAND", "SPELLSHIELD"], sprite: "assets/116_s.png" } },
 "117 Psyrock": { normal: { houses: ["Brawler", "Nightwatch"], moves: ["PUNCH", "PUMMEL", "SHADE", "SHADOW", "TANTRUM", "GHOST BREATH", "QUAKE", "MAGIC BLAST", "SOUL PUNCH", "ROCK SPELL", "LICK", "SHADOW AXE", "THUNDERCLAP", "NIGHTMARE", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "OBLIVION", "SEISMIC PULSE", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "SHADOW GIFT", "CURSED", "ROCK ARMOR", "RES BREAKER", "SOUL BLASTER", "GHOSTLY", "DARK HARVEST", "PHANTOM", "TACTICIAN", "BIG TONGUE", "LAST STAND", "SPELLSHIELD"], stats: { hp: 164, atk: 66, mag: 103, def: 86, res: 94, spd: 102 }, sprite: "assets/117_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["PUNCH", "GRIND", "FLARE", "GUARD UP", "WAVE SPLASH", "BREATH", "SCATHE", "MAGIC BLAST", "METAL MAGIC", "METAL BALL", "WYRMFLARE", "ROCK SPELL", "THUNDERCLAP", "BLIZZARD BEAM", "FIRE TOWER", "TIDAL WAVE", "MAELSTROM", "DRAGON BEAM", "OBLIVION", "LUSTER BEAM", "DARK SONG"], passives: ["STALWART", "SUPERCHARGE", "DRAGOON SOUL", "BUSHIDO", "OVERGUARD", "RES BREAKER", "SOUL BLASTER", "AUTO FLARE", "GUARD", "BARRIER", "TACTICIAN", "KAIJU STANCE", "LAST STAND", "SPELLSHIELD"], sprite: "assets/117_s.png" } },
 "118 Pengu": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAB", "STAR", "FLARE", "ZAP", "SHOCK PUNCH", "SLASH", "DAZZLE", "CHOMP", "ZAP TACKLE", "SKYDIVE", "THUNDER SLASH", "AQUA LANCE", "STEEL BLADE", "WYVERN ASCENT", "DRACO BITE", "LIGHT SHIELD", "LIGHT CANNON", "CRUSHING JAWS", "BLACK STORM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["BUSHIDO", "ANIMATED", "DRAGON EYE", "FLASHBANG", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "SUPERCHARGE", "APEX MON", "DRAGOON SOUL", "LAST STAND", "BLUBBER", "MY HERO"], stats: { hp: 87, atk: 73, mag: 48, def: 50, res: 53, spd: 51 }, sprite: "assets/118_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "ROOT", "UPPERCUT", "POISON PUNCH", "VINE SLASH", "SLASH", "THWACK", "QUAKE", "TANTRUM", "BOULDER BREAK", "ENDLESS VINES", "THUNDER SLASH", "STEEL BLADE", "JUGGERNAUT", "RECKLESS PUNCH", "WOODLAND STEP", "CACTUS BASH", "TERRA CRUSH", "SNEAKY STRIKES", "BLIZZARD LANCE", "CLOBBER"], passives: ["BRUISER", "ANIMATED", "HEAVY PUNCHER", "MAX POISON", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "REGROWTH", "APEX MON", "DEF BREAKER", "LAST STAND", "BLUBBER", "MY HERO"], sprite: "assets/118_s.png" } },
 "119 Pengurai": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAB", "STAR", "FLARE", "ZAP", "SHOCK PUNCH", "SLASH", "DAZZLE", "CHOMP", "ZAP TACKLE", "SKYDIVE", "THUNDER SLASH", "AQUA LANCE", "STEEL BLADE", "WYVERN ASCENT", "DRACO BITE", "LIGHT SHIELD", "LIGHT CANNON", "CRUSHING JAWS", "BLACK STORM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["BUSHIDO", "ANIMATED", "DRAGON EYE", "FLASHBANG", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "SUPERCHARGE", "APEX MON", "DRAGOON SOUL", "LAST STAND", "BLUBBER", "MY HERO"], stats: { hp: 118, atk: 94, mag: 62, def: 64, res: 62, spd: 73 }, sprite: "assets/119_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "ROOT", "UPPERCUT", "POISON PUNCH", "VINE SLASH", "SLASH", "THWACK", "QUAKE", "TANTRUM", "BOULDER BREAK", "ENDLESS VINES", "THUNDER SLASH", "STEEL BLADE", "JUGGERNAUT", "RECKLESS PUNCH", "WOODLAND STEP", "CACTUS BASH", "TERRA CRUSH", "SNEAKY STRIKES", "BLIZZARD LANCE", "CLOBBER"], passives: ["BRUISER", "ANIMATED", "HEAVY PUNCHER", "MAX POISON", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "REGROWTH", "APEX MON", "DEF BREAKER", "LAST STAND", "BLUBBER", "MY HERO"], sprite: "assets/119_s.png" } },
 "120 Raironin": { normal: { houses: ["Dragoon", "Whimsical"], moves: ["STAB", "STAR", "FLARE", "ZAP", "SHOCK PUNCH", "SLASH", "DAZZLE", "CHOMP", "ZAP TACKLE", "SKYDIVE", "THUNDER SLASH", "AQUA LANCE", "STEEL BLADE", "WYVERN ASCENT", "DRACO BITE", "LIGHT SHIELD", "LIGHT CANNON", "CRUSHING JAWS", "BLACK STORM", "BLIZZARD LANCE", "DRAGON BEAM"], passives: ["BUSHIDO", "ANIMATED", "DRAGON EYE", "FLASHBANG", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "SUPERCHARGE", "APEX MON", "DRAGOON SOUL", "LAST STAND", "BLUBBER", "MY HERO"], stats: { hp: 145, atk: 125, mag: 79, def: 85, res: 85, spd: 91 }, sprite: "assets/120_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["STAB", "ROOT", "UPPERCUT", "POISON PUNCH", "VINE SLASH", "SLASH", "THWACK", "QUAKE", "TANTRUM", "BOULDER BREAK", "ENDLESS VINES", "THUNDER SLASH", "STEEL BLADE", "JUGGERNAUT", "RECKLESS PUNCH", "WOODLAND STEP", "CACTUS BASH", "TERRA CRUSH", "SNEAKY STRIKES", "BLIZZARD LANCE", "CLOBBER"], passives: ["BRUISER", "ANIMATED", "HEAVY PUNCHER", "MAX POISON", "CRITICAL EYE", "COUNTER STANCE", "WARP SPEED", "LIMIT BREAK", "REGROWTH", "APEX MON", "DEF BREAKER", "LAST STAND", "BLUBBER", "MY HERO"], sprite: "assets/120_s.png" } },
 "121 Clammler": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["DEWDROP", "DOUBLE BUBBLE", "GRIND", "GUARD UP", "SCATHE", "FORTIFY", "SHIELD BASH", "WHIRL", "DELUGE", "TIDAL WAVE", "SHRAPNEL", "BULWARK", "TIME BREAK", "SKEWER", "SPIKY TAIL", "GLACIAL ORBS", "MAELSTROM", "BLIZZARD BEAM", "LIGHT CANNON", "TITAN BASH", "CRUSHING JAWS"], passives: ["PROTECTOR", "QUICK SHIELD", "TANK", "STEEL SKIN", "DRENCH", "SLIMY SCALES", "CALM MIST", "OVERGUARD", "HEAVY PLATE", "SEASHORE", "RAINBOW AURA", "TACTICIAN", "BARRIER", "LAST STAND"], stats: { hp: 110, atk: 41, mag: 40, def: 66, res: 61, spd: 40 }, sprite: "assets/121_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["HEAL DANCE", "KISS", "UPPERCUT", "PUMMEL", "SCATHE", "QUAKE", "BERSERK", "FAERIE FIRE", "HEX", "ARCANA", "BOULDER BREAK", "JUGGERNAUT", "TIME BREAK", "SOUL PUNCH", "SPIKY TAIL", "TIME TRAVEL", "DARK SONG", "LUSTER BEAM", "LIGHT CANNON", "TERRA CRUSH", "CRUSHING JAWS"], passives: ["SPELLSHIELD", "BRUISER", "LIMIT BREAK", "DEF BREAKER", "HEAVY PUNCHER", "WONDER CHIRP", "MANA GIFT", "ROCK ARMOR", "SLUGGER", "ELASTIC", "RAINBOW AURA", "TACTICIAN", "BERSERKER", "LAST STAND"], sprite: "assets/121_s.png" } },
 "122 Shelltler": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["DEWDROP", "DOUBLE BUBBLE", "GRIND", "GUARD UP", "SCATHE", "FORTIFY", "SHIELD BASH", "WHIRL", "DELUGE", "TIDAL WAVE", "SHRAPNEL", "BULWARK", "TIME BREAK", "SKEWER", "SPIKY TAIL", "GLACIAL ORBS", "MAELSTROM", "BLIZZARD BEAM", "LIGHT CANNON", "TITAN BASH", "CRUSHING JAWS"], passives: ["PROTECTOR", "QUICK SHIELD", "TANK", "STEEL SKIN", "DRENCH", "SLIMY SCALES", "CALM MIST", "OVERGUARD", "HEAVY PLATE", "SEASHORE", "RAINBOW AURA", "TACTICIAN", "BARRIER", "LAST STAND"], stats: { hp: 148, atk: 56, mag: 58, def: 84, res: 74, spd: 48 }, sprite: "assets/122_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["HEAL DANCE", "KISS", "UPPERCUT", "PUMMEL", "SCATHE", "QUAKE", "BERSERK", "FAERIE FIRE", "HEX", "ARCANA", "BOULDER BREAK", "JUGGERNAUT", "TIME BREAK", "SOUL PUNCH", "SPIKY TAIL", "TIME TRAVEL", "DARK SONG", "LUSTER BEAM", "LIGHT CANNON", "TERRA CRUSH", "CRUSHING JAWS"], passives: ["SPELLSHIELD", "BRUISER", "LIMIT BREAK", "DEF BREAKER", "HEAVY PUNCHER", "WONDER CHIRP", "MANA GIFT", "ROCK ARMOR", "SLUGGER", "ELASTIC", "RAINBOW AURA", "TACTICIAN", "BERSERKER", "LAST STAND"], sprite: "assets/122_s.png" } },
 "123 Shieldler": { normal: { houses: ["Atlantian", "Ironclad"], moves: ["DEWDROP", "DOUBLE BUBBLE", "GRIND", "GUARD UP", "SCATHE", "FORTIFY", "SHIELD BASH", "WHIRL", "DELUGE", "TIDAL WAVE", "SHRAPNEL", "BULWARK", "TIME BREAK", "SKEWER", "SPIKY TAIL", "GLACIAL ORBS", "MAELSTROM", "BLIZZARD BEAM", "LIGHT CANNON", "TITAN BASH", "CRUSHING JAWS"], passives: ["PROTECTOR", "QUICK SHIELD", "TANK", "STEEL SKIN", "DRENCH", "SLIMY SCALES", "CALM MIST", "OVERGUARD", "HEAVY PLATE", "SEASHORE", "RAINBOW AURA", "TACTICIAN", "BARRIER", "LAST STAND"], stats: { hp: 179, atk: 70, mag: 79, def: 120, res: 102, spd: 59 }, sprite: "assets/123_n.png" }, sparkly: { houses: ["Brawler", "Mystic"], moves: ["HEAL DANCE", "KISS", "UPPERCUT", "PUMMEL", "SCATHE", "QUAKE", "BERSERK", "FAERIE FIRE", "HEX", "ARCANA", "BOULDER BREAK", "JUGGERNAUT", "TIME BREAK", "SOUL PUNCH", "SPIKY TAIL", "TIME TRAVEL", "DARK SONG", "LUSTER BEAM", "LIGHT CANNON", "TERRA CRUSH", "CRUSHING JAWS"], passives: ["SPELLSHIELD", "BRUISER", "LIMIT BREAK", "DEF BREAKER", "HEAVY PUNCHER", "WONDER CHIRP", "MANA GIFT", "ROCK ARMOR", "SLUGGER", "ELASTIC", "RAINBOW AURA", "TACTICIAN", "BERSERKER", "LAST STAND"], sprite: "assets/123_s.png" } },
 "124 Bonpot": { normal: { houses: ["Mystic"], moves: ["BONK", "HEAL DANCE", "PETAL", "MAGIC SONG", "BLOSSOM", "MAGIC BLAST", "FORTIFY", "LIGHT RAIN", "HEAT SHIELD", "AETHER HEAL", "HARMONIZE", "WOODLAND STEP", "HEALING WIND", "LEAF STORM", "TIME TRAVEL", "MIRROR BURST", "WILDGROWTH", "GRAND AURA", "LIGHT SONG", "LEAF BEAM", "RADIANCE"], passives: ["REGROWTH", "CLERIC", "HEALING GROVE", "MANA GIFT", "STALWART", "CLOUD SEED", "REGEN SCALES", "CALM MIST", "WONDER CHIRP", "SONGBIRD", "BIG HEART", "SPELLSHIELD", "PROTECTOR", "RAINBOW AURA"], stats: { hp: 102, atk: 40, mag: 54, def: 54, res: 63, spd: 50 }, sprite: "assets/124_n.png" }, sparkly: { houses: ["Brawler"], moves: ["BONK", "DOUBLE BUBBLE", "DEWDROP", "WAVE SPLASH", "WHIRL", "LIGHT RAIN", "FORTIFY", "MAGIC BLAST", "DAYDREAM", "SOUL PUNCH", "ROCK SPELL", "JUGGERNAUT", "MAELSTROM", "TIDAL WAVE", "DELUGE", "GLACIAL ORBS", "BLIZZARD BEAM", "SEISMIC PULSE", "OBLIVION", "DOOMSDAY", "RADIANCE"], passives: ["SEASHORE", "LIMIT BREAK", "HEALING GROVE", "BRUISER", "STALWART", "CLOUD SEED", "SLIMY SCALES", "CALM MIST", "DEF BREAKER", "DRENCH", "PROTECTOR", "SLUGGER", "BIG HEART", "RAINBOW AURA"], sprite: "assets/124_s.png" } },
 "125 Bonsprout": { normal: { houses: ["Mystic", "Overgrowth"], moves: ["BONK", "HEAL DANCE", "PETAL", "MAGIC SONG", "BLOSSOM", "MAGIC BLAST", "FORTIFY", "LIGHT RAIN", "HEAT SHIELD", "AETHER HEAL", "HARMONIZE", "WOODLAND STEP", "HEALING WIND", "LEAF STORM", "TIME TRAVEL", "MIRROR BURST", "WILDGROWTH", "GRAND AURA", "LIGHT SONG", "LEAF BEAM", "RADIANCE"], passives: ["REGROWTH", "CLERIC", "HEALING GROVE", "MANA GIFT", "STALWART", "CLOUD SEED", "REGEN SCALES", "CALM MIST", "WONDER CHIRP", "SONGBIRD", "BIG HEART", "SPELLSHIELD", "PROTECTOR", "RAINBOW AURA"], stats: { hp: 132, atk: 49, mag: 76, def: 71, res: 83, spd: 63 }, sprite: "assets/125_n.png" }, sparkly: { houses: ["Atlantian", "Brawler"], moves: ["BONK", "DOUBLE BUBBLE", "DEWDROP", "WAVE SPLASH", "WHIRL", "LIGHT RAIN", "FORTIFY", "MAGIC BLAST", "DAYDREAM", "SOUL PUNCH", "ROCK SPELL", "JUGGERNAUT", "MAELSTROM", "TIDAL WAVE", "DELUGE", "GLACIAL ORBS", "BLIZZARD BEAM", "SEISMIC PULSE", "OBLIVION", "DOOMSDAY", "RADIANCE"], passives: ["SEASHORE", "LIMIT BREAK", "HEALING GROVE", "BRUISER", "STALWART", "CLOUD SEED", "SLIMY SCALES", "CALM MIST", "DEF BREAKER", "DRENCH", "PROTECTOR", "SLUGGER", "BIG HEART", "RAINBOW AURA"], sprite: "assets/125_s.png" } },
 "126 Bonblossom": { normal: { houses: ["Mystic", "Overgrowth"], moves: ["BONK", "HEAL DANCE", "PETAL", "MAGIC SONG", "BLOSSOM", "MAGIC BLAST", "FORTIFY", "LIGHT RAIN", "HEAT SHIELD", "AETHER HEAL", "HARMONIZE", "WOODLAND STEP", "HEALING WIND", "LEAF STORM", "TIME TRAVEL", "MIRROR BURST", "WILDGROWTH", "GRAND AURA", "LIGHT SONG", "LEAF BEAM", "RADIANCE"], passives: ["REGROWTH", "CLERIC", "HEALING GROVE", "MANA GIFT", "STALWART", "CLOUD SEED", "REGEN SCALES", "CALM MIST", "WONDER CHIRP", "SONGBIRD", "BIG HEART", "SPELLSHIELD", "PROTECTOR", "RAINBOW AURA"], stats: { hp: 184, atk: 63, mag: 95, def: 91, res: 110, spd: 79 }, sprite: "assets/126_n.png" }, sparkly: { houses: ["Atlantian", "Brawler"], moves: ["BONK", "DOUBLE BUBBLE", "DEWDROP", "WAVE SPLASH", "WHIRL", "LIGHT RAIN", "FORTIFY", "MAGIC BLAST", "DAYDREAM", "SOUL PUNCH", "ROCK SPELL", "JUGGERNAUT", "MAELSTROM", "TIDAL WAVE", "DELUGE", "GLACIAL ORBS", "BLIZZARD BEAM", "SEISMIC PULSE", "OBLIVION", "DOOMSDAY", "RADIANCE"], passives: ["SEASHORE", "LIMIT BREAK", "HEALING GROVE", "BRUISER", "STALWART", "CLOUD SEED", "SLIMY SCALES", "CALM MIST", "DEF BREAKER", "DRENCH", "PROTECTOR", "SLUGGER", "BIG HEART", "RAINBOW AURA"], sprite: "assets/126_s.png" } },
 "127 Bitmant": { normal: { houses: ["Ironclad"], moves: ["STAB", "SHARDS", "CLAWS", "PSIONIC", "RAZOR", "QUADRA LANCE", "SLASH", "DISARM", "NEEDLE LANCE", "SKEWER", "HEX", "AQUA LANCE", "STEEL BLADE", "SKEWER", "TIME BREAK", "BARRAGE", "CRUSHING JAWS", "TITAN BASH", "LUSTER BEAM", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "EXOSKELETON", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "SPELLSHIELD", "LEVIATHAN", "BERSERKER", "MY HERO"], stats: { hp: 96, atk: 69, mag: 46, def: 38, res: 42, spd: 72 }, sprite: "assets/127_n.png" }, sparkly: { houses: ["Overgrowth"], moves: ["STAB", "ZAP", "CLAWS", "BRAMBLE", "SHOCK PUNCH", "DAZZLE", "SLASH", "VINE SLASH", "NEEDLE LANCE", "ZAP TACKLE", "ENDLESS VINES", "AQUA LANCE", "THWACK", "CLOBBER", "SKYDIVE", "BARRAGE", "CRUSHING JAWS", "RECKLESS PUNCH", "DARK CHOMP", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "SUPERCHARGE", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "REGROWTH", "LEVIATHAN", "BERSERKER", "MY HERO"], sprite: "assets/127_s.png" } },
 "128 Metalmant": { normal: { houses: ["Ironclad", "Mystic"], moves: ["STAB", "SHARDS", "CLAWS", "PSIONIC", "RAZOR", "QUADRA LANCE", "SLASH", "DISARM", "NEEDLE LANCE", "SKEWER", "HEX", "AQUA LANCE", "STEEL BLADE", "SKEWER", "TIME BREAK", "BARRAGE", "CRUSHING JAWS", "TITAN BASH", "LUSTER BEAM", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "EXOSKELETON", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "SPELLSHIELD", "LEVIATHAN", "BERSERKER", "MY HERO"], stats: { hp: 123, atk: 95, mag: 60, def: 49, res: 56, spd: 92 }, sprite: "assets/128_n.png" }, sparkly: { houses: ["Overgrowth", "Whimsical"], moves: ["STAB", "ZAP", "CLAWS", "BRAMBLE", "SHOCK PUNCH", "DAZZLE", "SLASH", "VINE SLASH", "NEEDLE LANCE", "ZAP TACKLE", "ENDLESS VINES", "AQUA LANCE", "THWACK", "CLOBBER", "SKYDIVE", "BARRAGE", "CRUSHING JAWS", "RECKLESS PUNCH", "DARK CHOMP", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "SUPERCHARGE", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "REGROWTH", "LEVIATHAN", "BERSERKER", "MY HERO"], sprite: "assets/128_s.png" } },
 "129 Adamantis": { normal: { houses: ["Ironclad", "Mystic"], moves: ["STAB", "SHARDS", "CLAWS", "PSIONIC", "RAZOR", "QUADRA LANCE", "SLASH", "DISARM", "NEEDLE LANCE", "SKEWER", "HEX", "AQUA LANCE", "STEEL BLADE", "SKEWER", "TIME BREAK", "BARRAGE", "CRUSHING JAWS", "TITAN BASH", "LUSTER BEAM", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "EXOSKELETON", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "SPELLSHIELD", "LEVIATHAN", "BERSERKER", "MY HERO"], stats: { hp: 155, atk: 118, mag: 85, def: 61, res: 75, spd: 115 }, sprite: "assets/129_n.png" }, sparkly: { houses: ["Overgrowth", "Whimsical"], moves: ["STAB", "ZAP", "CLAWS", "BRAMBLE", "SHOCK PUNCH", "DAZZLE", "SLASH", "VINE SLASH", "NEEDLE LANCE", "ZAP TACKLE", "ENDLESS VINES", "AQUA LANCE", "THWACK", "CLOBBER", "SKYDIVE", "BARRAGE", "CRUSHING JAWS", "RECKLESS PUNCH", "DARK CHOMP", "BLIZZARD LANCE", "LIGHT CANNON"], passives: ["ANIMATED", "SUPERCHARGE", "WARP SPEED", "CRITICAL EYE", "SCOUNDREL", "LANCER", "WILD HEART", "DEF BREAKER", "APEX MON", "LIMIT BREAK", "REGROWTH", "LEVIATHAN", "BERSERKER", "MY HERO"], sprite: "assets/129_s.png" } },
 "130 Corsea": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "FIREBALL", "DOUBLE BUBBLE", "FIRE BREATH", "SKY CANNON", "HEATWAVE", "WHIRL", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "ENFLAME", "STEAM SHOOT", "GLACIAL ORBS", "FIRE FLOWER", "ARCANA", "MAELSTROM", "FIRE BEAM", "BLIZZARD BEAM", "ERUPTION", "VOLCANO"], passives: ["HOT WATER", "SUNFLARE", "SEASHORE", "MAX BURN", "CHUBBY", "DRENCH", "TACTICIAN", "CALM MIST", "HOT HEAD", "CANNONEER", "RES BREAKER", "BLUBBER", "SPELLSHIELD", "SLUGGER"], stats: { hp: 94, atk: 50, mag: 62, def: 54, res: 47, spd: 62 }, sprite: "assets/130_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "FLARE", "STAR", "BITE", "SHOCK PUNCH", "GLITTER", "STARBOLT", "CHOMP", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "WYVERN ASCENT", "CRUSHING JAWS", "LIGHT SHIELD", "THUNDERCLAP", "DRAGON BEAM", "ARCANA", "LUSTER BEAM", "LIGHT CANNON", "RADIANCE", "BLIZZARD BEAM"], passives: ["KAIJU STANCE", "SUPERCHARGE", "SHARP TEETH", "RAINBOW AURA", "CHUBBY", "BUSHIDO", "DRAGOON SOUL", "CLOUD SEED", "TACTICIAN", "CANNONEER", "RES BREAKER", "DRAGON EYE", "SPELLSHIELD", "SLUGGER"], sprite: "assets/130_s.png" } },
 "131 Seapuff": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "FIREBALL", "DOUBLE BUBBLE", "FIRE BREATH", "SKY CANNON", "HEATWAVE", "WHIRL", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "ENFLAME", "STEAM SHOOT", "GLACIAL ORBS", "FIRE FLOWER", "ARCANA", "MAELSTROM", "FIRE BEAM", "BLIZZARD BEAM", "ERUPTION", "VOLCANO"], passives: ["HOT WATER", "SUNFLARE", "SEASHORE", "MAX BURN", "CHUBBY", "DRENCH", "TACTICIAN", "CALM MIST", "HOT HEAD", "CANNONEER", "RES BREAKER", "BLUBBER", "SPELLSHIELD", "SLUGGER"], stats: { hp: 114, atk: 59, mag: 84, def: 71, res: 59, spd: 88 }, sprite: "assets/131_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "FLARE", "STAR", "BITE", "SHOCK PUNCH", "GLITTER", "STARBOLT", "CHOMP", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "WYVERN ASCENT", "CRUSHING JAWS", "LIGHT SHIELD", "THUNDERCLAP", "DRAGON BEAM", "ARCANA", "LUSTER BEAM", "LIGHT CANNON", "RADIANCE", "BLIZZARD BEAM"], passives: ["KAIJU STANCE", "SUPERCHARGE", "SHARP TEETH", "RAINBOW AURA", "CHUBBY", "BUSHIDO", "DRAGOON SOUL", "CLOUD SEED", "TACTICIAN", "CANNONEER", "RES BREAKER", "DRAGON EYE", "SPELLSHIELD", "SLUGGER"], sprite: "assets/131_s.png" } },
 "132 Hippoflare": { normal: { houses: ["Atlantian", "Fireborn"], moves: ["NIBBLE", "WAVE SPLASH", "FIREBALL", "DOUBLE BUBBLE", "FIRE BREATH", "SKY CANNON", "HEATWAVE", "WHIRL", "TIDAL WAVE", "DELUGE", "FIRE TOWER", "ENFLAME", "STEAM SHOOT", "GLACIAL ORBS", "FIRE FLOWER", "ARCANA", "MAELSTROM", "FIRE BEAM", "BLIZZARD BEAM", "ERUPTION", "VOLCANO"], passives: ["HOT WATER", "SUNFLARE", "SEASHORE", "MAX BURN", "CHUBBY", "DRENCH", "TACTICIAN", "CALM MIST", "HOT HEAD", "CANNONEER", "RES BREAKER", "BLUBBER", "SPELLSHIELD", "SLUGGER"], stats: { hp: 155, atk: 84, mag: 104, def: 91, res: 77, spd: 113 }, sprite: "assets/132_n.png" }, sparkly: { houses: ["Dragoon", "Whimsical"], moves: ["NIBBLE", "FLARE", "STAR", "BITE", "SHOCK PUNCH", "GLITTER", "STARBOLT", "CHOMP", "WYRMFLARE", "DRACO BITE", "ZAP TACKLE", "WYVERN ASCENT", "CRUSHING JAWS", "LIGHT SHIELD", "THUNDERCLAP", "DRAGON BEAM", "ARCANA", "LUSTER BEAM", "LIGHT CANNON", "RADIANCE", "BLIZZARD BEAM"], passives: ["KAIJU STANCE", "SUPERCHARGE", "SHARP TEETH", "RAINBOW AURA", "CHUBBY", "BUSHIDO", "DRAGOON SOUL", "CLOUD SEED", "TACTICIAN", "CANNONEER", "RES BREAKER", "DRAGON EYE", "SPELLSHIELD", "SLUGGER"], sprite: "assets/132_s.png" } },
 "133 Gurgle": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["CLAWS", "BITE", "GRIND", "GUARD UP", "WINGS", "CRUSH", "HAMMER", "FORTIFY", "SKYDIVE", "SPIKY TAIL", "BULWARK", "PETRIFY", "TITAN BASH", "SKEWER", "WYVERN ASCENT", "METAL BALL", "CRUSHING JAWS", "STEEL BLADE", "BLACK STORM", "CLOBBER", "RECKLESS PUNCH"], passives: ["GUARD", "FLIGHT", "QUICK SHIELD", "BUSHIDO", "STALWART", "ROCK ARMOR", "OVERGUARD", "TACTICIAN", "VICIOUS", "METALSMITH", "STEEL SKIN", "DRAGOON SOUL", "COUNTER STANCE", "GALEFORCE"], stats: { hp: 96, atk: 52, mag: 51, def: 58, res: 60, spd: 47 }, sprite: "assets/133_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["CLAWS", "ZAP", "MURK", "SHADOW", "WINGS", "SHOCK PUNCH", "POISON CLOUD", "DAYDREAM", "ZAP TACKLE", "NIGHTMARE", "PETRIFY", "SHADOW AXE", "DARK CHOMP", "NEEDLE LANCE", "THUNDERCLAP", "HORN", "LIGHT CANNON", "OBLIVION", "TERRA CRUSH", "CLOBBER", "RECKLESS PUNCH"], passives: ["SUPERCHARGE", "FLIGHT", "CLOUD SEED", "RAINBOW AURA", "STALWART", "ROCK ARMOR", "PHANTOM", "TACTICIAN", "VICIOUS", "VENOMOUS", "CURSED", "CHAOS", "COUNTER STANCE", "GALEFORCE"], sprite: "assets/133_s.png" } },
 "134 Gurgoyle": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["CLAWS", "BITE", "GRIND", "GUARD UP", "WINGS", "CRUSH", "HAMMER", "FORTIFY", "SKYDIVE", "SPIKY TAIL", "BULWARK", "PETRIFY", "TITAN BASH", "SKEWER", "WYVERN ASCENT", "METAL BALL", "CRUSHING JAWS", "STEEL BLADE", "BLACK STORM", "CLOBBER", "RECKLESS PUNCH"], passives: ["GUARD", "FLIGHT", "QUICK SHIELD", "BUSHIDO", "STALWART", "ROCK ARMOR", "OVERGUARD", "TACTICIAN", "VICIOUS", "METALSMITH", "STEEL SKIN", "DRAGOON SOUL", "COUNTER STANCE", "GALEFORCE"], stats: { hp: 138, atk: 70, mag: 63, def: 76, res: 75, spd: 57 }, sprite: "assets/134_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["CLAWS", "ZAP", "MURK", "SHADOW", "WINGS", "SHOCK PUNCH", "POISON CLOUD", "DAYDREAM", "ZAP TACKLE", "NIGHTMARE", "PETRIFY", "SHADOW AXE", "DARK CHOMP", "NEEDLE LANCE", "THUNDERCLAP", "HORN", "LIGHT CANNON", "OBLIVION", "TERRA CRUSH", "CLOBBER", "RECKLESS PUNCH"], passives: ["SUPERCHARGE", "FLIGHT", "CLOUD SEED", "RAINBOW AURA", "STALWART", "ROCK ARMOR", "PHANTOM", "TACTICIAN", "VICIOUS", "VENOMOUS", "CURSED", "CHAOS", "COUNTER STANCE", "GALEFORCE"], sprite: "assets/134_s.png" } },
 "135 Goregyle": { normal: { houses: ["Dragoon", "Ironclad"], moves: ["CLAWS", "BITE", "GRIND", "GUARD UP", "WINGS", "CRUSH", "HAMMER", "FORTIFY", "SKYDIVE", "SPIKY TAIL", "BULWARK", "PETRIFY", "TITAN BASH", "SKEWER", "WYVERN ASCENT", "METAL BALL", "CRUSHING JAWS", "STEEL BLADE", "BLACK STORM", "CLOBBER", "RECKLESS PUNCH"], passives: ["GUARD", "FLIGHT", "QUICK SHIELD", "BUSHIDO", "STALWART", "ROCK ARMOR", "OVERGUARD", "TACTICIAN", "VICIOUS", "METALSMITH", "STEEL SKIN", "DRAGOON SOUL", "COUNTER STANCE", "GALEFORCE"], stats: { hp: 164, atk: 100, mag: 82, def: 99, res: 96, spd: 78 }, sprite: "assets/135_n.png" }, sparkly: { houses: ["Nightwatch", "Whimsical"], moves: ["CLAWS", "ZAP", "MURK", "SHADOW", "WINGS", "SHOCK PUNCH", "POISON CLOUD", "DAYDREAM", "ZAP TACKLE", "NIGHTMARE", "PETRIFY", "SHADOW AXE", "DARK CHOMP", "NEEDLE LANCE", "THUNDERCLAP", "HORN", "LIGHT CANNON", "OBLIVION", "TERRA CRUSH", "CLOBBER", "RECKLESS PUNCH"], passives: ["SUPERCHARGE", "FLIGHT", "CLOUD SEED", "RAINBOW AURA", "STALWART", "ROCK ARMOR", "PHANTOM", "TACTICIAN", "VICIOUS", "VENOMOUS", "CURSED", "CHAOS", "COUNTER STANCE", "GALEFORCE"], sprite: "assets/135_s.png" } },
 "136 Caterbug": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "FIREBALL", "SCORCH", "PETAL", "SPORES", "POISON CLOUD", "BLOSSOM", "WILDFIRE", "WISPS", "FIRE TOWER", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "THUNDERCLAP", "WILD WIND", "FIRE FLOWER", "FIRE BEAM", "VOLCANO", "LIGHT SONG", "HEALING WIND", "RADIANCE"], passives: ["HOT HEAD", "REGROWTH", "SAPROLING", "SMOLDER", "RAINBOW AURA", "MORE SPORE", "MAX BURN", "MAX POLLEN", "CLERIC", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "SUNFLARE", "VENOMOUS"], stats: { hp: 102, atk: 35, mag: 63, def: 52, res: 59, spd: 58 }, sprite: "assets/136_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "GRIND", "BOLT", "DANCE", "METEOR", "FORTIFY", "DAYDREAM", "STARBOLT", "LIGHT SHIELD", "BULWARK", "METAL MAGIC", "TIDAL WAVE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "OBLIVION", "STARLIGHT", "LIGHT SONG", "MAELSTROM", "DOOMSDAY", "RADIANCE"], passives: ["SUPERCHARGE", "GUARD", "CLOUD SEED", "BARRIER", "RAINBOW AURA", "FLASHBANG", "CLERIC", "STEEL SKIN", "MAX POLLEN", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "QUICK SHIELD", "SONGBIRD"], sprite: "assets/136_s.png" } },
 "137 Lavalarva": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "FIREBALL", "SCORCH", "PETAL", "SPORES", "POISON CLOUD", "BLOSSOM", "WILDFIRE", "WISPS", "FIRE TOWER", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "THUNDERCLAP", "WILD WIND", "FIRE FLOWER", "FIRE BEAM", "VOLCANO", "LIGHT SONG", "HEALING WIND", "RADIANCE"], passives: ["HOT HEAD", "REGROWTH", "SAPROLING", "SMOLDER", "RAINBOW AURA", "MORE SPORE", "MAX BURN", "MAX POLLEN", "CLERIC", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "SUNFLARE", "VENOMOUS"], stats: { hp: 136, atk: 46, mag: 80, def: 68, res: 78, spd: 74 }, sprite: "assets/137_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "GRIND", "BOLT", "DANCE", "METEOR", "FORTIFY", "DAYDREAM", "STARBOLT", "LIGHT SHIELD", "BULWARK", "METAL MAGIC", "TIDAL WAVE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "OBLIVION", "STARLIGHT", "LIGHT SONG", "MAELSTROM", "DOOMSDAY", "RADIANCE"], passives: ["SUPERCHARGE", "GUARD", "CLOUD SEED", "BARRIER", "RAINBOW AURA", "FLASHBANG", "CLERIC", "STEEL SKIN", "MAX POLLEN", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "QUICK SHIELD", "SONGBIRD"], sprite: "assets/137_s.png" } },
 "138 Monarchfly": { normal: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "FIREBALL", "SCORCH", "PETAL", "SPORES", "POISON CLOUD", "BLOSSOM", "WILDFIRE", "WISPS", "FIRE TOWER", "NECTAR DRAIN", "LEAF STORM", "HARMONIZE", "THUNDERCLAP", "WILD WIND", "FIRE FLOWER", "FIRE BEAM", "VOLCANO", "LIGHT SONG", "HEALING WIND", "RADIANCE"], passives: ["HOT HEAD", "REGROWTH", "SAPROLING", "SMOLDER", "RAINBOW AURA", "MORE SPORE", "MAX BURN", "MAX POLLEN", "CLERIC", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "SUNFLARE", "VENOMOUS"], stats: { hp: 165, atk: 58, mag: 109, def: 91, res: 98, spd: 97 }, sprite: "assets/138_n.png" }, sparkly: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "GRIND", "BOLT", "DANCE", "METEOR", "FORTIFY", "DAYDREAM", "STARBOLT", "LIGHT SHIELD", "BULWARK", "METAL MAGIC", "TIDAL WAVE", "HARMONIZE", "METAL BALL", "THUNDERCLAP", "OBLIVION", "STARLIGHT", "LIGHT SONG", "MAELSTROM", "DOOMSDAY", "RADIANCE"], passives: ["SUPERCHARGE", "GUARD", "CLOUD SEED", "BARRIER", "RAINBOW AURA", "FLASHBANG", "CLERIC", "STEEL SKIN", "MAX POLLEN", "EXOSKELETON", "MANA GIFT", "HEALING GROVE", "QUICK SHIELD", "SONGBIRD"], sprite: "assets/138_s.png" } },
 "139 Gubble": { normal: { houses: ["Dragoon", "Mystic"], moves: ["NIBBLE", "FLARE", "MAGIC SONG", "KISS", "BITE", "ENERGY WIPE", "HEAT SHIELD", "MAGIC BLAST", "NULLIFY", "WYRMFLARE", "ARCANA", "FIRE TOWER", "TIME TRAVEL", "AETHER HEAL", "SPIKY TAIL", "HEX", "TERRA CRUSH", "LUSTER BEAM", "DRAGON BEAM", "GRAND AURA", "CRUSHING JAWS"], passives: ["SOUL BLASTER", "ELASTIC", "DRAGON EYE", "RES BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "DRAGOON SOUL", "BARRIER", "SUNFLARE", "AUTO FLARE", "HOT HEAD", "TACTICIAN", "MANA GIFT"], stats: { hp: 95, atk: 40, mag: 60, def: 58, res: 61, spd: 50 }, sprite: "assets/139_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["NIBBLE", "PETAL", "METEOR", "BOLT", "WAVE SPLASH", "SPORES", "HEAT SHIELD", "STARBOLT", "BLOSSOM", "WILD WIND", "ROCK SPELL", "FIRE TOWER", "SOUL PUNCH", "WOODLAND STEP", "NECTAR DRAIN", "LEAF STORM", "HEALING WIND", "SEISMIC PULSE", "LEAF BEAM", "WILDGROWTH", "CACTUS BASH"], passives: ["LIMIT BREAK", "BRUISER", "HEAVY PUNCHER", "DEF BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "REGROWTH", "BARRIER", "SUNFLARE", "MAX POISON", "HOT HEAD", "TACTICIAN", "SLUGGER"], sprite: "assets/139_s.png" } },
 "140 Gyoshi": { normal: { houses: ["Dragoon", "Mystic"], moves: ["NIBBLE", "FLARE", "MAGIC SONG", "KISS", "BITE", "ENERGY WIPE", "HEAT SHIELD", "MAGIC BLAST", "NULLIFY", "WYRMFLARE", "ARCANA", "FIRE TOWER", "TIME TRAVEL", "AETHER HEAL", "SPIKY TAIL", "HEX", "TERRA CRUSH", "LUSTER BEAM", "DRAGON BEAM", "GRAND AURA", "CRUSHING JAWS"], passives: ["SOUL BLASTER", "ELASTIC", "DRAGON EYE", "RES BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "DRAGOON SOUL", "BARRIER", "SUNFLARE", "AUTO FLARE", "HOT HEAD", "TACTICIAN", "MANA GIFT"], stats: { hp: 121, atk: 54, mag: 79, def: 71, res: 85, spd: 61 }, sprite: "assets/140_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["NIBBLE", "PETAL", "METEOR", "BOLT", "WAVE SPLASH", "SPORES", "HEAT SHIELD", "STARBOLT", "BLOSSOM", "WILD WIND", "ROCK SPELL", "FIRE TOWER", "SOUL PUNCH", "WOODLAND STEP", "NECTAR DRAIN", "LEAF STORM", "HEALING WIND", "SEISMIC PULSE", "LEAF BEAM", "WILDGROWTH", "CACTUS BASH"], passives: ["LIMIT BREAK", "BRUISER", "HEAVY PUNCHER", "DEF BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "REGROWTH", "BARRIER", "SUNFLARE", "MAX POISON", "HOT HEAD", "TACTICIAN", "SLUGGER"], sprite: "assets/140_s.png" } },
 "141 Bubblegon": { normal: { houses: ["Dragoon", "Mystic"], moves: ["NIBBLE", "FLARE", "MAGIC SONG", "KISS", "BITE", "ENERGY WIPE", "HEAT SHIELD", "MAGIC BLAST", "NULLIFY", "WYRMFLARE", "ARCANA", "FIRE TOWER", "TIME TRAVEL", "AETHER HEAL", "SPIKY TAIL", "HEX", "TERRA CRUSH", "LUSTER BEAM", "DRAGON BEAM", "GRAND AURA", "CRUSHING JAWS"], passives: ["SOUL BLASTER", "ELASTIC", "DRAGON EYE", "RES BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "DRAGOON SOUL", "BARRIER", "SUNFLARE", "AUTO FLARE", "HOT HEAD", "TACTICIAN", "MANA GIFT"], stats: { hp: 166, atk: 74, mag: 100, def: 96, res: 102, spd: 80 }, sprite: "assets/141_n.png" }, sparkly: { houses: ["Brawler", "Overgrowth"], moves: ["NIBBLE", "PETAL", "METEOR", "BOLT", "WAVE SPLASH", "SPORES", "HEAT SHIELD", "STARBOLT", "BLOSSOM", "WILD WIND", "ROCK SPELL", "FIRE TOWER", "SOUL PUNCH", "WOODLAND STEP", "NECTAR DRAIN", "LEAF STORM", "HEALING WIND", "SEISMIC PULSE", "LEAF BEAM", "WILDGROWTH", "CACTUS BASH"], passives: ["LIMIT BREAK", "BRUISER", "HEAVY PUNCHER", "DEF BREAKER", "QUICK SHIELD", "RAINBOW AURA", "BLUBBER", "REGROWTH", "BARRIER", "SUNFLARE", "MAX POISON", "HOT HEAD", "TACTICIAN", "SLUGGER"], sprite: "assets/141_s.png" } },
 "142 Tanooki": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["BONK", "PUMMEL", "ROOT", "PETAL", "BLOSSOM", "BERSERK", "THWACK", "BIG BRAWL", "WOODLAND STEP", "JUGGERNAUT", "BELLY FLOP", "BOULDER BREAK", "WILDGROWTH", "LEAF STORM", "ROCK SPELL", "HARMONIZE", "HEALING WIND", "TERRA CRUSH", "LEAF BEAM", "CACTUS BASH", "GRAND AURA"], passives: ["CHUBBY", "REGROWTH", "ROCK ARMOR", "SAPROLING", "HEALING GROVE", "COPYCAT", "BRUISER", "REGEN SCALES", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], stats: { hp: 111, atk: 42, mag: 39, def: 66, res: 69, spd: 40 }, sprite: "assets/142_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["BONK", "MURK", "TORRENT", "DOUBLE BUBBLE", "LIGHT RAIN", "POISON BITE", "SKY CANNON", "REND", "GLACIAL ORBS", "SHADOW AXE", "AQUA LANCE", "FROST PUNCH", "MAELSTROM", "TIDAL WAVE", "NIGHTMARE", "HARMONIZE", "BLIZZARD BEAM", "STEAM SHOOT", "DARK CHOMP", "BLIZZARD LANCE", "GRAND AURA"], passives: ["CHUBBY", "SEASHORE", "CURSED", "TOXIC BODY", "HEALING GROVE", "COPYCAT", "PHANTOM", "CALM MIST", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], sprite: "assets/142_s.png" } },
 "143 Tanuko": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["BONK", "PUMMEL", "ROOT", "PETAL", "BLOSSOM", "BERSERK", "THWACK", "BIG BRAWL", "WOODLAND STEP", "JUGGERNAUT", "BELLY FLOP", "BOULDER BREAK", "WILDGROWTH", "LEAF STORM", "ROCK SPELL", "HARMONIZE", "HEALING WIND", "TERRA CRUSH", "LEAF BEAM", "CACTUS BASH", "GRAND AURA"], passives: ["CHUBBY", "REGROWTH", "ROCK ARMOR", "SAPROLING", "HEALING GROVE", "COPYCAT", "BRUISER", "REGEN SCALES", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], stats: { hp: 150, atk: 53, mag: 52, def: 80, res: 87, spd: 48 }, sprite: "assets/143_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["BONK", "MURK", "TORRENT", "DOUBLE BUBBLE", "LIGHT RAIN", "POISON BITE", "SKY CANNON", "REND", "GLACIAL ORBS", "SHADOW AXE", "AQUA LANCE", "FROST PUNCH", "MAELSTROM", "TIDAL WAVE", "NIGHTMARE", "HARMONIZE", "BLIZZARD BEAM", "STEAM SHOOT", "DARK CHOMP", "BLIZZARD LANCE", "GRAND AURA"], passives: ["CHUBBY", "SEASHORE", "CURSED", "TOXIC BODY", "HEALING GROVE", "COPYCAT", "PHANTOM", "CALM MIST", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], sprite: "assets/143_s.png" } },
 "144 Tanukuma": { normal: { houses: ["Brawler", "Overgrowth"], moves: ["BONK", "PUMMEL", "ROOT", "PETAL", "BLOSSOM", "BERSERK", "THWACK", "BIG BRAWL", "WOODLAND STEP", "JUGGERNAUT", "BELLY FLOP", "BOULDER BREAK", "WILDGROWTH", "LEAF STORM", "ROCK SPELL", "HARMONIZE", "HEALING WIND", "TERRA CRUSH", "LEAF BEAM", "CACTUS BASH", "GRAND AURA"], passives: ["CHUBBY", "REGROWTH", "ROCK ARMOR", "SAPROLING", "HEALING GROVE", "COPYCAT", "BRUISER", "REGEN SCALES", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], stats: { hp: 200, atk: 73, mag: 62, def: 107, res: 105, spd: 60 }, sprite: "assets/144_n.png" }, sparkly: { houses: ["Atlantian", "Nightwatch"], moves: ["BONK", "MURK", "TORRENT", "DOUBLE BUBBLE", "LIGHT RAIN", "POISON BITE", "SKY CANNON", "REND", "GLACIAL ORBS", "SHADOW AXE", "AQUA LANCE", "FROST PUNCH", "MAELSTROM", "TIDAL WAVE", "NIGHTMARE", "HARMONIZE", "BLIZZARD BEAM", "STEAM SHOOT", "DARK CHOMP", "BLIZZARD LANCE", "GRAND AURA"], passives: ["CHUBBY", "SEASHORE", "CURSED", "TOXIC BODY", "HEALING GROVE", "COPYCAT", "PHANTOM", "CALM MIST", "PROTECTOR", "FOREST GUARD", "BIG HEART", "LONG REST", "STALWART", "BLUBBER"], sprite: "assets/144_s.png" } },
 "145 Smoldodo": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "SCORCH", "BITE", "FLARE", "BLAZE BLAST", "WINGS", "CHOMP", "FIRE BREATH", "TALONS", "SKYDIVE", "FIERY HORNS", "DRACO BITE", "VOLCANO", "SPIKY TAIL", "BARRAGE", "WYRMFLARE", "CRUSHING JAWS", "ERUPTION", "DRAGON BEAM", "CLOBBER", "FIRE BEAM"], passives: ["ANIMATED", "SMOLDER", "FIRE TALONS", "DRAGON EYE", "FERAL", "SHARP TEETH", "WARP SPEED", "APEX MON", "MAX BURN", "BUSHIDO", "WILD HEART", "SUNFLARE", "LIMIT BREAK", "DRAGOON SOUL"], stats: { hp: 94, atk: 74, mag: 46, def: 50, res: 50, spd: 58 }, sprite: "assets/145_n.png" }, sparkly: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "TORRENT", "BONK", "PUNCH", "AQUALUNG", "WINGS", "SKY CANNON", "TAIL SLAM", "TALONS", "FROST PUNCH", "AQUA LANCE", "NEEDLE LANCE", "TERRA CRUSH", "STEAM SHOOT", "BARRAGE", "HORN", "BLIZZARD LANCE", "RECKLESS PUNCH", "DARK CHOMP", "CLOBBER", "VOLCANO"], passives: ["ANIMATED", "CALM MIST", "BLUBBER", "DRENCH", "FERAL", "HOT WATER", "WARP SPEED", "APEX MON", "SOUL BLASTER", "SPELLSHIELD", "WILD HEART", "SEASHORE", "LIMIT BREAK", "WONDER CHIRP"], sprite: "assets/145_s.png" } },
 "146 Opyryx": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "SCORCH", "BITE", "FLARE", "BLAZE BLAST", "WINGS", "CHOMP", "FIRE BREATH", "TALONS", "SKYDIVE", "FIERY HORNS", "DRACO BITE", "VOLCANO", "SPIKY TAIL", "BARRAGE", "WYRMFLARE", "CRUSHING JAWS", "ERUPTION", "DRAGON BEAM", "CLOBBER", "FIRE BEAM"], passives: ["ANIMATED", "SMOLDER", "FIRE TALONS", "DRAGON EYE", "FERAL", "SHARP TEETH", "WARP SPEED", "APEX MON", "MAX BURN", "BUSHIDO", "WILD HEART", "SUNFLARE", "LIMIT BREAK", "DRAGOON SOUL"], stats: { hp: 124, atk: 91, mag: 56, def: 64, res: 64, spd: 81 }, sprite: "assets/146_n.png" }, sparkly: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "TORRENT", "BONK", "PUNCH", "AQUALUNG", "WINGS", "SKY CANNON", "TAIL SLAM", "TALONS", "FROST PUNCH", "AQUA LANCE", "NEEDLE LANCE", "TERRA CRUSH", "STEAM SHOOT", "BARRAGE", "HORN", "BLIZZARD LANCE", "RECKLESS PUNCH", "DARK CHOMP", "CLOBBER", "VOLCANO"], passives: ["ANIMATED", "CALM MIST", "BLUBBER", "DRENCH", "FERAL", "HOT WATER", "WARP SPEED", "APEX MON", "SOUL BLASTER", "SPELLSHIELD", "WILD HEART", "SEASHORE", "LIMIT BREAK", "WONDER CHIRP"], sprite: "assets/146_s.png" } },
 "147 Ignychus": { normal: { houses: ["Dragoon", "Fireborn"], moves: ["CLAWS", "SCORCH", "BITE", "FLARE", "BLAZE BLAST", "WINGS", "CHOMP", "FIRE BREATH", "TALONS", "SKYDIVE", "FIERY HORNS", "DRACO BITE", "VOLCANO", "SPIKY TAIL", "BARRAGE", "WYRMFLARE", "CRUSHING JAWS", "ERUPTION", "DRAGON BEAM", "CLOBBER", "FIRE BEAM"], passives: ["ANIMATED", "SMOLDER", "FIRE TALONS", "DRAGON EYE", "FERAL", "SHARP TEETH", "WARP SPEED", "APEX MON", "MAX BURN", "BUSHIDO", "WILD HEART", "SUNFLARE", "LIMIT BREAK", "DRAGOON SOUL"], stats: { hp: 166, atk: 113, mag: 75, def: 83, res: 83, spd: 100 }, sprite: "assets/147_n.png" }, sparkly: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "TORRENT", "BONK", "PUNCH", "AQUALUNG", "WINGS", "SKY CANNON", "TAIL SLAM", "TALONS", "FROST PUNCH", "AQUA LANCE", "NEEDLE LANCE", "TERRA CRUSH", "STEAM SHOOT", "BARRAGE", "HORN", "BLIZZARD LANCE", "RECKLESS PUNCH", "DARK CHOMP", "CLOBBER", "VOLCANO"], passives: ["ANIMATED", "CALM MIST", "BLUBBER", "DRENCH", "FERAL", "HOT WATER", "WARP SPEED", "APEX MON", "SOUL BLASTER", "SPELLSHIELD", "WILD HEART", "SEASHORE", "LIMIT BREAK", "WONDER CHIRP"], sprite: "assets/147_s.png" } },
 "148 Blubbo": { normal: { houses: ["Atlantian", "Brawler"], moves: ["STAB", "TORRENT", "UPPERCUT", "PUMMEL", "AQUALUNG", "SKY CANNON", "BIG BRAWL", "QUADRA LANCE", "AQUA LANCE", "FROST PUNCH", "HORN", "BOULDER BREAK", "BLIZZARD LANCE", "TIDAL WAVE", "SOUL PUNCH", "NEEDLE LANCE", "SNEAKY STRIKES", "RECKLESS PUNCH", "TERRA CRUSH", "CLOBBER", "MAELSTROM"], passives: ["BLUBBER", "BRUISER", "DEF BREAKER", "HEAVY PUNCHER", "LANCER", "SLUGGER", "SEASHORE", "LIMIT BREAK", "DRENCH", "CANNONEER", "CHUBBY", "ROCK ARMOR", "BERSERKER", "LEVIATHAN"], stats: { hp: 90, atk: 67, mag: 47, def: 54, res: 53, spd: 52 }, sprite: "assets/148_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "MURK", "GRIND", "SHARDS", "POISON BITE", "POISON CLOUD", "HAMMER", "QUADRA LANCE", "SHADOW AXE", "NIGHTMARE", "HORN", "SKEWER", "DARK CHOMP", "RAZOR", "METAL BALL", "NEEDLE LANCE", "STEEL BLADE", "TITAN BASH", "RECKLESS PUNCH", "CLOBBER", "VOLCANO"], passives: ["CURSED", "GUARD", "METALSMITH", "BARRIER", "LANCER", "HEAVY PLATE", "VENOMOUS", "OVERGUARD", "RANDOM POISON", "PHANTOM", "QUICK SHIELD", "TOXIC BODY", "CHUBBY", "LEVIATHAN"], sprite: "assets/148_s.png" } },
 "149 Narwelt": { normal: { houses: ["Atlantian", "Brawler"], moves: ["STAB", "TORRENT", "UPPERCUT", "PUMMEL", "AQUALUNG", "SKY CANNON", "BIG BRAWL", "QUADRA LANCE", "AQUA LANCE", "FROST PUNCH", "HORN", "BOULDER BREAK", "BLIZZARD LANCE", "TIDAL WAVE", "SOUL PUNCH", "NEEDLE LANCE", "SNEAKY STRIKES", "RECKLESS PUNCH", "TERRA CRUSH", "CLOBBER", "MAELSTROM"], passives: ["BLUBBER", "BRUISER", "DEF BREAKER", "HEAVY PUNCHER", "LANCER", "SLUGGER", "SEASHORE", "LIMIT BREAK", "DRENCH", "CANNONEER", "CHUBBY", "ROCK ARMOR", "BERSERKER", "LEVIATHAN"], stats: { hp: 121, atk: 84, mag: 60, def: 72, res: 67, spd: 68 }, sprite: "assets/149_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "MURK", "GRIND", "SHARDS", "POISON BITE", "POISON CLOUD", "HAMMER", "QUADRA LANCE", "SHADOW AXE", "NIGHTMARE", "HORN", "SKEWER", "DARK CHOMP", "RAZOR", "METAL BALL", "NEEDLE LANCE", "STEEL BLADE", "TITAN BASH", "RECKLESS PUNCH", "CLOBBER", "VOLCANO"], passives: ["CURSED", "GUARD", "METALSMITH", "BARRIER", "LANCER", "HEAVY PLATE", "VENOMOUS", "OVERGUARD", "RANDOM POISON", "PHANTOM", "QUICK SHIELD", "TOXIC BODY", "CHUBBY", "LEVIATHAN"], sprite: "assets/149_s.png" } },
 "150 Narwallop": { normal: { houses: ["Atlantian", "Brawler"], moves: ["STAB", "TORRENT", "UPPERCUT", "PUMMEL", "AQUALUNG", "SKY CANNON", "BIG BRAWL", "QUADRA LANCE", "AQUA LANCE", "FROST PUNCH", "HORN", "BOULDER BREAK", "BLIZZARD LANCE", "TIDAL WAVE", "SOUL PUNCH", "NEEDLE LANCE", "SNEAKY STRIKES", "RECKLESS PUNCH", "TERRA CRUSH", "CLOBBER", "MAELSTROM"], passives: ["BLUBBER", "BRUISER", "DEF BREAKER", "HEAVY PUNCHER", "LANCER", "SLUGGER", "SEASHORE", "LIMIT BREAK", "DRENCH", "CANNONEER", "CHUBBY", "ROCK ARMOR", "BERSERKER", "LEVIATHAN"], stats: { hp: 154, atk: 109, mag: 78, def: 92, res: 92, spd: 86 }, sprite: "assets/150_n.png" }, sparkly: { houses: ["Ironclad", "Nightwatch"], moves: ["STAB", "MURK", "GRIND", "SHARDS", "POISON BITE", "POISON CLOUD", "HAMMER", "QUADRA LANCE", "SHADOW AXE", "NIGHTMARE", "HORN", "SKEWER", "DARK CHOMP", "RAZOR", "METAL BALL", "NEEDLE LANCE", "STEEL BLADE", "TITAN BASH", "RECKLESS PUNCH", "CLOBBER", "VOLCANO"], passives: ["CURSED", "GUARD", "METALSMITH", "BARRIER", "LANCER", "HEAVY PLATE", "VENOMOUS", "OVERGUARD", "RANDOM POISON", "PHANTOM", "QUICK SHIELD", "TOXIC BODY", "CHUBBY", "LEVIATHAN"], sprite: "assets/150_s.png" } },
 "151 Grinnlin": { normal: { houses: ["Nightwatch"], moves: ["STAB", "POISON PUNCH", "MURK", "SHADE", "POISON BITE", "SPORES", "POISON CLOUD", "ENERGY WIPE", "LEAF STORM", "NIGHTMARE", "WILD WIND", "HEX", "SNEAKY STRIKES", "SHADOW AXE", "ENDLESS VINES", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LEAF BEAM", "DARK CHOMP", "EXPLODE"], passives: ["SCOUNDREL", "MAX POISON", "RANDOM POISON", "VENOMOUS", "STINKY", "SLUDGE", "CHAOS", "MORE SPORE", "WARP SPEED", "COPYCAT", "SHADOW GIFT", "SAPROLING", "LUCKY CHARM", "TOXIC BODY"], stats: { hp: 91, atk: 57, mag: 64, def: 44, res: 52, spd: 62 }, sprite: "assets/151_n.png" }, sparkly: { houses: ["Dragoon"], moves: ["STAB", "UPPERCUT", "BITE", "FLARE", "CHOMP", "QUAKE", "CRUSH", "ENERGY WIPE", "WYRMFLARE", "SKYDIVE", "SOUL PUNCH", "HEX", "RECKLESS PUNCH", "DRACO BITE", "BOULDER BREAK", "TIME BREAK", "SEISMIC PULSE", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "EXPLODE"], passives: ["SCOUNDREL", "DRAGOON SOUL", "LIMIT BREAK", "KAIJU STANCE", "STINKY", "ROCK ARMOR", "BUSHIDO", "HEAVY PUNCHER", "WARP SPEED", "COPYCAT", "BRUISER", "BERSERKER", "LUCKY CHARM", "DEF BREAKER"], sprite: "assets/151_s.png" } },
 "152 Gobjank": { normal: { houses: ["Nightwatch", "Overgrowth"], moves: ["STAB", "POISON PUNCH", "MURK", "SHADE", "POISON BITE", "SPORES", "POISON CLOUD", "ENERGY WIPE", "LEAF STORM", "NIGHTMARE", "WILD WIND", "HEX", "SNEAKY STRIKES", "SHADOW AXE", "ENDLESS VINES", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LEAF BEAM", "DARK CHOMP", "EXPLODE"], passives: ["SCOUNDREL", "MAX POISON", "RANDOM POISON", "VENOMOUS", "STINKY", "SLUDGE", "CHAOS", "MORE SPORE", "WARP SPEED", "COPYCAT", "SHADOW GIFT", "SAPROLING", "LUCKY CHARM", "TOXIC BODY"], stats: { hp: 117, atk: 69, mag: 81, def: 58, res: 72, spd: 85 }, sprite: "assets/152_n.png" }, sparkly: { houses: ["Brawler", "Dragoon"], moves: ["STAB", "UPPERCUT", "BITE", "FLARE", "CHOMP", "QUAKE", "CRUSH", "ENERGY WIPE", "WYRMFLARE", "SKYDIVE", "SOUL PUNCH", "HEX", "RECKLESS PUNCH", "DRACO BITE", "BOULDER BREAK", "TIME BREAK", "SEISMIC PULSE", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "EXPLODE"], passives: ["SCOUNDREL", "DRAGOON SOUL", "LIMIT BREAK", "KAIJU STANCE", "STINKY", "ROCK ARMOR", "BUSHIDO", "HEAVY PUNCHER", "WARP SPEED", "COPYCAT", "BRUISER", "BERSERKER", "LUCKY CHARM", "DEF BREAKER"], sprite: "assets/152_s.png" } },
 "153 Gobsmurk": { normal: { houses: ["Nightwatch", "Overgrowth"], moves: ["STAB", "POISON PUNCH", "MURK", "SHADE", "POISON BITE", "SPORES", "POISON CLOUD", "ENERGY WIPE", "LEAF STORM", "NIGHTMARE", "WILD WIND", "HEX", "SNEAKY STRIKES", "SHADOW AXE", "ENDLESS VINES", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LEAF BEAM", "DARK CHOMP", "EXPLODE"], passives: ["SCOUNDREL", "MAX POISON", "RANDOM POISON", "VENOMOUS", "STINKY", "SLUDGE", "CHAOS", "MORE SPORE", "WARP SPEED", "COPYCAT", "SHADOW GIFT", "SAPROLING", "LUCKY CHARM", "TOXIC BODY"], stats: { hp: 151, atk: 93, mag: 107, def: 81, res: 85, spd: 111 }, sprite: "assets/153_n.png" }, sparkly: { houses: ["Brawler", "Dragoon"], moves: ["STAB", "UPPERCUT", "BITE", "FLARE", "CHOMP", "QUAKE", "CRUSH", "ENERGY WIPE", "WYRMFLARE", "SKYDIVE", "SOUL PUNCH", "HEX", "RECKLESS PUNCH", "DRACO BITE", "BOULDER BREAK", "TIME BREAK", "SEISMIC PULSE", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "EXPLODE"], passives: ["SCOUNDREL", "DRAGOON SOUL", "LIMIT BREAK", "KAIJU STANCE", "STINKY", "ROCK ARMOR", "BUSHIDO", "HEAVY PUNCHER", "WARP SPEED", "COPYCAT", "BRUISER", "BERSERKER", "LUCKY CHARM", "DEF BREAKER"], sprite: "assets/153_s.png" } },
 "154 Cacoto": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["SHARDS", "ROOT", "BRAMBLE", "GUARD UP", "SPORES", "BLOSSOM", "FORTIFY", "QUADRA LANCE", "NEEDLE LANCE", "ENDLESS VINES", "BULWARK", "SHRAPNEL", "CACTUS BASH", "LEAF STORM", "SKEWER", "HARMONIZE", "WILDGROWTH", "HEALING WIND", "TITAN BASH", "LEAF BEAM", "GRAND AURA"], passives: ["REGROWTH", "QUICK SHIELD", "SAPROLING", "SLUDGE", "OVERGUARD", "CURSED", "HEALING GROVE", "MAX POISON", "STEEL SKIN", "LANCER", "REGEN SCALES", "TANK", "PROTECTOR", "CLOUD SEED"], stats: { hp: 107, atk: 45, mag: 54, def: 54, res: 62, spd: 44 }, sprite: "assets/154_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "DANCE", "STARBOLT", "DAYDREAM", "HEAT SHIELD", "MAGIC BLAST", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "AETHER HEAL", "LIGHT CANNON", "THUNDERCLAP", "HEX", "HARMONIZE", "RADIANCE", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "GRAND AURA"], passives: ["RAINBOW AURA", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED", "MANA GIFT", "CURSED", "HEALING GROVE", "SOUL BLASTER", "RES BREAKER", "LANCER", "CLERIC", "WONDER CHIRP", "PROTECTOR", "QUICK SHIELD"], sprite: "assets/154_s.png" } },
 "155 Cacotid": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["SHARDS", "ROOT", "BRAMBLE", "GUARD UP", "SPORES", "BLOSSOM", "FORTIFY", "QUADRA LANCE", "NEEDLE LANCE", "ENDLESS VINES", "BULWARK", "SHRAPNEL", "CACTUS BASH", "LEAF STORM", "SKEWER", "HARMONIZE", "WILDGROWTH", "HEALING WIND", "TITAN BASH", "LEAF BEAM", "GRAND AURA"], passives: ["REGROWTH", "QUICK SHIELD", "SAPROLING", "SLUDGE", "OVERGUARD", "CURSED", "HEALING GROVE", "MAX POISON", "STEEL SKIN", "LANCER", "REGEN SCALES", "TANK", "PROTECTOR", "CLOUD SEED"], stats: { hp: 149, atk: 54, mag: 67, def: 73, res: 72, spd: 63 }, sprite: "assets/155_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "DANCE", "STARBOLT", "DAYDREAM", "HEAT SHIELD", "MAGIC BLAST", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "AETHER HEAL", "LIGHT CANNON", "THUNDERCLAP", "HEX", "HARMONIZE", "RADIANCE", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "GRAND AURA"], passives: ["RAINBOW AURA", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED", "MANA GIFT", "CURSED", "HEALING GROVE", "SOUL BLASTER", "RES BREAKER", "LANCER", "CLERIC", "WONDER CHIRP", "PROTECTOR", "QUICK SHIELD"], sprite: "assets/155_s.png" } },
 "156 Cacoton": { normal: { houses: ["Ironclad", "Overgrowth"], moves: ["SHARDS", "ROOT", "BRAMBLE", "GUARD UP", "SPORES", "BLOSSOM", "FORTIFY", "QUADRA LANCE", "NEEDLE LANCE", "ENDLESS VINES", "BULWARK", "SHRAPNEL", "CACTUS BASH", "LEAF STORM", "SKEWER", "HARMONIZE", "WILDGROWTH", "HEALING WIND", "TITAN BASH", "LEAF BEAM", "GRAND AURA"], passives: ["REGROWTH", "QUICK SHIELD", "SAPROLING", "SLUDGE", "OVERGUARD", "CURSED", "HEALING GROVE", "MAX POISON", "STEEL SKIN", "LANCER", "REGEN SCALES", "TANK", "PROTECTOR", "CLOUD SEED"], stats: { hp: 178, atk: 73, mag: 87, def: 105, res: 95, spd: 78 }, sprite: "assets/156_n.png" }, sparkly: { houses: ["Mystic", "Whimsical"], moves: ["KISS", "ZAP", "STAR", "DANCE", "STARBOLT", "DAYDREAM", "HEAT SHIELD", "MAGIC BLAST", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "AETHER HEAL", "LIGHT CANNON", "THUNDERCLAP", "HEX", "HARMONIZE", "RADIANCE", "LIGHT SONG", "LUSTER BEAM", "STARLIGHT", "GRAND AURA"], passives: ["RAINBOW AURA", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED", "MANA GIFT", "CURSED", "HEALING GROVE", "SOUL BLASTER", "RES BREAKER", "LANCER", "CLERIC", "WONDER CHIRP", "PROTECTOR", "QUICK SHIELD"], sprite: "assets/156_s.png" } },
 "157 Chicky": { normal: { houses: ["Mystic", "Whimsical"], moves: ["NIBBLE", "BOLT", "PSIONIC", "ZAP", "GLITTER", "WINGS", "ENERGY WIPE", "FAERIE FIRE", "HEX", "THUNDERCLAP", "TIME BREAK", "TALONS", "DARK SONG", "ZAP TACKLE", "ARCANA", "BARRAGE", "LIGHT CANNON", "STARLIGHT", "LUSTER BEAM", "DOOMSDAY", "EXPLODE"], passives: ["FLASHBANG", "CHAOS", "ANIMATED", "RES BREAKER", "CRITICAL EYE", "STINKY", "SCOUNDREL", "WONDER CHIRP", "SUPERCHARGE", "AUTO BOLT", "WARP SPEED", "FLIGHT", "RAINBOW AURA", "APOCALYPSE"], stats: { hp: 91, atk: 49, mag: 61, def: 47, res: 54, spd: 64 }, sprite: "assets/157_n.png" }, sparkly: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "UPPERCUT", "METEOR", "PUMMEL", "TANTRUM", "WINGS", "RAZOR", "HAMMER", "SOUL PUNCH", "ROCK SPELL", "SKEWER", "TALONS", "SEISMIC PULSE", "BOULDER BREAK", "METAL MAGIC", "BARRAGE", "RECKLESS PUNCH", "TERRA CRUSH", "STEEL BLADE", "DOOMSDAY", "EXPLODE"], passives: ["HEAVY PUNCHER", "ANIMATED", "CHAOS", "GUARD", "CRITICAL EYE", "STINKY", "SCOUNDREL", "BARRIER", "BRUISER", "CURSED", "WARP SPEED", "FLIGHT", "DEF BREAKER", "APOCALYPSE"], sprite: "assets/157_s.png" } },
 "158 Silligoose": { normal: { houses: ["Mystic", "Whimsical"], moves: ["NIBBLE", "BOLT", "PSIONIC", "ZAP", "GLITTER", "WINGS", "ENERGY WIPE", "FAERIE FIRE", "HEX", "THUNDERCLAP", "TIME BREAK", "TALONS", "DARK SONG", "ZAP TACKLE", "ARCANA", "BARRAGE", "LIGHT CANNON", "STARLIGHT", "LUSTER BEAM", "DOOMSDAY", "EXPLODE"], passives: ["FLASHBANG", "CHAOS", "ANIMATED", "RES BREAKER", "CRITICAL EYE", "STINKY", "SCOUNDREL", "WONDER CHIRP", "SUPERCHARGE", "AUTO BOLT", "WARP SPEED", "FLIGHT", "RAINBOW AURA", "APOCALYPSE"], stats: { hp: 120, atk: 63, mag: 78, def: 59, res: 70, spd: 85 }, sprite: "assets/158_n.png" }, sparkly: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "UPPERCUT", "METEOR", "PUMMEL", "TANTRUM", "WINGS", "RAZOR", "HAMMER", "SOUL PUNCH", "ROCK SPELL", "SKEWER", "TALONS", "SEISMIC PULSE", "BOULDER BREAK", "METAL MAGIC", "BARRAGE", "RECKLESS PUNCH", "TERRA CRUSH", "STEEL BLADE", "DOOMSDAY", "EXPLODE"], passives: ["HEAVY PUNCHER", "ANIMATED", "CHAOS", "GUARD", "CRITICAL EYE", "STINKY", "SCOUNDREL", "BARRIER", "BRUISER", "CURSED", "WARP SPEED", "FLIGHT", "DEF BREAKER", "APOCALYPSE"], sprite: "assets/158_s.png" } },
 "159 Doomchicken": { normal: { houses: ["Mystic", "Whimsical"], moves: ["NIBBLE", "BOLT", "PSIONIC", "ZAP", "GLITTER", "WINGS", "ENERGY WIPE", "FAERIE FIRE", "HEX", "THUNDERCLAP", "TIME BREAK", "TALONS", "DARK SONG", "ZAP TACKLE", "ARCANA", "BARRAGE", "LIGHT CANNON", "STARLIGHT", "LUSTER BEAM", "DOOMSDAY", "EXPLODE"], passives: ["FLASHBANG", "CHAOS", "ANIMATED", "RES BREAKER", "CRITICAL EYE", "STINKY", "SCOUNDREL", "WONDER CHIRP", "SUPERCHARGE", "AUTO BOLT", "WARP SPEED", "FLIGHT", "RAINBOW AURA", "APOCALYPSE"], stats: { hp: 145, atk: 89, mag: 107, def: 79, res: 95, spd: 105 }, sprite: "assets/159_n.png" }, sparkly: { houses: ["Brawler", "Ironclad"], moves: ["NIBBLE", "UPPERCUT", "METEOR", "PUMMEL", "TANTRUM", "WINGS", "RAZOR", "HAMMER", "SOUL PUNCH", "ROCK SPELL", "SKEWER", "TALONS", "SEISMIC PULSE", "BOULDER BREAK", "METAL MAGIC", "BARRAGE", "RECKLESS PUNCH", "TERRA CRUSH", "STEEL BLADE", "DOOMSDAY", "EXPLODE"], passives: ["HEAVY PUNCHER", "ANIMATED", "CHAOS", "GUARD", "CRITICAL EYE", "STINKY", "SCOUNDREL", "BARRIER", "BRUISER", "CURSED", "WARP SPEED", "FLIGHT", "DEF BREAKER", "APOCALYPSE"], sprite: "assets/159_s.png" } },
 "160 Glibat": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["CLAWS", "MURK", "SHADE", "PSIONIC", "ENERGY WIPE", "WINGS", "POISON BITE", "MAGIC BLAST", "WILD WIND", "LICK", "NIGHTMARE", "SHADOW AXE", "TIME TRAVEL", "HEX", "TIME BREAK", "ARCANA", "DARK CHOMP", "OBLIVION", "DARK SONG", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["VENOMOUS", "RANDOM POISON", "TOXIC BODY", "CURSED", "RES BREAKER", "CLOUD SEED", "CRITICAL EYE", "DARK HARVEST", "TACTICIAN", "SHARP TEETH", "SCOUNDREL", "WARP SPEED", "MAX POISON", "BIG TONGUE"], stats: { hp: 92, atk: 44, mag: 65, def: 44, res: 54, spd: 67 }, sprite: "assets/160_n.png" }, sparkly: { houses: ["Overgrowth", "Whimsical"], moves: ["CLAWS", "PETAL", "BOLT", "DANCE", "METEOR", "STARBOLT", "SPORES", "DAYDREAM", "WILD WIND", "NECTAR DRAIN", "FIRE TOWER", "TIDAL WAVE", "THUNDERCLAP", "LEAF STORM", "LIGHT SHIELD", "WOODLAND STEP", "RADIANCE", "LEAF BEAM", "STARLIGHT", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["CRITICAL EYE", "REGROWTH", "SAPROLING", "SLUDGE", "RAINBOW AURA", "CLOUD SEED", "TACTICIAN", "REGEN SCALES", "FLASHBANG", "SUPERCHARGE", "MAX POISON", "WARP SPEED", "SCOUNDREL", "MORE SPORE"], sprite: "assets/160_s.png" } },
 "161 Hexbat": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["CLAWS", "MURK", "SHADE", "PSIONIC", "ENERGY WIPE", "WINGS", "POISON BITE", "MAGIC BLAST", "WILD WIND", "LICK", "NIGHTMARE", "SHADOW AXE", "TIME TRAVEL", "HEX", "TIME BREAK", "ARCANA", "DARK CHOMP", "OBLIVION", "DARK SONG", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["VENOMOUS", "RANDOM POISON", "TOXIC BODY", "CURSED", "RES BREAKER", "CLOUD SEED", "CRITICAL EYE", "DARK HARVEST", "TACTICIAN", "SHARP TEETH", "SCOUNDREL", "WARP SPEED", "MAX POISON", "BIG TONGUE"], stats: { hp: 122, atk: 63, mag: 89, def: 60, res: 66, spd: 82 }, sprite: "assets/161_n.png" }, sparkly: { houses: ["Overgrowth", "Whimsical"], moves: ["CLAWS", "PETAL", "BOLT", "DANCE", "METEOR", "STARBOLT", "SPORES", "DAYDREAM", "WILD WIND", "NECTAR DRAIN", "FIRE TOWER", "TIDAL WAVE", "THUNDERCLAP", "LEAF STORM", "LIGHT SHIELD", "WOODLAND STEP", "RADIANCE", "LEAF BEAM", "STARLIGHT", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["CRITICAL EYE", "REGROWTH", "SAPROLING", "SLUDGE", "RAINBOW AURA", "CLOUD SEED", "TACTICIAN", "REGEN SCALES", "FLASHBANG", "SUPERCHARGE", "MAX POISON", "WARP SPEED", "SCOUNDREL", "MORE SPORE"], sprite: "assets/161_s.png" } },
 "162 Blightbat": { normal: { houses: ["Mystic", "Nightwatch"], moves: ["CLAWS", "MURK", "SHADE", "PSIONIC", "ENERGY WIPE", "WINGS", "POISON BITE", "MAGIC BLAST", "WILD WIND", "LICK", "NIGHTMARE", "SHADOW AXE", "TIME TRAVEL", "HEX", "TIME BREAK", "ARCANA", "DARK CHOMP", "OBLIVION", "DARK SONG", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["VENOMOUS", "RANDOM POISON", "TOXIC BODY", "CURSED", "RES BREAKER", "CLOUD SEED", "CRITICAL EYE", "DARK HARVEST", "TACTICIAN", "SHARP TEETH", "SCOUNDREL", "WARP SPEED", "MAX POISON", "BIG TONGUE"], stats: { hp: 152, atk: 80, mag: 120, def: 73, res: 83, spd: 111 }, sprite: "assets/162_n.png" }, sparkly: { houses: ["Overgrowth", "Whimsical"], moves: ["CLAWS", "PETAL", "BOLT", "DANCE", "METEOR", "STARBOLT", "SPORES", "DAYDREAM", "WILD WIND", "NECTAR DRAIN", "FIRE TOWER", "TIDAL WAVE", "THUNDERCLAP", "LEAF STORM", "LIGHT SHIELD", "WOODLAND STEP", "RADIANCE", "LEAF BEAM", "STARLIGHT", "DRAGON BEAM", "SEISMIC PULSE"], passives: ["CRITICAL EYE", "REGROWTH", "SAPROLING", "SLUDGE", "RAINBOW AURA", "CLOUD SEED", "TACTICIAN", "REGEN SCALES", "FLASHBANG", "SUPERCHARGE", "MAX POISON", "WARP SPEED", "SCOUNDREL", "MORE SPORE"], sprite: "assets/162_s.png" } },
 "163 Pokoroko": { normal: { houses: ["Brawler", "Dragoon"], moves: ["PUNCH", "UPPERCUT", "FLARE", "PSIONIC", "SHOCK PUNCH", "TANTRUM", "BREATH", "SCATHE", "SOUL PUNCH", "ROCK SPELL", "WYRMFLARE", "BOULDER BREAK", "SEISMIC PULSE", "INFERNO PUNCH", "DRACO BITE", "HEX", "RECKLESS PUNCH", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "DARK SONG"], passives: ["BASIC STRIKER", "AUTO FLARE", "HEAVY PUNCHER", "RES BREAKER", "DEF BREAKER", "SCOUNDREL", "DRAGON EYE", "LIMIT BREAK", "CURSED", "COPYCAT", "BUSHIDO", "BERSERKER", "VICIOUS", "CHAOS"], stats: { hp: 98, atk: 60, mag: 55, def: 46, res: 53, spd: 59 }, sprite: "assets/163_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["PUNCH", "SHADE", "ROOT", "PSIONIC", "SHOCK PUNCH", "GHOST BREATH", "THWACK", "POISON BITE", "WILD WIND", "SHADOW AXE", "LEAF STORM", "ENDLESS VINES", "LEAF BEAM", "INFERNO PUNCH", "NIGHTMARE", "HEX", "POISON CLOUD", "OBLIVION", "DARK CHOMP", "DOOMSDAY", "DARK SONG"], passives: ["REGROWTH", "GHOSTLY", "MAX POISON", "RES BREAKER", "SAPROLING", "SCOUNDREL", "SLUDGE", "VENOMOUS", "CURSED", "COPYCAT", "PHANTOM", "REGEN SCALES", "VICIOUS", "CHAOS"], sprite: "assets/163_s.png" } },
 "164 Shakasaru": { normal: { houses: ["Brawler", "Dragoon"], moves: ["PUNCH", "UPPERCUT", "FLARE", "PSIONIC", "SHOCK PUNCH", "TANTRUM", "BREATH", "SCATHE", "SOUL PUNCH", "ROCK SPELL", "WYRMFLARE", "BOULDER BREAK", "SEISMIC PULSE", "INFERNO PUNCH", "DRACO BITE", "HEX", "RECKLESS PUNCH", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "DARK SONG"], passives: ["BASIC STRIKER", "AUTO FLARE", "HEAVY PUNCHER", "RES BREAKER", "DEF BREAKER", "SCOUNDREL", "DRAGON EYE", "LIMIT BREAK", "CURSED", "COPYCAT", "BUSHIDO", "BERSERKER", "VICIOUS", "CHAOS"], stats: { hp: 125, atk: 81, mag: 69, def: 58, res: 67, spd: 75 }, sprite: "assets/164_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["PUNCH", "SHADE", "ROOT", "PSIONIC", "SHOCK PUNCH", "GHOST BREATH", "THWACK", "POISON BITE", "WILD WIND", "SHADOW AXE", "LEAF STORM", "ENDLESS VINES", "LEAF BEAM", "INFERNO PUNCH", "NIGHTMARE", "HEX", "POISON CLOUD", "OBLIVION", "DARK CHOMP", "DOOMSDAY", "DARK SONG"], passives: ["REGROWTH", "GHOSTLY", "MAX POISON", "RES BREAKER", "SAPROLING", "SCOUNDREL", "SLUDGE", "VENOMOUS", "CURSED", "COPYCAT", "PHANTOM", "REGEN SCALES", "VICIOUS", "CHAOS"], sprite: "assets/164_s.png" } },
 "165 Masukusaru": { normal: { houses: ["Brawler", "Dragoon"], moves: ["PUNCH", "UPPERCUT", "FLARE", "PSIONIC", "SHOCK PUNCH", "TANTRUM", "BREATH", "SCATHE", "SOUL PUNCH", "ROCK SPELL", "WYRMFLARE", "BOULDER BREAK", "SEISMIC PULSE", "INFERNO PUNCH", "DRACO BITE", "HEX", "RECKLESS PUNCH", "DRAGON BEAM", "TERRA CRUSH", "CRUSHING JAWS", "DARK SONG"], passives: ["BASIC STRIKER", "AUTO FLARE", "HEAVY PUNCHER", "RES BREAKER", "DEF BREAKER", "SCOUNDREL", "DRAGON EYE", "LIMIT BREAK", "CURSED", "COPYCAT", "BUSHIDO", "BERSERKER", "VICIOUS", "CHAOS"], stats: { hp: 154, atk: 104, mag: 88, def: 76, res: 91, spd: 103 }, sprite: "assets/165_n.png" }, sparkly: { houses: ["Nightwatch", "Overgrowth"], moves: ["PUNCH", "SHADE", "ROOT", "PSIONIC", "SHOCK PUNCH", "GHOST BREATH", "THWACK", "POISON BITE", "WILD WIND", "SHADOW AXE", "LEAF STORM", "ENDLESS VINES", "LEAF BEAM", "INFERNO PUNCH", "NIGHTMARE", "HEX", "POISON CLOUD", "OBLIVION", "DARK CHOMP", "DOOMSDAY", "DARK SONG"], passives: ["REGROWTH", "GHOSTLY", "MAX POISON", "RES BREAKER", "SAPROLING", "SCOUNDREL", "SLUDGE", "VENOMOUS", "CURSED", "COPYCAT", "PHANTOM", "REGEN SCALES", "VICIOUS", "CHAOS"], sprite: "assets/165_s.png" } },
 "166 Ghostkit": { normal: { houses: ["Nightwatch"], moves: ["CLAWS", "MURK", "STAR", "SHADOW", "REND", "GHOST BREATH", "DAZZLE", "GLITTER", "NIGHTMARE", "SHADOW AXE", "ZAP TACKLE", "TALONS", "DARK CHOMP", "HORN", "THUNDERCLAP", "TIME BREAK", "SNEAKY STRIKES", "LIGHT CANNON", "DOOMSDAY", "CLOBBER", "OBLIVION"], passives: ["PHANTOM", "LUCKY CHARM", "CURSED", "FLASHBANG", "FLIGHT", "GHOSTLY", "WARP SPEED", "DARK HARVEST", "SCOUNDREL", "CHAOS", "SHADOW GIFT", "RAINBOW AURA", "CRITICAL EYE", "APEX MON"], stats: { hp: 102, atk: 54, mag: 51, def: 49, res: 51, spd: 56 }, sprite: "assets/166_n.png" }, sparkly: { houses: ["Fireborn"], moves: ["CLAWS", "KISS", "FIREBALL", "MAGIC SONG", "MAGIC BLAST", "ENERGY WIPE", "BLAZE BLAST", "WILDFIRE", "ARCANA", "HEX", "INFERNO PUNCH", "TALONS", "BLIZZARD LANCE", "FIRE FLOWER", "FIRE TOWER", "TIME BREAK", "GRAND AURA", "VOLCANO", "DARK SONG", "CLOBBER", "LUSTER BEAM"], passives: ["WONDER CHIRP", "LUCKY CHARM", "SOUL BLASTER", "FIRE TALONS", "FLIGHT", "RES BREAKER", "WARP SPEED", "MANA GIFT", "SCOUNDREL", "SMOLDER", "HOT HEAD", "MAX BURN", "CRITICAL EYE", "APEX MON"], sprite: "assets/166_s.png" } },
 "167 Netherlynx": { normal: { houses: ["Nightwatch", "Whimsical"], moves: ["CLAWS", "MURK", "STAR", "SHADOW", "REND", "GHOST BREATH", "DAZZLE", "GLITTER", "NIGHTMARE", "SHADOW AXE", "ZAP TACKLE", "TALONS", "DARK CHOMP", "HORN", "THUNDERCLAP", "TIME BREAK", "SNEAKY STRIKES", "LIGHT CANNON", "DOOMSDAY", "CLOBBER", "OBLIVION"], passives: ["PHANTOM", "LUCKY CHARM", "CURSED", "FLASHBANG", "FLIGHT", "GHOSTLY", "WARP SPEED", "DARK HARVEST", "SCOUNDREL", "CHAOS", "SHADOW GIFT", "RAINBOW AURA", "CRITICAL EYE", "APEX MON"], stats: { hp: 130, atk: 72, mag: 71, def: 61, res: 65, spd: 76 }, sprite: "assets/167_n.png" }, sparkly: { houses: ["Fireborn", "Mystic"], moves: ["CLAWS", "KISS", "FIREBALL", "MAGIC SONG", "MAGIC BLAST", "ENERGY WIPE", "BLAZE BLAST", "WILDFIRE", "ARCANA", "HEX", "INFERNO PUNCH", "TALONS", "BLIZZARD LANCE", "FIRE FLOWER", "FIRE TOWER", "TIME BREAK", "GRAND AURA", "VOLCANO", "DARK SONG", "CLOBBER", "LUSTER BEAM"], passives: ["WONDER CHIRP", "LUCKY CHARM", "SOUL BLASTER", "FIRE TALONS", "FLIGHT", "RES BREAKER", "WARP SPEED", "MANA GIFT", "SCOUNDREL", "SMOLDER", "HOT HEAD", "MAX BURN", "CRITICAL EYE", "APEX MON"], sprite: "assets/167_s.png" } },
 "168 Shimmerclaw": { normal: { houses: ["Nightwatch", "Whimsical"], moves: ["CLAWS", "MURK", "STAR", "SHADOW", "REND", "GHOST BREATH", "DAZZLE", "GLITTER", "NIGHTMARE", "SHADOW AXE", "ZAP TACKLE", "TALONS", "DARK CHOMP", "HORN", "THUNDERCLAP", "TIME BREAK", "SNEAKY STRIKES", "LIGHT CANNON", "DOOMSDAY", "CLOBBER", "OBLIVION"], passives: ["PHANTOM", "LUCKY CHARM", "CURSED", "FLASHBANG", "FLIGHT", "GHOSTLY", "WARP SPEED", "DARK HARVEST", "SCOUNDREL", "CHAOS", "SHADOW GIFT", "RAINBOW AURA", "CRITICAL EYE", "APEX MON"], stats: { hp: 176, atk: 88, mag: 82, def: 78, res: 85, spd: 97 }, sprite: "assets/168_n.png" }, sparkly: { houses: ["Fireborn", "Mystic"], moves: ["CLAWS", "KISS", "FIREBALL", "MAGIC SONG", "MAGIC BLAST", "ENERGY WIPE", "BLAZE BLAST", "WILDFIRE", "ARCANA", "HEX", "INFERNO PUNCH", "TALONS", "BLIZZARD LANCE", "FIRE FLOWER", "FIRE TOWER", "TIME BREAK", "GRAND AURA", "VOLCANO", "DARK SONG", "CLOBBER", "LUSTER BEAM"], passives: ["WONDER CHIRP", "LUCKY CHARM", "SOUL BLASTER", "FIRE TALONS", "FLIGHT", "RES BREAKER", "WARP SPEED", "MANA GIFT", "SCOUNDREL", "SMOLDER", "HOT HEAD", "MAX BURN", "CRITICAL EYE", "APEX MON"], sprite: "assets/168_s.png" } },
 "169 Wimpid": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "STAR", "ZAP", "GRIND", "FORTIFY", "DAZZLE", "QUADRA LANCE", "DISARM", "WILD WIND", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "HEALING WIND", "THUNDERCLAP", "SKEWER", "BULWARK", "BLIZZARD LANCE", "STEEL BLADE", "DRAGON BEAM", "SNEAKY STRIKES", "LIGHT CANNON"], passives: ["QUICK SHIELD", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "EXOSKELETON", "FLASHBANG", "FLIGHT", "STEEL SKIN", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], stats: { hp: 91, atk: 70, mag: 50, def: 40, res: 47, spd: 73 }, sprite: "assets/169_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "BRAMBLE", "SCORCH", "ROOT", "HEAT SHIELD", "BLAZE BLAST", "VINE SLASH", "THWACK", "POISON PUNCH", "NEEDLE LANCE", "INFERNO PUNCH", "WOODLAND STEP", "HEALING WIND", "ERUPTION", "ENDLESS VINES", "ENFLAME", "BLIZZARD LANCE", "FIERY HORNS", "CLOBBER", "VOLCANO", "DARK CHOMP"], passives: ["REGROWTH", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "SUNFLARE", "LANCER", "FLIGHT", "MAX POISON", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], sprite: "assets/169_s.png" } },
 "170 Velvolt": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "STAR", "ZAP", "GRIND", "FORTIFY", "DAZZLE", "QUADRA LANCE", "DISARM", "WILD WIND", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "HEALING WIND", "THUNDERCLAP", "SKEWER", "BULWARK", "BLIZZARD LANCE", "STEEL BLADE", "DRAGON BEAM", "SNEAKY STRIKES", "LIGHT CANNON"], passives: ["QUICK SHIELD", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "EXOSKELETON", "FLASHBANG", "FLIGHT", "STEEL SKIN", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], stats: { hp: 120, atk: 94, mag: 60, def: 54, res: 64, spd: 95 }, sprite: "assets/170_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "BRAMBLE", "SCORCH", "ROOT", "HEAT SHIELD", "BLAZE BLAST", "VINE SLASH", "THWACK", "POISON PUNCH", "NEEDLE LANCE", "INFERNO PUNCH", "WOODLAND STEP", "HEALING WIND", "ERUPTION", "ENDLESS VINES", "ENFLAME", "BLIZZARD LANCE", "FIERY HORNS", "CLOBBER", "VOLCANO", "DARK CHOMP"], passives: ["REGROWTH", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "SUNFLARE", "LANCER", "FLIGHT", "MAX POISON", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], sprite: "assets/170_s.png" } },
 "171 Vespabolt": { normal: { houses: ["Ironclad", "Whimsical"], moves: ["NIBBLE", "STAR", "ZAP", "GRIND", "FORTIFY", "DAZZLE", "QUADRA LANCE", "DISARM", "WILD WIND", "NEEDLE LANCE", "ZAP TACKLE", "LIGHT SHIELD", "HEALING WIND", "THUNDERCLAP", "SKEWER", "BULWARK", "BLIZZARD LANCE", "STEEL BLADE", "DRAGON BEAM", "SNEAKY STRIKES", "LIGHT CANNON"], passives: ["QUICK SHIELD", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "EXOSKELETON", "FLASHBANG", "FLIGHT", "STEEL SKIN", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], stats: { hp: 160, atk: 117, mag: 84, def: 70, res: 83, spd: 119 }, sprite: "assets/171_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["NIBBLE", "BRAMBLE", "SCORCH", "ROOT", "HEAT SHIELD", "BLAZE BLAST", "VINE SLASH", "THWACK", "POISON PUNCH", "NEEDLE LANCE", "INFERNO PUNCH", "WOODLAND STEP", "HEALING WIND", "ERUPTION", "ENDLESS VINES", "ENFLAME", "BLIZZARD LANCE", "FIERY HORNS", "CLOBBER", "VOLCANO", "DARK CHOMP"], passives: ["REGROWTH", "VICIOUS", "SAPROLING", "DEF BREAKER", "ANIMATED", "BASIC STRIKER", "SUNFLARE", "LANCER", "FLIGHT", "MAX POISON", "CRITICAL EYE", "LANCER", "PROTECTOR", "SPELLSHIELD"], sprite: "assets/171_s.png" } },
 "172 Weenut": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["ROOT", "PETAL", "DANCE", "DEWDROP", "DAYDREAM", "BLOSSOM", "FORTIFY", "LIGHT RAIN", "WOODLAND STEP", "LIGHT SHIELD", "AETHER HEAL", "LEAF STORM", "HEALING WIND", "HARMONIZE", "ENDLESS VINES", "GLACIAL ORBS", "RADIANCE", "WILDGROWTH", "LIGHT SONG", "STARLIGHT", "GRAND AURA"], passives: ["REGROWTH", "RAINBOW AURA", "HEALING GROVE", "CLOUD SEED", "STALWART", "SONGBIRD", "REGEN SCALES", "PROTECTOR", "MULTI LEAF", "QUICK SHIELD", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], stats: { hp: 93, atk: 42, mag: 60, def: 58, res: 66, spd: 47 }, sprite: "assets/172_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["SCORCH", "FIREBALL", "UPPERCUT", "DEWDROP", "HEAT SHIELD", "FIRE BREATH", "BERSERK", "LIGHT RAIN", "ENFLAME", "JUGGERNAUT", "AETHER HEAL", "FIRE FLOWER", "FIRE BEAM", "HARMONIZE", "FIERY HORNS", "GLACIAL ORBS", "SEISMIC PULSE", "BLIZZARD BEAM", "LIGHT SONG", "TERRA CRUSH", "GRAND AURA"], passives: ["SMOLDER", "HOT HEAD", "HEALING GROVE", "BRUISER", "STALWART", "DEF BREAKER", "MAX BURN", "PROTECTOR", "MULTI LEAF", "CLOUD SEED", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], sprite: "assets/172_s.png" } },
 "173 Spriggent": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["ROOT", "PETAL", "DANCE", "DEWDROP", "DAYDREAM", "BLOSSOM", "FORTIFY", "LIGHT RAIN", "WOODLAND STEP", "LIGHT SHIELD", "AETHER HEAL", "LEAF STORM", "HEALING WIND", "HARMONIZE", "ENDLESS VINES", "GLACIAL ORBS", "RADIANCE", "WILDGROWTH", "LIGHT SONG", "STARLIGHT", "GRAND AURA"], passives: ["REGROWTH", "RAINBOW AURA", "HEALING GROVE", "CLOUD SEED", "STALWART", "SONGBIRD", "REGEN SCALES", "PROTECTOR", "MULTI LEAF", "QUICK SHIELD", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], stats: { hp: 130, atk: 55, mag: 74, def: 75, res: 82, spd: 63 }, sprite: "assets/173_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["SCORCH", "FIREBALL", "UPPERCUT", "DEWDROP", "HEAT SHIELD", "FIRE BREATH", "BERSERK", "LIGHT RAIN", "ENFLAME", "JUGGERNAUT", "AETHER HEAL", "FIRE FLOWER", "FIRE BEAM", "HARMONIZE", "FIERY HORNS", "GLACIAL ORBS", "SEISMIC PULSE", "BLIZZARD BEAM", "LIGHT SONG", "TERRA CRUSH", "GRAND AURA"], passives: ["SMOLDER", "HOT HEAD", "HEALING GROVE", "BRUISER", "STALWART", "DEF BREAKER", "MAX BURN", "PROTECTOR", "MULTI LEAF", "CLOUD SEED", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], sprite: "assets/173_s.png" } },
 "174 Enchantree": { normal: { houses: ["Overgrowth", "Whimsical"], moves: ["ROOT", "PETAL", "DANCE", "DEWDROP", "DAYDREAM", "BLOSSOM", "FORTIFY", "LIGHT RAIN", "WOODLAND STEP", "LIGHT SHIELD", "AETHER HEAL", "LEAF STORM", "HEALING WIND", "HARMONIZE", "ENDLESS VINES", "GLACIAL ORBS", "RADIANCE", "WILDGROWTH", "LIGHT SONG", "STARLIGHT", "GRAND AURA"], passives: ["REGROWTH", "RAINBOW AURA", "HEALING GROVE", "CLOUD SEED", "STALWART", "SONGBIRD", "REGEN SCALES", "PROTECTOR", "MULTI LEAF", "QUICK SHIELD", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], stats: { hp: 172, atk: 71, mag: 93, def: 92, res: 101, spd: 86 }, sprite: "assets/174_n.png" }, sparkly: { houses: ["Brawler", "Fireborn"], moves: ["SCORCH", "FIREBALL", "UPPERCUT", "DEWDROP", "HEAT SHIELD", "FIRE BREATH", "BERSERK", "LIGHT RAIN", "ENFLAME", "JUGGERNAUT", "AETHER HEAL", "FIRE FLOWER", "FIRE BEAM", "HARMONIZE", "FIERY HORNS", "GLACIAL ORBS", "SEISMIC PULSE", "BLIZZARD BEAM", "LIGHT SONG", "TERRA CRUSH", "GRAND AURA"], passives: ["SMOLDER", "HOT HEAD", "HEALING GROVE", "BRUISER", "STALWART", "DEF BREAKER", "MAX BURN", "PROTECTOR", "MULTI LEAF", "CLOUD SEED", "CLERIC", "WONDER CHIRP", "BIG HEART", "MANA GIFT"], sprite: "assets/174_s.png" } },
 "175 Kraba": { normal: { houses: ["Atlantian", "Nightwatch"], moves: ["CLAWS", "TORRENT", "SHADE", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "POISON CLOUD", "AQUALUNG", "DELUGE", "ROCK SPELL", "TIDAL WAVE", "HEX", "MAELSTROM", "NIGHTMARE", "FROST PUNCH", "SKEWER", "DARK CHOMP", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "CRUSHING JAWS"], passives: ["SEASHORE", "TOXIC BODY", "CURSED", "BLUBBER", "RANDOM POISON", "GHOSTLY", "CHAOS", "DRENCH", "OVERGUARD", "DARK HARVEST", "VENOMOUS", "MAX POISON", "SPELLSHIELD", "PHANTOM"], stats: { hp: 97, atk: 48, mag: 60, def: 56, res: 52, spd: 55 }, sprite: "assets/175_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["CLAWS", "FIREBALL", "ZAP", "METEOR", "WILDFIRE", "STARBOLT", "GLITTER", "BLAZE BLAST", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "HEX", "FIRE BEAM", "ZAP TACKLE", "INFERNO PUNCH", "SKEWER", "LIGHT CANNON", "STARLIGHT", "VOLCANO", "LUSTER BEAM", "CRUSHING JAWS"], passives: ["SMOLDER", "RAINBOW AURA", "SUPERCHARGE", "MAX BURN", "HOT HEAD", "FLASHBANG", "CLOUD SEED", "SUNFLARE", "OVERGUARD", "STALWART", "CANNONEER", "MAX POISON", "SPELLSHIELD", "WARP SPEED"], sprite: "assets/175_s.png" } },
 "176 Krabaghast": { normal: { houses: ["Atlantian", "Nightwatch"], moves: ["CLAWS", "TORRENT", "SHADE", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "POISON CLOUD", "AQUALUNG", "DELUGE", "ROCK SPELL", "TIDAL WAVE", "HEX", "MAELSTROM", "NIGHTMARE", "FROST PUNCH", "SKEWER", "DARK CHOMP", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "CRUSHING JAWS"], passives: ["SEASHORE", "TOXIC BODY", "CURSED", "BLUBBER", "RANDOM POISON", "GHOSTLY", "CHAOS", "DRENCH", "OVERGUARD", "DARK HARVEST", "VENOMOUS", "MAX POISON", "SPELLSHIELD", "PHANTOM"], stats: { hp: 130, atk: 68, mag: 75, def: 71, res: 67, spd: 72 }, sprite: "assets/176_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["CLAWS", "FIREBALL", "ZAP", "METEOR", "WILDFIRE", "STARBOLT", "GLITTER", "BLAZE BLAST", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "HEX", "FIRE BEAM", "ZAP TACKLE", "INFERNO PUNCH", "SKEWER", "LIGHT CANNON", "STARLIGHT", "VOLCANO", "LUSTER BEAM", "CRUSHING JAWS"], passives: ["SMOLDER", "RAINBOW AURA", "SUPERCHARGE", "MAX BURN", "HOT HEAD", "FLASHBANG", "CLOUD SEED", "SUNFLARE", "OVERGUARD", "STALWART", "CANNONEER", "MAX POISON", "SPELLSHIELD", "WARP SPEED"], sprite: "assets/176_s.png" } },
 "177 Krabaghoul": { normal: { houses: ["Atlantian", "Nightwatch"], moves: ["CLAWS", "TORRENT", "SHADE", "DOUBLE BUBBLE", "WHIRL", "GHOST BREATH", "POISON CLOUD", "AQUALUNG", "DELUGE", "ROCK SPELL", "TIDAL WAVE", "HEX", "MAELSTROM", "NIGHTMARE", "FROST PUNCH", "SKEWER", "DARK CHOMP", "OBLIVION", "BLIZZARD BEAM", "DOOMSDAY", "CRUSHING JAWS"], passives: ["SEASHORE", "TOXIC BODY", "CURSED", "BLUBBER", "RANDOM POISON", "GHOSTLY", "CHAOS", "DRENCH", "OVERGUARD", "DARK HARVEST", "VENOMOUS", "MAX POISON", "SPELLSHIELD", "PHANTOM"], stats: { hp: 173, atk: 84, mag: 94, def: 88, res: 93, spd: 93 }, sprite: "assets/177_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["CLAWS", "FIREBALL", "ZAP", "METEOR", "WILDFIRE", "STARBOLT", "GLITTER", "BLAZE BLAST", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "HEX", "FIRE BEAM", "ZAP TACKLE", "INFERNO PUNCH", "SKEWER", "LIGHT CANNON", "STARLIGHT", "VOLCANO", "LUSTER BEAM", "CRUSHING JAWS"], passives: ["SMOLDER", "RAINBOW AURA", "SUPERCHARGE", "MAX BURN", "HOT HEAD", "FLASHBANG", "CLOUD SEED", "SUNFLARE", "OVERGUARD", "STALWART", "CANNONEER", "MAX POISON", "SPELLSHIELD", "WARP SPEED"], sprite: "assets/177_s.png" } },
 "178 Dootle": { normal: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "PUMMEL", "PSIONIC", "SKY CANNON", "QUAKE", "HEAT SHIELD", "TANTRUM", "TIDAL WAVE", "ENFLAME", "BOULDER BREAK", "WOODLAND STEP", "VOLCANO", "WISPS", "JUGGERNAUT", "TIME TRAVEL", "RADIANCE", "TERRA CRUSH", "FIRE BEAM", "SEISMIC PULSE", "STARLIGHT"], passives: ["STINKY", "SUNFLARE", "HOT HEAD", "SLUGGER", "TACTICIAN", "CANNONEER", "BRUISER", "ROCK ARMOR", "WONDER CHIRP", "ELASTIC", "BIG HEART", "MAX BURN", "PROTECTOR", "LONG REST"], stats: { hp: 97, atk: 47, mag: 56, def: 52, res: 61, spd: 53 }, sprite: "assets/178_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "TORRENT", "ROOT", "PSIONIC", "SKY CANNON", "SPORES", "LIGHT RAIN", "THWACK", "TIDAL WAVE", "GLACIAL ORBS", "AQUA LANCE", "WOODLAND STEP", "CACTUS BASH", "DELUGE", "ENDLESS VINES", "TIME TRAVEL", "RADIANCE", "MAELSTROM", "BLIZZARD BEAM", "LEAF BEAM", "STARLIGHT"], passives: ["STINKY", "SEASHORE", "CALM MIST", "MAX POISON", "TACTICIAN", "CANNONEER", "REGROWTH", "SAPROLING", "WONDER CHIRP", "ELASTIC", "BIG HEART", "BLUBBER", "PROTECTOR", "LONG REST"], sprite: "assets/178_s.png" } },
 "179 Dingdung": { normal: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "PUMMEL", "PSIONIC", "SKY CANNON", "QUAKE", "HEAT SHIELD", "TANTRUM", "TIDAL WAVE", "ENFLAME", "BOULDER BREAK", "WOODLAND STEP", "VOLCANO", "WISPS", "JUGGERNAUT", "TIME TRAVEL", "RADIANCE", "TERRA CRUSH", "FIRE BEAM", "SEISMIC PULSE", "STARLIGHT"], passives: ["STINKY", "SUNFLARE", "HOT HEAD", "SLUGGER", "TACTICIAN", "CANNONEER", "BRUISER", "ROCK ARMOR", "WONDER CHIRP", "ELASTIC", "BIG HEART", "MAX BURN", "PROTECTOR", "LONG REST"], stats: { hp: 125, atk: 58, mag: 78, def: 64, res: 76, spd: 73 }, sprite: "assets/179_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "TORRENT", "ROOT", "PSIONIC", "SKY CANNON", "SPORES", "LIGHT RAIN", "THWACK", "TIDAL WAVE", "GLACIAL ORBS", "AQUA LANCE", "WOODLAND STEP", "CACTUS BASH", "DELUGE", "ENDLESS VINES", "TIME TRAVEL", "RADIANCE", "MAELSTROM", "BLIZZARD BEAM", "LEAF BEAM", "STARLIGHT"], passives: ["STINKY", "SEASHORE", "CALM MIST", "MAX POISON", "TACTICIAN", "CANNONEER", "REGROWTH", "SAPROLING", "WONDER CHIRP", "ELASTIC", "BIG HEART", "BLUBBER", "PROTECTOR", "LONG REST"], sprite: "assets/179_s.png" } },
 "180 Astrobug": { normal: { houses: ["Brawler", "Fireborn"], moves: ["BONK", "SCORCH", "PUMMEL", "PSIONIC", "SKY CANNON", "QUAKE", "HEAT SHIELD", "TANTRUM", "TIDAL WAVE", "ENFLAME", "BOULDER BREAK", "WOODLAND STEP", "VOLCANO", "WISPS", "JUGGERNAUT", "TIME TRAVEL", "RADIANCE", "TERRA CRUSH", "FIRE BEAM", "SEISMIC PULSE", "STARLIGHT"], passives: ["STINKY", "SUNFLARE", "HOT HEAD", "SLUGGER", "TACTICIAN", "CANNONEER", "BRUISER", "ROCK ARMOR", "WONDER CHIRP", "ELASTIC", "BIG HEART", "MAX BURN", "PROTECTOR", "LONG REST"], stats: { hp: 172, atk: 79, mag: 99, def: 81, res: 102, spd: 88 }, sprite: "assets/180_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "TORRENT", "ROOT", "PSIONIC", "SKY CANNON", "SPORES", "LIGHT RAIN", "THWACK", "TIDAL WAVE", "GLACIAL ORBS", "AQUA LANCE", "WOODLAND STEP", "CACTUS BASH", "DELUGE", "ENDLESS VINES", "TIME TRAVEL", "RADIANCE", "MAELSTROM", "BLIZZARD BEAM", "LEAF BEAM", "STARLIGHT"], passives: ["STINKY", "SEASHORE", "CALM MIST", "MAX POISON", "TACTICIAN", "CANNONEER", "REGROWTH", "SAPROLING", "WONDER CHIRP", "ELASTIC", "BIG HEART", "BLUBBER", "PROTECTOR", "LONG REST"], sprite: "assets/180_s.png" } },
 "181 Cawful": { normal: { houses: ["Nightwatch"], moves: ["NIBBLE", "SHADE", "METEOR", "FIREBALL", "GHOST BREATH", "WINGS", "FIRE BREATH", "HEATWAVE", "NIGHTMARE", "FIRE TOWER", "ARCANA", "HEX", "OBLIVION", "FIRE FLOWER", "SHADOW AXE", "TALONS", "DOOMSDAY", "STARLIGHT", "DARK SONG", "FIRE BEAM", "DARK CHOMP"], passives: ["CURSED", "SMOLDER", "CHAOS", "MAX BURN", "FLIGHT", "DARK HARVEST", "SHADOW GIFT", "RES BREAKER", "HOT HEAD", "SCOUNDREL", "VENOMOUS", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], stats: { hp: 93, atk: 46, mag: 71, def: 47, res: 54, spd: 60 }, sprite: "assets/181_n.png" }, sparkly: { houses: ["Overgrowth"], moves: ["NIBBLE", "METEOR", "PETAL", "BOLT", "SPORES", "METAL MAGIC", "BLOSSOM", "MAGIC BLAST", "STARBOLT", "WILD WIND", "LEAF STORM", "HEX", "NECTAR DRAIN", "WILDGROWTH", "OBLIVION", "MAELSTROM", "DOOMSDAY", "LEAF BEAM", "DARK SONG", "SEISMIC PULSE", "HEALING WIND"], passives: ["SAPROLING", "REGROWTH", "GUARD", "MAX POISON", "FLIGHT", "SLUDGE", "BARRIER", "RES BREAKER", "REGEN SCALES", "SCOUNDREL", "ELECTRIFY", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], sprite: "assets/181_s.png" } },
 "182 Cultcrow": { normal: { houses: ["Fireborn", "Nightwatch"], moves: ["NIBBLE", "SHADE", "METEOR", "FIREBALL", "GHOST BREATH", "WINGS", "FIRE BREATH", "HEATWAVE", "NIGHTMARE", "FIRE TOWER", "ARCANA", "HEX", "OBLIVION", "FIRE FLOWER", "SHADOW AXE", "TALONS", "DOOMSDAY", "STARLIGHT", "DARK SONG", "FIRE BEAM", "DARK CHOMP"], passives: ["CURSED", "SMOLDER", "CHAOS", "MAX BURN", "FLIGHT", "DARK HARVEST", "SHADOW GIFT", "RES BREAKER", "HOT HEAD", "SCOUNDREL", "VENOMOUS", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], stats: { hp: 117, atk: 60, mag: 88, def: 62, res: 68, spd: 84 }, sprite: "assets/182_n.png" }, sparkly: { houses: ["Ironclad", "Overgrowth"], moves: ["NIBBLE", "METEOR", "PETAL", "BOLT", "SPORES", "METAL MAGIC", "BLOSSOM", "MAGIC BLAST", "STARBOLT", "WILD WIND", "LEAF STORM", "HEX", "NECTAR DRAIN", "WILDGROWTH", "OBLIVION", "MAELSTROM", "DOOMSDAY", "LEAF BEAM", "DARK SONG", "SEISMIC PULSE", "HEALING WIND"], passives: ["SAPROLING", "REGROWTH", "GUARD", "MAX POISON", "FLIGHT", "SLUDGE", "BARRIER", "RES BREAKER", "REGEN SCALES", "SCOUNDREL", "ELECTRIFY", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], sprite: "assets/182_s.png" } },
 "183 Covencrow": { normal: { houses: ["Fireborn", "Nightwatch"], moves: ["NIBBLE", "SHADE", "METEOR", "FIREBALL", "GHOST BREATH", "WINGS", "FIRE BREATH", "HEATWAVE", "NIGHTMARE", "FIRE TOWER", "ARCANA", "HEX", "OBLIVION", "FIRE FLOWER", "SHADOW AXE", "TALONS", "DOOMSDAY", "STARLIGHT", "DARK SONG", "FIRE BEAM", "DARK CHOMP"], passives: ["CURSED", "SMOLDER", "CHAOS", "MAX BURN", "FLIGHT", "DARK HARVEST", "SHADOW GIFT", "RES BREAKER", "HOT HEAD", "SCOUNDREL", "VENOMOUS", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], stats: { hp: 159, atk: 73, mag: 127, def: 76, res: 88, spd: 105 }, sprite: "assets/183_n.png" }, sparkly: { houses: ["Ironclad", "Overgrowth"], moves: ["NIBBLE", "METEOR", "PETAL", "BOLT", "SPORES", "METAL MAGIC", "BLOSSOM", "MAGIC BLAST", "STARBOLT", "WILD WIND", "LEAF STORM", "HEX", "NECTAR DRAIN", "WILDGROWTH", "OBLIVION", "MAELSTROM", "DOOMSDAY", "LEAF BEAM", "DARK SONG", "SEISMIC PULSE", "HEALING WIND"], passives: ["SAPROLING", "REGROWTH", "GUARD", "MAX POISON", "FLIGHT", "SLUDGE", "BARRIER", "RES BREAKER", "REGEN SCALES", "SCOUNDREL", "ELECTRIFY", "WARP SPEED", "SPELLSHIELD", "APOCALYPSE"], sprite: "assets/183_s.png" } },
 "184 Goopy": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "DOUBLE BUBBLE", "PETAL", "DEWDROP", "SPORES", "WHIRL", "LIGHT RAIN", "ENERGY WIPE", "WILD WIND", "TIDAL WAVE", "BELLY FLOP", "GLACIAL ORBS", "MAELSTROM", "DELUGE", "HARMONIZE", "LEAF STORM", "HEALING WIND", "BLIZZARD BEAM", "WILDGROWTH", "DARK SONG", "LIGHT SONG"], passives: ["SLUDGE", "REGEN SCALES", "SLIMEY STUFF", "MAX POISON", "BLUBBER", "TOXIC BODY", "SLIMY SCALES", "SAPROLING", "MORE SPORE", "CHUBBY", "CALM MIST", "REGROWTH", "SPELLSHIELD", "BIG HEART"], stats: { hp: 111, atk: 38, mag: 59, def: 57, res: 58, spd: 53 }, sprite: "assets/184_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "FLARE", "GRIND", "METEOR", "BOLT", "BREATH", "SCATHE", "ENERGY WIPE", "METAL MAGIC", "WYRMFLARE", "BULWARK", "WYVERN ASCENT", "DRAGON BEAM", "FIRE TOWER", "HARMONIZE", "METAL BALL", "SHRAPNEL", "OBLIVION", "MAELSTROM", "DARK SONG", "LIGHT SONG"], passives: ["GUARD", "HEAVY PLATE", "TOXIC BODY", "TANK", "BUSHIDO", "COPYCAT", "DRAGOON SOUL", "BARRIER", "AUTO FLARE", "CHUBBY", "QUICK SHIELD", "EXOSKELETON", "SPELLSHIELD", "SLIMEY STUFF"], sprite: "assets/184_s.png" } },
 "185 Mitomoeba": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "DOUBLE BUBBLE", "PETAL", "DEWDROP", "SPORES", "WHIRL", "LIGHT RAIN", "ENERGY WIPE", "WILD WIND", "TIDAL WAVE", "BELLY FLOP", "GLACIAL ORBS", "MAELSTROM", "DELUGE", "HARMONIZE", "LEAF STORM", "HEALING WIND", "BLIZZARD BEAM", "WILDGROWTH", "DARK SONG", "LIGHT SONG"], passives: ["SLUDGE", "REGEN SCALES", "SLIMEY STUFF", "MAX POISON", "BLUBBER", "TOXIC BODY", "SLIMY SCALES", "SAPROLING", "MORE SPORE", "CHUBBY", "CALM MIST", "REGROWTH", "SPELLSHIELD", "BIG HEART"], stats: { hp: 137, atk: 53, mag: 77, def: 73, res: 76, spd: 70 }, sprite: "assets/185_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "FLARE", "GRIND", "METEOR", "BOLT", "BREATH", "SCATHE", "ENERGY WIPE", "METAL MAGIC", "WYRMFLARE", "BULWARK", "WYVERN ASCENT", "DRAGON BEAM", "FIRE TOWER", "HARMONIZE", "METAL BALL", "SHRAPNEL", "OBLIVION", "MAELSTROM", "DARK SONG", "LIGHT SONG"], passives: ["GUARD", "HEAVY PLATE", "TOXIC BODY", "TANK", "BUSHIDO", "COPYCAT", "DRAGOON SOUL", "BARRIER", "AUTO FLARE", "CHUBBY", "QUICK SHIELD", "EXOSKELETON", "SPELLSHIELD", "SLIMEY STUFF"], sprite: "assets/185_s.png" } },
 "186 Protoslime": { normal: { houses: ["Atlantian", "Overgrowth"], moves: ["BONK", "DOUBLE BUBBLE", "PETAL", "DEWDROP", "SPORES", "WHIRL", "LIGHT RAIN", "ENERGY WIPE", "WILD WIND", "TIDAL WAVE", "BELLY FLOP", "GLACIAL ORBS", "MAELSTROM", "DELUGE", "HARMONIZE", "LEAF STORM", "HEALING WIND", "BLIZZARD BEAM", "WILDGROWTH", "DARK SONG", "LIGHT SONG"], passives: ["SLUDGE", "REGEN SCALES", "SLIMEY STUFF", "MAX POISON", "BLUBBER", "TOXIC BODY", "SLIMY SCALES", "SAPROLING", "MORE SPORE", "CHUBBY", "CALM MIST", "REGROWTH", "SPELLSHIELD", "BIG HEART"], stats: { hp: 185, atk: 63, mag: 97, def: 97, res: 98, spd: 86 }, sprite: "assets/186_n.png" }, sparkly: { houses: ["Dragoon", "Ironclad"], moves: ["BONK", "FLARE", "GRIND", "METEOR", "BOLT", "BREATH", "SCATHE", "ENERGY WIPE", "METAL MAGIC", "WYRMFLARE", "BULWARK", "WYVERN ASCENT", "DRAGON BEAM", "FIRE TOWER", "HARMONIZE", "METAL BALL", "SHRAPNEL", "OBLIVION", "MAELSTROM", "DARK SONG", "LIGHT SONG"], passives: ["GUARD", "HEAVY PLATE", "TOXIC BODY", "TANK", "BUSHIDO", "COPYCAT", "DRAGOON SOUL", "BARRIER", "AUTO FLARE", "CHUBBY", "QUICK SHIELD", "EXOSKELETON", "SPELLSHIELD", "SLIMEY STUFF"], sprite: "assets/186_s.png" } },
 "187 Mimlick": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "SHADE", "GUARD UP", "PSIONIC", "GHOST BREATH", "POISON CLOUD", "FORTIFY", "WHIRL", "METAL MAGIC", "THUNDERCLAP", "BULWARK", "SATS TOSS", "DOOMSDAY", "NIGHTMARE", "METAL BALL", "TIME BREAK", "MAELSTROM", "OBLIVION", "TITAN BASH", "DARK SONG", "CACTUS BASH"], passives: ["CURSED", "QUICK SHIELD", "TOXIC BODY", "SLUDGE", "BARRIER", "COPYCAT", "OVERGUARD", "CHAOS", "SCOUNDREL", "GHOSTLY", "MAX POISON", "STEEL SKIN", "VENOMOUS", "STINKY"], stats: { hp: 102, atk: 50, mag: 58, def: 52, res: 59, spd: 53 }, sprite: "assets/187_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["NIBBLE", "WAVE SPLASH", "DANCE", "PSIONIC", "AQUALUNG", "STARBOLT", "LIGHT RAIN", "WHIRL", "SKY CANNON", "DELUGE", "LIGHT SHIELD", "SATS TOSS", "BLIZZARD LANCE", "AQUA LANCE", "ZAP TACKLE", "TIME BREAK", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "DARK SONG", "CACTUS BASH"], passives: ["SLIMY SCALES", "SUPERCHARGE", "BLUBBER", "SLUDGE", "CLOUD SEED", "COPYCAT", "CALM MIST", "RAINBOW AURA", "SCOUNDREL", "DRENCH", "MAX POISON", "FLASHBANG", "HOT WATER", "STINKY"], sprite: "assets/187_s.png" } },
 "188 Fortresst": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "SHADE", "GUARD UP", "PSIONIC", "GHOST BREATH", "POISON CLOUD", "FORTIFY", "WHIRL", "METAL MAGIC", "THUNDERCLAP", "BULWARK", "SATS TOSS", "DOOMSDAY", "NIGHTMARE", "METAL BALL", "TIME BREAK", "MAELSTROM", "OBLIVION", "TITAN BASH", "DARK SONG", "CACTUS BASH"], passives: ["CURSED", "QUICK SHIELD", "TOXIC BODY", "SLUDGE", "BARRIER", "COPYCAT", "OVERGUARD", "CHAOS", "SCOUNDREL", "GHOSTLY", "MAX POISON", "STEEL SKIN", "VENOMOUS", "STINKY"], stats: { hp: 135, atk: 64, mag: 75, def: 67, res: 73, spd: 76 }, sprite: "assets/188_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["NIBBLE", "WAVE SPLASH", "DANCE", "PSIONIC", "AQUALUNG", "STARBOLT", "LIGHT RAIN", "WHIRL", "SKY CANNON", "DELUGE", "LIGHT SHIELD", "SATS TOSS", "BLIZZARD LANCE", "AQUA LANCE", "ZAP TACKLE", "TIME BREAK", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "DARK SONG", "CACTUS BASH"], passives: ["SLIMY SCALES", "SUPERCHARGE", "BLUBBER", "SLUDGE", "CLOUD SEED", "COPYCAT", "CALM MIST", "RAINBOW AURA", "SCOUNDREL", "DRENCH", "MAX POISON", "FLASHBANG", "HOT WATER", "STINKY"], sprite: "assets/188_s.png" } },
 "189 Ghoulgalion": { normal: { houses: ["Ironclad", "Nightwatch"], moves: ["NIBBLE", "SHADE", "GUARD UP", "PSIONIC", "GHOST BREATH", "POISON CLOUD", "FORTIFY", "WHIRL", "METAL MAGIC", "THUNDERCLAP", "BULWARK", "SATS TOSS", "DOOMSDAY", "NIGHTMARE", "METAL BALL", "TIME BREAK", "MAELSTROM", "OBLIVION", "TITAN BASH", "DARK SONG", "CACTUS BASH"], passives: ["CURSED", "QUICK SHIELD", "TOXIC BODY", "SLUDGE", "BARRIER", "COPYCAT", "OVERGUARD", "CHAOS", "SCOUNDREL", "GHOSTLY", "MAX POISON", "STEEL SKIN", "VENOMOUS", "STINKY"], stats: { hp: 181, atk: 78, mag: 100, def: 85, res: 93, spd: 95 }, sprite: "assets/189_n.png" }, sparkly: { houses: ["Atlantian", "Whimsical"], moves: ["NIBBLE", "WAVE SPLASH", "DANCE", "PSIONIC", "AQUALUNG", "STARBOLT", "LIGHT RAIN", "WHIRL", "SKY CANNON", "DELUGE", "LIGHT SHIELD", "SATS TOSS", "BLIZZARD LANCE", "AQUA LANCE", "ZAP TACKLE", "TIME BREAK", "MAELSTROM", "BLIZZARD BEAM", "STARLIGHT", "DARK SONG", "CACTUS BASH"], passives: ["SLIMY SCALES", "SUPERCHARGE", "BLUBBER", "SLUDGE", "CLOUD SEED", "COPYCAT", "CALM MIST", "RAINBOW AURA", "SCOUNDREL", "DRENCH", "MAX POISON", "FLASHBANG", "HOT WATER", "STINKY"], sprite: "assets/189_s.png" } },
 "190 Fluffin": { normal: { houses: ["Mystic"], moves: ["CLAWS", "HEAL DANCE", "MAGIC SONG", "PUMMEL", "DAYDREAM", "MAGIC BLAST", "BERSERK", "WINGS", "AETHER HEAL", "JUGGERNAUT", "TIME TRAVEL", "SOUL PUNCH", "LIGHT SONG", "MIRROR BURST", "ROCK SPELL", "HARMONIZE", "GRAND AURA", "LUSTER BEAM", "SEISMIC PULSE", "RADIANCE", "TERRA CRUSH"], passives: ["CLERIC", "FLIGHT", "TACTICIAN", "ROCK ARMOR", "MANA GIFT", "WONDER CHIRP", "SPELLSHIELD", "BRUISER", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "ELASTIC", "PROTECTOR", "CLOUD SEED"], stats: { hp: 99, atk: 42, mag: 54, def: 57, res: 70, spd: 49 }, sprite: "assets/190_n.png" }, sparkly: { houses: ["Nightwatch"], moves: ["CLAWS", "SHADE", "SHADOW", "BITE", "DAYDREAM", "POISON BITE", "CRUSH", "WINGS", "TIDAL WAVE", "SHADOW AXE", "WYRMFLARE", "WYVERN ASCENT", "OBLIVION", "NIGHTMARE", "DRACO BITE", "SKYDIVE", "DOOMSDAY", "DRAGON BEAM", "CRUSHING JAWS", "RADIANCE", "DARK CHOMP"], passives: ["PHANTOM", "FLIGHT", "CURSED", "TOXIC BODY", "TACTICIAN", "CHAOS", "BUSHIDO", "DRAGOON SOUL", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "RANDOM POISON", "PROTECTOR", "CLOUD SEED"], sprite: "assets/190_s.png" } },
 "191 Owlsage": { normal: { houses: ["Brawler", "Mystic"], moves: ["CLAWS", "HEAL DANCE", "MAGIC SONG", "PUMMEL", "DAYDREAM", "MAGIC BLAST", "BERSERK", "WINGS", "AETHER HEAL", "JUGGERNAUT", "TIME TRAVEL", "SOUL PUNCH", "LIGHT SONG", "MIRROR BURST", "ROCK SPELL", "HARMONIZE", "GRAND AURA", "LUSTER BEAM", "SEISMIC PULSE", "RADIANCE", "TERRA CRUSH"], passives: ["CLERIC", "FLIGHT", "TACTICIAN", "ROCK ARMOR", "MANA GIFT", "WONDER CHIRP", "SPELLSHIELD", "BRUISER", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "ELASTIC", "PROTECTOR", "CLOUD SEED"], stats: { hp: 130, atk: 54, mag: 73, def: 74, res: 81, spd: 70 }, sprite: "assets/191_n.png" }, sparkly: { houses: ["Dragoon", "Nightwatch"], moves: ["CLAWS", "SHADE", "SHADOW", "BITE", "DAYDREAM", "POISON BITE", "CRUSH", "WINGS", "TIDAL WAVE", "SHADOW AXE", "WYRMFLARE", "WYVERN ASCENT", "OBLIVION", "NIGHTMARE", "DRACO BITE", "SKYDIVE", "DOOMSDAY", "DRAGON BEAM", "CRUSHING JAWS", "RADIANCE", "DARK CHOMP"], passives: ["PHANTOM", "FLIGHT", "CURSED", "TOXIC BODY", "TACTICIAN", "CHAOS", "BUSHIDO", "DRAGOON SOUL", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "RANDOM POISON", "PROTECTOR", "CLOUD SEED"], sprite: "assets/191_s.png" } },
 "192 Arcanowl": { normal: { houses: ["Brawler", "Mystic"], moves: ["CLAWS", "HEAL DANCE", "MAGIC SONG", "PUMMEL", "DAYDREAM", "MAGIC BLAST", "BERSERK", "WINGS", "AETHER HEAL", "JUGGERNAUT", "TIME TRAVEL", "SOUL PUNCH", "LIGHT SONG", "MIRROR BURST", "ROCK SPELL", "HARMONIZE", "GRAND AURA", "LUSTER BEAM", "SEISMIC PULSE", "RADIANCE", "TERRA CRUSH"], passives: ["CLERIC", "FLIGHT", "TACTICIAN", "ROCK ARMOR", "MANA GIFT", "WONDER CHIRP", "SPELLSHIELD", "BRUISER", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "ELASTIC", "PROTECTOR", "CLOUD SEED"], stats: { hp: 177, atk: 66, mag: 89, def: 98, res: 110, spd: 79 }, sprite: "assets/192_n.png" }, sparkly: { houses: ["Dragoon", "Nightwatch"], moves: ["CLAWS", "SHADE", "SHADOW", "BITE", "DAYDREAM", "POISON BITE", "CRUSH", "WINGS", "TIDAL WAVE", "SHADOW AXE", "WYRMFLARE", "WYVERN ASCENT", "OBLIVION", "NIGHTMARE", "DRACO BITE", "SKYDIVE", "DOOMSDAY", "DRAGON BEAM", "CRUSHING JAWS", "RADIANCE", "DARK CHOMP"], passives: ["PHANTOM", "FLIGHT", "CURSED", "TOXIC BODY", "TACTICIAN", "CHAOS", "BUSHIDO", "DRAGOON SOUL", "SHORT REST", "GALEFORCE", "COUNTER STANCE", "RANDOM POISON", "PROTECTOR", "CLOUD SEED"], sprite: "assets/192_s.png" } },
 "193 Snoosnail": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "SCORCH", "GUARD UP", "FIREBALL", "HEAT SHIELD", "HAMMER", "FORTIFY", "BLAZE BLAST", "ENFLAME", "BULWARK", "INFERNO PUNCH", "FIRE TOWER", "VOLCANO", "METAL BALL", "FIERY HORNS", "HEX", "STEEL BLADE", "TITAN BASH", "FIRE BEAM", "ERUPTION", "DARK SONG"], passives: ["HEAVY PLATE", "STALWART", "STEEL SKIN", "SMOLDER", "QUICK SHIELD", "TANK", "OVERGUARD", "HOT HEAD", "COUNTER STANCE", "METALSMITH", "MAX BURN", "BARRIER", "BIG HEART", "SOUL BLASTER"], stats: { hp: 116, atk: 47, mag: 57, def: 59, res: 59, spd: 38 }, sprite: "assets/193_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "FLARE", "WAVE SPLASH", "LIGHT RAIN", "SKY CANNON", "CRUSH", "AQUALUNG", "GLACIAL ORBS", "WYVERN ASCENT", "FROST PUNCH", "DELUGE", "BLIZZARD LANCE", "SKYDIVE", "AQUA LANCE", "HEX", "CRUSHING JAWS", "DRAGON BEAM", "BLIZZARD BEAM", "MAELSTROM", "DARK SONG"], passives: ["BUSHIDO", "STALWART", "DRAGOON SOUL", "CALM MIST", "SEASHORE", "SHARP TEETH", "SLIMY SCALES", "BLUBBER", "COUNTER STANCE", "AUTO FLARE", "DRENCH", "KAIJU STANCE", "BIG HEART", "SOUL BLASTER"], sprite: "assets/193_s.png" } },
 "194 Magmolten": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "SCORCH", "GUARD UP", "FIREBALL", "HEAT SHIELD", "HAMMER", "FORTIFY", "BLAZE BLAST", "ENFLAME", "BULWARK", "INFERNO PUNCH", "FIRE TOWER", "VOLCANO", "METAL BALL", "FIERY HORNS", "HEX", "STEEL BLADE", "TITAN BASH", "FIRE BEAM", "ERUPTION", "DARK SONG"], passives: ["HEAVY PLATE", "STALWART", "STEEL SKIN", "SMOLDER", "QUICK SHIELD", "TANK", "OVERGUARD", "HOT HEAD", "COUNTER STANCE", "METALSMITH", "MAX BURN", "BARRIER", "BIG HEART", "SOUL BLASTER"], stats: { hp: 152, atk: 67, mag: 66, def: 72, res: 78, spd: 46 }, sprite: "assets/194_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "FLARE", "WAVE SPLASH", "LIGHT RAIN", "SKY CANNON", "CRUSH", "AQUALUNG", "GLACIAL ORBS", "WYVERN ASCENT", "FROST PUNCH", "DELUGE", "BLIZZARD LANCE", "SKYDIVE", "AQUA LANCE", "HEX", "CRUSHING JAWS", "DRAGON BEAM", "BLIZZARD BEAM", "MAELSTROM", "DARK SONG"], passives: ["BUSHIDO", "STALWART", "DRAGOON SOUL", "CALM MIST", "SEASHORE", "SHARP TEETH", "SLIMY SCALES", "BLUBBER", "COUNTER STANCE", "AUTO FLARE", "DRENCH", "KAIJU STANCE", "BIG HEART", "SOUL BLASTER"], sprite: "assets/194_s.png" } },
 "195 Warloctopus": { normal: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "SCORCH", "GUARD UP", "FIREBALL", "HEAT SHIELD", "HAMMER", "FORTIFY", "BLAZE BLAST", "ENFLAME", "BULWARK", "INFERNO PUNCH", "FIRE TOWER", "VOLCANO", "METAL BALL", "FIERY HORNS", "HEX", "STEEL BLADE", "TITAN BASH", "FIRE BEAM", "ERUPTION", "DARK SONG"], passives: ["HEAVY PLATE", "STALWART", "STEEL SKIN", "SMOLDER", "QUICK SHIELD", "TANK", "OVERGUARD", "HOT HEAD", "COUNTER STANCE", "METALSMITH", "MAX BURN", "BARRIER", "BIG HEART", "SOUL BLASTER"], stats: { hp: 189, atk: 93, mag: 79, def: 100, res: 104, spd: 63 }, sprite: "assets/195_n.png" }, sparkly: { houses: ["Atlantian", "Dragoon"], moves: ["BITE", "TORRENT", "FLARE", "WAVE SPLASH", "LIGHT RAIN", "SKY CANNON", "CRUSH", "AQUALUNG", "GLACIAL ORBS", "WYVERN ASCENT", "FROST PUNCH", "DELUGE", "BLIZZARD LANCE", "SKYDIVE", "AQUA LANCE", "HEX", "CRUSHING JAWS", "DRAGON BEAM", "BLIZZARD BEAM", "MAELSTROM", "DARK SONG"], passives: ["BUSHIDO", "STALWART", "DRAGOON SOUL", "CALM MIST", "SEASHORE", "SHARP TEETH", "SLIMY SCALES", "BLUBBER", "COUNTER STANCE", "AUTO FLARE", "DRENCH", "KAIJU STANCE", "BIG HEART", "SOUL BLASTER"], sprite: "assets/195_s.png" } },
 "196 Jellyzip": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["ZAP", "DEWDROP", "BOLT", "WAVE SPLASH", "STARBOLT", "GLITTER", "WHIRL", "LIGHT RAIN", "THUNDERCLAP", "ZAP TACKLE", "TIDAL WAVE", "GLACIAL ORBS", "STARLIGHT", "DELUGE", "LIGHT SHIELD", "ARCANA", "MAELSTROM", "BLIZZARD BEAM", "RADIANCE", "LIGHT CANNON", "LUSTER BEAM"], passives: ["SUPERCHARGE", "DRENCH", "CALM MIST", "RAINBOW AURA", "AUTO BOLT", "FLASHBANG", "SLIMY SCALES", "ELECTRIFY", "RES BREAKER", "TOXIC BODY", "CLOUD SEED", "PHANTOM", "SPELLSHIELD", "SEASHORE"], stats: { hp: 91, atk: 37, mag: 73, def: 50, res: 53, spd: 62 }, sprite: "assets/196_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "FIREBALL", "WAVE SPLASH", "METEOR", "SHADE", "WILDFIRE", "HEATWAVE", "HEAT SHIELD", "FIRE BREATH", "FIRE TOWER", "METAL MAGIC", "ENFLAME", "WISPS", "FIRE FLOWER", "BULWARK", "ARCANA", "FIRE BEAM", "OBLIVION", "MAELSTROM", "STARLIGHT", "LUSTER BEAM"], passives: ["GUARD", "MAX BURN", "KAIJU STANCE", "TANK", "SMOLDER", "STEEL SKIN", "SUNFLARE", "HOT HEAD", "RES BREAKER", "TOXIC BODY", "BARRIER", "PHANTOM", "SPELLSHIELD", "QUICK SHIELD"], sprite: "assets/196_s.png" } },
 "197 Jellyzap": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["ZAP", "DEWDROP", "BOLT", "WAVE SPLASH", "STARBOLT", "GLITTER", "WHIRL", "LIGHT RAIN", "THUNDERCLAP", "ZAP TACKLE", "TIDAL WAVE", "GLACIAL ORBS", "STARLIGHT", "DELUGE", "LIGHT SHIELD", "ARCANA", "MAELSTROM", "BLIZZARD BEAM", "RADIANCE", "LIGHT CANNON", "LUSTER BEAM"], passives: ["SUPERCHARGE", "DRENCH", "CALM MIST", "RAINBOW AURA", "AUTO BOLT", "FLASHBANG", "SLIMY SCALES", "ELECTRIFY", "RES BREAKER", "TOXIC BODY", "CLOUD SEED", "PHANTOM", "SPELLSHIELD", "SEASHORE"], stats: { hp: 121, atk: 47, mag: 96, def: 59, res: 73, spd: 84 }, sprite: "assets/197_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "FIREBALL", "WAVE SPLASH", "METEOR", "SHADE", "WILDFIRE", "HEATWAVE", "HEAT SHIELD", "FIRE BREATH", "FIRE TOWER", "METAL MAGIC", "ENFLAME", "WISPS", "FIRE FLOWER", "BULWARK", "ARCANA", "FIRE BEAM", "OBLIVION", "MAELSTROM", "STARLIGHT", "LUSTER BEAM"], passives: ["GUARD", "MAX BURN", "KAIJU STANCE", "TANK", "SMOLDER", "STEEL SKIN", "SUNFLARE", "HOT HEAD", "RES BREAKER", "TOXIC BODY", "BARRIER", "PHANTOM", "SPELLSHIELD", "QUICK SHIELD"], sprite: "assets/197_s.png" } },
 "198 Jellystorm": { normal: { houses: ["Atlantian", "Whimsical"], moves: ["ZAP", "DEWDROP", "BOLT", "WAVE SPLASH", "STARBOLT", "GLITTER", "WHIRL", "LIGHT RAIN", "THUNDERCLAP", "ZAP TACKLE", "TIDAL WAVE", "GLACIAL ORBS", "STARLIGHT", "DELUGE", "LIGHT SHIELD", "ARCANA", "MAELSTROM", "BLIZZARD BEAM", "RADIANCE", "LIGHT CANNON", "LUSTER BEAM"], passives: ["SUPERCHARGE", "DRENCH", "CALM MIST", "RAINBOW AURA", "AUTO BOLT", "FLASHBANG", "SLIMY SCALES", "ELECTRIFY", "RES BREAKER", "TOXIC BODY", "CLOUD SEED", "PHANTOM", "SPELLSHIELD", "SEASHORE"], stats: { hp: 157, atk: 66, mag: 118, def: 83, res: 92, spd: 104 }, sprite: "assets/198_n.png" }, sparkly: { houses: ["Fireborn", "Ironclad"], moves: ["GRIND", "FIREBALL", "WAVE SPLASH", "METEOR", "SHADE", "WILDFIRE", "HEATWAVE", "HEAT SHIELD", "FIRE BREATH", "FIRE TOWER", "METAL MAGIC", "ENFLAME", "WISPS", "FIRE FLOWER", "BULWARK", "ARCANA", "FIRE BEAM", "OBLIVION", "MAELSTROM", "STARLIGHT", "LUSTER BEAM"], passives: ["GUARD", "MAX BURN", "KAIJU STANCE", "TANK", "SMOLDER", "STEEL SKIN", "SUNFLARE", "HOT HEAD", "RES BREAKER", "TOXIC BODY", "BARRIER", "PHANTOM", "SPELLSHIELD", "QUICK SHIELD"], sprite: "assets/198_s.png" } },
 "199 Rohoot": { normal: { houses: ["Brawler", "Ironclad"], moves: ["CLAWS", "GUARD UP", "SHARDS", "UPPERCUT", "WINGS", "DISARM", "BIG BRAWL", "RAZOR", "TALONS", "SKEWER", "BOULDER BREAK", "SKYDIVE", "TITAN BASH", "METAL BALL", "ROCK SPELL", "BARRAGE", "SEISMIC PULSE", "STEEL BLADE", "TERRA CRUSH", "RECKLESS PUNCH", "CLOBBER"], passives: ["FLIGHT", "ROCK ARMOR", "BRUISER", "STEEL SKIN", "WILD HEART", "HEAVY PUNCHER", "OVERGUARD", "LIMIT BREAK", "CRITICAL EYE", "FIRE TALONS", "BIG HEART", "BERSERKER", "GALEFORCE", "APEX MON"], stats: { hp: 100, atk: 71, mag: 46, def: 51, res: 54, spd: 57 }, sprite: "assets/199_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["CLAWS", "BITE", "BONK", "MAGIC SONG", "WINGS", "CHOMP", "CRUSH", "TAIL SLAM", "TALONS", "SPIKY TAIL", "DRACO BITE", "SKYDIVE", "WYVERN ASCENT", "BLACK STORM", "NEEDLE LANCE", "BARRAGE", "HORN", "CRUSHING JAWS", "RECKLESS PUNCH", "GRAND AURA", "CLOBBER"], passives: ["FLIGHT", "BUSHIDO", "SPELLSHIELD", "SOUL BLASTER", "WILD HEART", "FIRE TALONS", "DRAGOON SOUL", "MANA GIFT", "CRITICAL EYE", "FIRE TALONS", "RES BREAKER", "BIG HEART", "GALEFORCE", "APEX MON"], sprite: "assets/199_s.png" } },
 "200 Rohawk": { normal: { houses: ["Brawler", "Ironclad"], moves: ["CLAWS", "GUARD UP", "SHARDS", "UPPERCUT", "WINGS", "DISARM", "BIG BRAWL", "RAZOR", "TALONS", "SKEWER", "BOULDER BREAK", "SKYDIVE", "TITAN BASH", "METAL BALL", "ROCK SPELL", "BARRAGE", "SEISMIC PULSE", "STEEL BLADE", "TERRA CRUSH", "RECKLESS PUNCH", "CLOBBER"], passives: ["FLIGHT", "ROCK ARMOR", "BRUISER", "STEEL SKIN", "WILD HEART", "HEAVY PUNCHER", "OVERGUARD", "LIMIT BREAK", "CRITICAL EYE", "FIRE TALONS", "BIG HEART", "BERSERKER", "GALEFORCE", "APEX MON"], stats: { hp: 128, atk: 98, mag: 60, def: 65, res: 68, spd: 69 }, sprite: "assets/200_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["CLAWS", "BITE", "BONK", "MAGIC SONG", "WINGS", "CHOMP", "CRUSH", "TAIL SLAM", "TALONS", "SPIKY TAIL", "DRACO BITE", "SKYDIVE", "WYVERN ASCENT", "BLACK STORM", "NEEDLE LANCE", "BARRAGE", "HORN", "CRUSHING JAWS", "RECKLESS PUNCH", "GRAND AURA", "CLOBBER"], passives: ["FLIGHT", "BUSHIDO", "SPELLSHIELD", "SOUL BLASTER", "WILD HEART", "FIRE TALONS", "DRAGOON SOUL", "MANA GIFT", "CRITICAL EYE", "FIRE TALONS", "RES BREAKER", "BIG HEART", "GALEFORCE", "APEX MON"], sprite: "assets/200_s.png" } },
 "201 Griffiron": { normal: { houses: ["Brawler", "Ironclad"], moves: ["CLAWS", "GUARD UP", "SHARDS", "UPPERCUT", "WINGS", "DISARM", "BIG BRAWL", "RAZOR", "TALONS", "SKEWER", "BOULDER BREAK", "SKYDIVE", "TITAN BASH", "METAL BALL", "ROCK SPELL", "BARRAGE", "SEISMIC PULSE", "STEEL BLADE", "TERRA CRUSH", "RECKLESS PUNCH", "CLOBBER"], passives: ["FLIGHT", "ROCK ARMOR", "BRUISER", "STEEL SKIN", "WILD HEART", "HEAVY PUNCHER", "OVERGUARD", "LIMIT BREAK", "CRITICAL EYE", "FIRE TALONS", "BIG HEART", "BERSERKER", "GALEFORCE", "APEX MON"], stats: { hp: 165, atk: 116, mag: 73, def: 93, res: 90, spd: 91 }, sprite: "assets/201_n.png" }, sparkly: { houses: ["Dragoon", "Mystic"], moves: ["CLAWS", "BITE", "BONK", "MAGIC SONG", "WINGS", "CHOMP", "CRUSH", "TAIL SLAM", "TALONS", "SPIKY TAIL", "DRACO BITE", "SKYDIVE", "WYVERN ASCENT", "BLACK STORM", "NEEDLE LANCE", "BARRAGE", "HORN", "CRUSHING JAWS", "RECKLESS PUNCH", "GRAND AURA", "CLOBBER"], passives: ["FLIGHT", "BUSHIDO", "SPELLSHIELD", "SOUL BLASTER", "WILD HEART", "FIRE TALONS", "DRAGOON SOUL", "MANA GIFT", "CRITICAL EYE", "FIRE TALONS", "RES BREAKER", "BIG HEART", "GALEFORCE", "APEX MON"], sprite: "assets/201_s.png" } },
 "202 Elixapot": { normal: { houses: ["Dragoon", "Nightwatch"], moves: ["FLARE", "SHADE", "MAGIC SONG", "DEWDROP", "POISON CLOUD", "BREATH", "GHOST BREATH", "SCATHE", "ROCK SPELL", "WYRMFLARE", "NIGHTMARE", "AETHER HEAL", "DRAGON BEAM", "DRACO BITE", "HEX", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["RANDOM POISON", "BARRIER", "AUTO FLARE", "MAX POISON", "SOUL BLASTER", "CHAOS", "DRAGON EYE", "VENOMOUS", "CALM MIST", "TOXIC BODY", "CURSED", "SPELLSHIELD", "DRAGOON SOUL", "KAIJU STANCE"], stats: { hp: 97, atk: 44, mag: 70, def: 49, res: 57, spd: 61 }, sprite: "assets/202_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["ZAP", "FIREBALL", "MAGIC SONG", "DEWDROP", "WILDFIRE", "STARBOLT", "FIRE BREATH", "HEATWAVE", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "AETHER HEAL", "STARLIGHT", "HEX", "WISPS", "TIME BREAK", "MAELSTROM", "FIRE BEAM", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["SMOLDER", "BARRIER", "SOUL BLASTER", "MAX POISON", "FLASHBANG", "HOT HEAD", "SONGBIRD", "RAINBOW AURA", "CALM MIST", "MAX BURN", "SUNFLARE", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED"], sprite: "assets/202_s.png" } },
 "203 Elixabrew": { normal: { houses: ["Dragoon", "Nightwatch"], moves: ["FLARE", "SHADE", "MAGIC SONG", "DEWDROP", "POISON CLOUD", "BREATH", "GHOST BREATH", "SCATHE", "ROCK SPELL", "WYRMFLARE", "NIGHTMARE", "AETHER HEAL", "DRAGON BEAM", "DRACO BITE", "HEX", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["RANDOM POISON", "BARRIER", "AUTO FLARE", "MAX POISON", "SOUL BLASTER", "CHAOS", "DRAGON EYE", "VENOMOUS", "CALM MIST", "TOXIC BODY", "CURSED", "SPELLSHIELD", "DRAGOON SOUL", "KAIJU STANCE"], stats: { hp: 125, atk: 58, mag: 91, def: 59, res: 82, spd: 77 }, sprite: "assets/203_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["ZAP", "FIREBALL", "MAGIC SONG", "DEWDROP", "WILDFIRE", "STARBOLT", "FIRE BREATH", "HEATWAVE", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "AETHER HEAL", "STARLIGHT", "HEX", "WISPS", "TIME BREAK", "MAELSTROM", "FIRE BEAM", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["SMOLDER", "BARRIER", "SOUL BLASTER", "MAX POISON", "FLASHBANG", "HOT HEAD", "SONGBIRD", "RAINBOW AURA", "CALM MIST", "MAX BURN", "SUNFLARE", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED"], sprite: "assets/203_s.png" } },
 "204 Elixadon": { normal: { houses: ["Dragoon", "Nightwatch"], moves: ["FLARE", "SHADE", "MAGIC SONG", "DEWDROP", "POISON CLOUD", "BREATH", "GHOST BREATH", "SCATHE", "ROCK SPELL", "WYRMFLARE", "NIGHTMARE", "AETHER HEAL", "DRAGON BEAM", "DRACO BITE", "HEX", "TIME BREAK", "DOOMSDAY", "OBLIVION", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["RANDOM POISON", "BARRIER", "AUTO FLARE", "MAX POISON", "SOUL BLASTER", "CHAOS", "DRAGON EYE", "VENOMOUS", "CALM MIST", "TOXIC BODY", "CURSED", "SPELLSHIELD", "DRAGOON SOUL", "KAIJU STANCE"], stats: { hp: 161, atk: 73, mag: 124, def: 81, res: 98, spd: 101 }, sprite: "assets/204_n.png" }, sparkly: { houses: ["Fireborn", "Whimsical"], moves: ["ZAP", "FIREBALL", "MAGIC SONG", "DEWDROP", "WILDFIRE", "STARBOLT", "FIRE BREATH", "HEATWAVE", "FIRE FLOWER", "THUNDERCLAP", "FIRE TOWER", "AETHER HEAL", "STARLIGHT", "HEX", "WISPS", "TIME BREAK", "MAELSTROM", "FIRE BEAM", "LUSTER BEAM", "LIGHT SONG", "DARK SONG"], passives: ["SMOLDER", "BARRIER", "SOUL BLASTER", "MAX POISON", "FLASHBANG", "HOT HEAD", "SONGBIRD", "RAINBOW AURA", "CALM MIST", "MAX BURN", "SUNFLARE", "SPELLSHIELD", "SUPERCHARGE", "CLOUD SEED"], sprite: "assets/204_s.png" } },
 "205 Meowmau": { normal: { houses: ["Whimsical"], moves: ["CLAWS", "STAR", "DANCE", "UPPERCUT", "DAZZLE", "GLITTER", "TANTRUM", "SKY CANNON", "ZAP TACKLE", "THUNDERCLAP", "SOUL PUNCH", "TIME BREAK", "STARLIGHT", "LIGHT SHIELD", "BOULDER BREAK", "TALONS", "RADIANCE", "LIGHT CANNON", "TERRA CRUSH", "GRAND AURA", "SEISMIC PULSE"], passives: ["ANIMATED", "LUCKY CHARM", "SLUGGER", "FLASHBANG", "WARP SPEED", "ELASTIC", "SUPERCHARGE", "BRUISER", "TACTICIAN", "WONDER CHIRP", "APEX MON", "RAINBOW AURA", "CRITICAL EYE", "MY HERO"], stats: { hp: 93, atk: 39, mag: 73, def: 45, res: 50, spd: 71 }, sprite: "assets/205_n.png" }, sparkly: { houses: ["Nightwatch"], moves: ["CLAWS", "SHADOW", "FIREBALL", "MURK", "METEOR", "WILDFIRE", "FIRE BREATH", "HEATWAVE", "GHOST BREATH", "FIRE FLOWER", "NECTAR DRAIN", "TIME BREAK", "FIRE BEAM", "ENFLAME", "OBLIVION", "FIRE TOWER", "SEISMIC PULSE", "MAELSTROM", "BLIZZARD BEAM", "GRAND AURA", "DOOMSDAY"], passives: ["ANIMATED", "LUCKY CHARM", "VENOMOUS", "PHANTOM", "WARP SPEED", "ELASTIC", "SUNFLARE", "CURSED", "TACTICIAN", "WONDER CHIRP", "CRITICAL EYE", "SMOLDER", "APEX MON", "MY HERO"], sprite: "assets/205_s.png" } },
 "206 Bastcat": { normal: { houses: ["Brawler", "Whimsical"], moves: ["CLAWS", "STAR", "DANCE", "UPPERCUT", "DAZZLE", "GLITTER", "TANTRUM", "SKY CANNON", "ZAP TACKLE", "THUNDERCLAP", "SOUL PUNCH", "TIME BREAK", "STARLIGHT", "LIGHT SHIELD", "BOULDER BREAK", "TALONS", "RADIANCE", "LIGHT CANNON", "TERRA CRUSH", "GRAND AURA", "SEISMIC PULSE"], passives: ["ANIMATED", "LUCKY CHARM", "SLUGGER", "FLASHBANG", "WARP SPEED", "ELASTIC", "SUPERCHARGE", "BRUISER", "TACTICIAN", "WONDER CHIRP", "APEX MON", "RAINBOW AURA", "CRITICAL EYE", "MY HERO"], stats: { hp: 124, atk: 52, mag: 90, def: 54, res: 74, spd: 88 }, sprite: "assets/206_n.png" }, sparkly: { houses: ["Fireborn", "Nightwatch"], moves: ["CLAWS", "SHADOW", "FIREBALL", "MURK", "METEOR", "WILDFIRE", "FIRE BREATH", "HEATWAVE", "GHOST BREATH", "FIRE FLOWER", "NECTAR DRAIN", "TIME BREAK", "FIRE BEAM", "ENFLAME", "OBLIVION", "FIRE TOWER", "SEISMIC PULSE", "MAELSTROM", "BLIZZARD BEAM", "GRAND AURA", "DOOMSDAY"], passives: ["ANIMATED", "LUCKY CHARM", "VENOMOUS", "PHANTOM", "WARP SPEED", "ELASTIC", "SUNFLARE", "CURSED", "TACTICIAN", "WONDER CHIRP", "CRITICAL EYE", "SMOLDER", "APEX MON", "MY HERO"], sprite: "assets/206_s.png" } },
 "207 Cleocatra": { normal: { houses: ["Brawler", "Whimsical"], moves: ["CLAWS", "STAR", "DANCE", "UPPERCUT", "DAZZLE", "GLITTER", "TANTRUM", "SKY CANNON", "ZAP TACKLE", "THUNDERCLAP", "SOUL PUNCH", "TIME BREAK", "STARLIGHT", "LIGHT SHIELD", "BOULDER BREAK", "TALONS", "RADIANCE", "LIGHT CANNON", "TERRA CRUSH", "GRAND AURA", "SEISMIC PULSE"], passives: ["ANIMATED", "LUCKY CHARM", "SLUGGER", "FLASHBANG", "WARP SPEED", "ELASTIC", "SUPERCHARGE", "BRUISER", "TACTICIAN", "WONDER CHIRP", "APEX MON", "RAINBOW AURA", "CRITICAL EYE", "MY HERO"], stats: { hp: 160, atk: 70, mag: 123, def: 76, res: 90, spd: 111 }, sprite: "assets/207_n.png" }, sparkly: { houses: ["Fireborn", "Nightwatch"], moves: ["CLAWS", "SHADOW", "FIREBALL", "MURK", "METEOR", "WILDFIRE", "FIRE BREATH", "HEATWAVE", "GHOST BREATH", "FIRE FLOWER", "NECTAR DRAIN", "TIME BREAK", "FIRE BEAM", "ENFLAME", "OBLIVION", "FIRE TOWER", "SEISMIC PULSE", "MAELSTROM", "BLIZZARD BEAM", "GRAND AURA", "DOOMSDAY"], passives: ["ANIMATED", "LUCKY CHARM", "VENOMOUS", "PHANTOM", "WARP SPEED", "ELASTIC", "SUNFLARE", "CURSED", "TACTICIAN", "WONDER CHIRP", "CRITICAL EYE", "SMOLDER", "APEX MON", "MY HERO"], sprite: "assets/207_s.png" } },
 "208 Millapod": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "FLARE", "BRAMBLE", "PETAL", "POISON BITE", "BREATH", "SPORES", "CRUSH", "SPIKY TAIL", "WYRMFLARE", "ENDLESS VINES", "DRACO BITE", "LEAF BEAM", "WILD WIND", "WYVERN ASCENT", "LEAF STORM", "CRUSHING JAWS", "DRAGON BEAM", "WILDGROWTH", "DARK CHOMP", "SEISMIC PULSE"], passives: ["SLUDGE", "VICIOUS", "SHARP TEETH", "SAPROLING", "MAX POISON", "TOXIC BODY", "STALWART", "TUNNELER", "MORE SPORE", "KAIJU STANCE", "REGEN SCALES", "DRAGOON SOUL", "ROCK ARMOR", "WILD HEART"], stats: { hp: 94, atk: 59, mag: 46, def: 63, res: 64, spd: 41 }, sprite: "assets/208_n.png" }, sparkly: { houses: ["Fireborn", "Nightwatch"], moves: ["MURK", "SHADE", "METEOR", "FIREBALL", "POISON BITE", "GHOST BREATH", "WILDFIRE", "REND", "FIERY HORNS", "SHADOW AXE", "INFERNO PUNCH", "NIGHTMARE", "FIRE BEAM", "FIRE TOWER", "ENFLAME", "FIRE FLOWER", "VOLCANO", "OBLIVION", "CLOBBER", "DARK CHOMP", "SEISMIC PULSE"], passives: ["CURSED", "VICIOUS", "GHOSTLY", "DARK HARVEST", "MAX BURN", "TOXIC BODY", "STALWART", "TUNNELER", "SMOLDER", "PHANTOM", "SUNFLARE", "CHAOS", "ROCK ARMOR", "WILD HEART"], sprite: "assets/208_s.png" } },
 "209 Centascale": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "FLARE", "BRAMBLE", "PETAL", "POISON BITE", "BREATH", "SPORES", "CRUSH", "SPIKY TAIL", "WYRMFLARE", "ENDLESS VINES", "DRACO BITE", "LEAF BEAM", "WILD WIND", "WYVERN ASCENT", "LEAF STORM", "CRUSHING JAWS", "DRAGON BEAM", "WILDGROWTH", "DARK CHOMP", "SEISMIC PULSE"], passives: ["SLUDGE", "VICIOUS", "SHARP TEETH", "SAPROLING", "MAX POISON", "TOXIC BODY", "STALWART", "TUNNELER", "MORE SPORE", "KAIJU STANCE", "REGEN SCALES", "DRAGOON SOUL", "ROCK ARMOR", "WILD HEART"], stats: { hp: 123, atk: 75, mag: 61, def: 81, res: 86, spd: 58 }, sprite: "assets/209_n.png" }, sparkly: { houses: ["Fireborn", "Nightwatch"], moves: ["MURK", "SHADE", "METEOR", "FIREBALL", "POISON BITE", "GHOST BREATH", "WILDFIRE", "REND", "FIERY HORNS", "SHADOW AXE", "INFERNO PUNCH", "NIGHTMARE", "FIRE BEAM", "FIRE TOWER", "ENFLAME", "FIRE FLOWER", "VOLCANO", "OBLIVION", "CLOBBER", "DARK CHOMP", "SEISMIC PULSE"], passives: ["CURSED", "VICIOUS", "GHOSTLY", "DARK HARVEST", "MAX BURN", "TOXIC BODY", "STALWART", "TUNNELER", "SMOLDER", "PHANTOM", "SUNFLARE", "CHAOS", "ROCK ARMOR", "WILD HEART"], sprite: "assets/209_s.png" } },
 "210 Dragapede": { normal: { houses: ["Dragoon", "Overgrowth"], moves: ["BITE", "FLARE", "BRAMBLE", "PETAL", "POISON BITE", "BREATH", "SPORES", "CRUSH", "SPIKY TAIL", "WYRMFLARE", "ENDLESS VINES", "DRACO BITE", "LEAF BEAM", "WILD WIND", "WYVERN ASCENT", "LEAF STORM", "CRUSHING JAWS", "DRAGON BEAM", "WILDGROWTH", "DARK CHOMP", "SEISMIC PULSE"], passives: ["SLUDGE", "VICIOUS", "SHARP TEETH", "SAPROLING", "MAX POISON", "TOXIC BODY", "STALWART", "TUNNELER", "MORE SPORE", "KAIJU STANCE", "REGEN SCALES", "DRAGOON SOUL", "ROCK ARMOR", "WILD HEART"], stats: { hp: 169, atk: 96, mag: 72, def: 104, res: 108, spd: 73 }, sprite: "assets/210_n.png" }, sparkly: { houses: ["Fireborn", "Nightwatch"], moves: ["MURK", "SHADE", "METEOR", "FIREBALL", "POISON BITE", "GHOST BREATH", "WILDFIRE", "REND", "FIERY HORNS", "SHADOW AXE", "INFERNO PUNCH", "NIGHTMARE", "FIRE BEAM", "FIRE TOWER", "ENFLAME", "FIRE FLOWER", "VOLCANO", "OBLIVION", "CLOBBER", "DARK CHOMP", "SEISMIC PULSE"], passives: ["CURSED", "VICIOUS", "GHOSTLY", "DARK HARVEST", "MAX BURN", "TOXIC BODY", "STALWART", "TUNNELER", "SMOLDER", "PHANTOM", "SUNFLARE", "CHAOS", "ROCK ARMOR", "WILD HEART"], sprite: "assets/210_s.png" } },
 "211 Kiplet": { normal: { houses: ["Atlantian"], moves: ["CLAWS", "DOUBLE BUBBLE", "KISS", "DEWDROP", "BLOSSOM", "MAGIC BLAST", "WHIRL", "ENERGY WIPE", "LIGHT RAIN", "TIDAL WAVE", "HARMONIZE", "WYRMFLARE", "STARLIGHT", "AETHER HEAL", "DELUGE", "ARCANA", "BLIZZARD BEAM", "MAELSTROM", "LIGHT SONG", "GRAND AURA", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "LONG REST", "SUPERCHARGE", "MANA GIFT", "RES BREAKER", "SPELLSHIELD", "ANIMATED", "CLERIC", "CALM MIST", "BIG HEART", "COPYCAT", "SEASHORE", "RAINBOW AURA", "SHADOW GIFT"], stats: { hp: 91, atk: 48, mag: 57, def: 54, res: 55, spd: 72 }, sprite: "assets/211_n.png" }, sparkly: { houses: ["Brawler"], moves: ["CLAWS", "PUMMEL", "METEOR", "UPPERCUT", "BLOSSOM", "RAZOR", "TANTRUM", "QUADRA LANCE", "BIG BRAWL", "ROCK SPELL", "BULWARK", "WYRMFLARE", "STARLIGHT", "SOUL PUNCH", "BOULDER BREAK", "SKEWER", "TERRA CRUSH", "SEISMIC PULSE", "TITAN BASH", "STEEL BLADE", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "BRUISER", "SUPERCHARGE", "GUARD", "BARRIER", "QUICK SHIELD", "ANIMATED", "LIMIT BREAK", "LONG REST", "BIG HEART", "COPYCAT", "EXOSKELETON", "RAINBOW AURA", "SHADOW GIFT"], sprite: "assets/211_s.png" } },
 "212 Kippurr": { normal: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "DOUBLE BUBBLE", "KISS", "DEWDROP", "BLOSSOM", "MAGIC BLAST", "WHIRL", "ENERGY WIPE", "LIGHT RAIN", "TIDAL WAVE", "HARMONIZE", "WYRMFLARE", "STARLIGHT", "AETHER HEAL", "DELUGE", "ARCANA", "BLIZZARD BEAM", "MAELSTROM", "LIGHT SONG", "GRAND AURA", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "LONG REST", "SUPERCHARGE", "MANA GIFT", "RES BREAKER", "SPELLSHIELD", "ANIMATED", "CLERIC", "CALM MIST", "BIG HEART", "COPYCAT", "SEASHORE", "RAINBOW AURA", "SHADOW GIFT"], stats: { hp: 120, atk: 61, mag: 80, def: 65, res: 70, spd: 91 }, sprite: "assets/212_n.png" }, sparkly: { houses: ["Ironclad", "Brawler"], moves: ["CLAWS", "PUMMEL", "METEOR", "UPPERCUT", "BLOSSOM", "RAZOR", "TANTRUM", "QUADRA LANCE", "BIG BRAWL", "ROCK SPELL", "BULWARK", "WYRMFLARE", "STARLIGHT", "SOUL PUNCH", "BOULDER BREAK", "SKEWER", "TERRA CRUSH", "SEISMIC PULSE", "TITAN BASH", "STEEL BLADE", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "BRUISER", "SUPERCHARGE", "GUARD", "BARRIER", "QUICK SHIELD", "ANIMATED", "LIMIT BREAK", "LONG REST", "BIG HEART", "COPYCAT", "EXOSKELETON", "RAINBOW AURA", "SHADOW GIFT"], sprite: "assets/212_s.png" } },
 "213 Kippycat": { normal: { houses: ["Atlantian", "Mystic"], moves: ["CLAWS", "DOUBLE BUBBLE", "KISS", "DEWDROP", "BLOSSOM", "MAGIC BLAST", "WHIRL", "ENERGY WIPE", "LIGHT RAIN", "TIDAL WAVE", "HARMONIZE", "WYRMFLARE", "STARLIGHT", "AETHER HEAL", "DELUGE", "ARCANA", "BLIZZARD BEAM", "MAELSTROM", "LIGHT SONG", "GRAND AURA", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "LONG REST", "SUPERCHARGE", "MANA GIFT", "RES BREAKER", "SPELLSHIELD", "ANIMATED", "CLERIC", "CALM MIST", "BIG HEART", "COPYCAT", "SEASHORE", "RAINBOW AURA", "SHADOW GIFT"], stats: { hp: 164, atk: 76, mag: 99, def: 80, res: 95, spd: 117 }, sprite: "assets/213_n.png" }, sparkly: { houses: ["Ironclad", "Brawler"], moves: ["CLAWS", "PUMMEL", "METEOR", "UPPERCUT", "BLOSSOM", "RAZOR", "TANTRUM", "QUADRA LANCE", "BIG BRAWL", "ROCK SPELL", "BULWARK", "WYRMFLARE", "STARLIGHT", "SOUL PUNCH", "BOULDER BREAK", "SKEWER", "TERRA CRUSH", "SEISMIC PULSE", "TITAN BASH", "STEEL BLADE", "SNEAKY STRIKES"], passives: ["LUCKY CHARM", "BRUISER", "SUPERCHARGE", "GUARD", "BARRIER", "QUICK SHIELD", "ANIMATED", "LIMIT BREAK", "LONG REST", "BIG HEART", "COPYCAT", "EXOSKELETON", "RAINBOW AURA", "SHADOW GIFT"], sprite: "assets/213_s.png" } },
 "214 Toatoad": { normal: { houses: ["Fireborn", "Whimsical"], moves: ["NIBBLE", "FIREBALL", "ZAP", "METEOR", "HEAT SHIELD", "BLAZE BLAST", "DAYDREAM", "STARBOLT", "LICK", "ENFLAME", "THUNDERCLAP", "BELLY FLOP", "RADIANCE", "FIRE TOWER", "LIGHT SHIELD", "ZAP TACKLE", "VOLCANO", "EXPLODE", "LIGHT CANNON", "STARLIGHT", "FIRE BEAM"], passives: ["CHUBBY", "WILD HEART", "BIG HEART", "HOT HEAD", "BIG TONGUE", "SMOLDER", "MAX BURN", "RAINBOW AURA", "STALWART", "SUPERCHARGE", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], stats: { hp: 96, atk: 54, mag: 54, def: 64, res: 65, spd: 45 }, sprite: "assets/214_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["NIBBLE", "WAVE SPLASH", "ROOT", "DOUBLE BUBBLE", "LIGHT RAIN", "AQUALUNG", "BLOSSOM", "THWACK", "LICK", "GLACIAL ORBS", "LEAF STORM", "FROST PUNCH", "WILDGROWTH", "DELUGE", "WOODLAND STEP", "WILD WIND", "STEAM SHOOT", "EXPLODE", "BLIZZARD BEAM", "LEAF BEAM", "CACTUS BASH"], passives: ["CHUBBY", "SEASHORE", "BIG HEART", "CALM MIST", "BIG TONGUE", "REGROWTH", "BLUBBER", "SAPROLING", "STALWART", "REGEN SCALES", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], sprite: "assets/214_s.png" } },
 "215 Toadjinn": { normal: { houses: ["Fireborn", "Whimsical"], moves: ["NIBBLE", "FIREBALL", "ZAP", "METEOR", "HEAT SHIELD", "BLAZE BLAST", "DAYDREAM", "STARBOLT", "LICK", "ENFLAME", "THUNDERCLAP", "BELLY FLOP", "RADIANCE", "FIRE TOWER", "LIGHT SHIELD", "ZAP TACKLE", "VOLCANO", "EXPLODE", "LIGHT CANNON", "STARLIGHT", "FIRE BEAM"], passives: ["CHUBBY", "WILD HEART", "BIG HEART", "HOT HEAD", "BIG TONGUE", "SMOLDER", "MAX BURN", "RAINBOW AURA", "STALWART", "SUPERCHARGE", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], stats: { hp: 128, atk: 68, mag: 71, def: 78, res: 83, spd: 60 }, sprite: "assets/215_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["NIBBLE", "WAVE SPLASH", "ROOT", "DOUBLE BUBBLE", "LIGHT RAIN", "AQUALUNG", "BLOSSOM", "THWACK", "LICK", "GLACIAL ORBS", "LEAF STORM", "FROST PUNCH", "WILDGROWTH", "DELUGE", "WOODLAND STEP", "WILD WIND", "STEAM SHOOT", "EXPLODE", "BLIZZARD BEAM", "LEAF BEAM", "CACTUS BASH"], passives: ["CHUBBY", "SEASHORE", "BIG HEART", "CALM MIST", "BIG TONGUE", "REGROWTH", "BLUBBER", "SAPROLING", "STALWART", "REGEN SCALES", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], sprite: "assets/215_s.png" } },
 "216 Explotoad": { normal: { houses: ["Fireborn", "Whimsical"], moves: ["NIBBLE", "FIREBALL", "ZAP", "METEOR", "HEAT SHIELD", "BLAZE BLAST", "DAYDREAM", "STARBOLT", "LICK", "ENFLAME", "THUNDERCLAP", "BELLY FLOP", "RADIANCE", "FIRE TOWER", "LIGHT SHIELD", "ZAP TACKLE", "VOLCANO", "EXPLODE", "LIGHT CANNON", "STARLIGHT", "FIRE BEAM"], passives: ["CHUBBY", "WILD HEART", "BIG HEART", "HOT HEAD", "BIG TONGUE", "SMOLDER", "MAX BURN", "RAINBOW AURA", "STALWART", "SUPERCHARGE", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], stats: { hp: 164, atk: 95, mag: 92, def: 106, res: 111, spd: 74 }, sprite: "assets/216_n.png" }, sparkly: { houses: ["Atlantian", "Overgrowth"], moves: ["NIBBLE", "WAVE SPLASH", "ROOT", "DOUBLE BUBBLE", "LIGHT RAIN", "AQUALUNG", "BLOSSOM", "THWACK", "LICK", "GLACIAL ORBS", "LEAF STORM", "FROST PUNCH", "WILDGROWTH", "DELUGE", "WOODLAND STEP", "WILD WIND", "STEAM SHOOT", "EXPLODE", "BLIZZARD BEAM", "LEAF BEAM", "CACTUS BASH"], passives: ["CHUBBY", "SEASHORE", "BIG HEART", "CALM MIST", "BIG TONGUE", "REGROWTH", "BLUBBER", "SAPROLING", "STALWART", "REGEN SCALES", "LAST STAND", "BOMB SCALING", "WONDER CHIRP", "APOCALYPSE"], sprite: "assets/216_s.png" } },
 "L01 Raivern": { normal: { houses: ["Atlantian", "Dragoon"], moves: ["BREATH", "SCATHE", "TORRENT", "WINGS", "THUNDERCLAP", "WYVERN ASCENT", "SKYDIVE", "AQUA LANCE", "SKY CANNON", "TIDAL WAVE", "DELUGE", "DRACO BITE", "GLACIAL ORBS", "DRAGON BEAM", "MAELSTROM", "WILD WIND", "LIGHT CANNON", "CRUSHING JAWS", "BLIZZARD LANCE", "BLIZZARD BEAM", "DOOMSDAY"], passives: ["DRAGON EYE", "DRAGOON SOUL", "FLIGHT", "DRENCH", "GALEFORCE", "KAIJU STANCE", "CALM MIST", "LEVIATHAN", "BUSHIDO", "APEX MON", "LAST STAND", "LIMIT BREAK", "SHARP TEETH", "MY HERO"], stats: { hp: 170, atk: 120, mag: 135, def: 95, res: 95, spd: 110 }, sprite: "assets/L01_n.png" }, sparkly: { houses: ["Fireborn", "Overgrowth"], moves: ["ROOT", "FIREBALL", "BRAMBLE", "PETAL", "THUNDERCLAP", "SCORCH", "VINE SLASH", "FIRE FLOWER", "SKY CANNON", "FIRE BREATH", "ENDLESS VINES", "BLOSSOM", "GLACIAL ORBS", "FIRE TOWER", "WILDGROWTH", "LEAF STORM", "LIGHT CANNON", "OBLIVION", "LEAF BEAM", "FIRE BEAM", "DOOMSDAY"], passives: ["SMOLDER", "SUNFLARE", "FLIGHT", "SAPROLING", "HOT HEAD", "KAIJU STANCE", "LEVIATHAN", "REGROWTH", "MAX BURN", "APEX MON", "LAST STAND", "REGEN SCALES", "LIMIT BREAK", "MY HERO"], sprite: "assets/L01_s.png" } },
 "L02 Lycana": { normal: { houses: ["Nightwatch", "Mystic"], moves: ["SHADE", "MURK", "PSIONIC", "BITE", "STAR", "NIGHTMARE", "HEX", "REND", "MAGIC SONG", "ARCANA", "SHADOW AXE", "DARK CHOMP", "TIME TRAVEL", "SHADOW AXE", "LUSTER BEAM", "DARK SONG", "TIME BREAK", "GRAND AURA", "DOOMSDAY", "OBLIVION", "ENERGY WIPE"], passives: ["SHADOW GIFT", "APOCALYPSE", "CURSED", "PHANTOM", "SUPERCHARGE", "SPELLSHIELD", "CHAOS", "RES BREAKER", "DARK HARVEST", "APEX MON", "LAST STAND", "SOUL BLASTER", "VENOMOUS", "MY HERO"], stats: { hp: 160, atk: 110, mag: 145, def: 85, res: 100, spd: 125 }, sprite: "assets/L02_n.png" }, sparkly: { houses: ["Atlantian", "Ironclad"], moves: ["GRIND", "DEWDROP", "DOUBLE BUBBLE", "METEOR", "BOLT", "WHIRL", "METAL MAGIC", "WAVE SPLASH", "MAGIC SONG", "GLACIAL ORBS", "DELUGE", "METAL BALL", "TIME TRAVEL", "OBLIVION", "MAELSTROM", "DOOMSDAY", "TIME BREAK", "SEISMIC PULSE", "TIDAL WAVE", "BLIZZARD BEAM", "ENERGY WIPE"], passives: ["CALM MIST", "APOCALYPSE", "GUARD", "DRENCH", "SLIMY SCALES", "SPELLSHIELD", "STEEL SKIN", "SEASHORE", "OVERGUARD", "APEX MON", "LAST STAND", "HEAVY PLATE", "BLUBBER", "MY HERO"], sprite: "assets/L02_s.png" } },
 "L03 Wrathalisk": { normal: { houses: ["Overgrowth", "Dragoon"], moves: ["BITE", "BRAMBLE", "CRUSH", "VINE SLASH", "POISON PUNCH", "CHOMP", "THWACK", "SPORES", "SPIKY TAIL", "DRACO BITE", "ENDLESS VINES", "CACTUS BASH", "WOODLAND STEP", "LEAF STORM", "CRUSHING JAWS", "WILDGROWTH", "JUGGERNAUT", "DRAGON BEAM", "LEAF BEAM", "TERRA CRUSH", "DOOMSDAY"], passives: ["LAST STAND", "APEX MON", "REGROWTH", "VICIOUS", "SAPROLING", "DRAGOON SOUL", "BERSERKER", "SHARP TEETH", "DRAGON EYE", "LEVIATHAN", "LAST STAND", "LIMIT BREAK", "HEALING GROVE", "MY HERO"], stats: { hp: 185, atk: 140, mag: 95, def: 115, res: 95, spd: 95 }, sprite: "assets/L03_n.png" }, sparkly: { houses: ["Whimsical", "Nightwatch"], moves: ["BITE", "MURK", "ZAP", "GLITTER", "POISON PUNCH", "POISON BITE", "SHOCK PUNCH", "DAZZLE", "SPIKY TAIL", "NIGHTMARE", "ZAP TACKLE", "SHADOW AXE", "WOODLAND STEP", "REND", "POISON CLOUD", "DARK CHOMP", "JUGGERNAUT", "CLOBBER", "RADIANCE", "LIGHT CANNON", "TERRA CRUSH"], passives: ["SHARP TEETH", "APEX MON", "PHANTOM", "FLASHBANG", "TOXIC BODY", "DRAGOON SOUL", "CHAOS", "SUPERCHARGE", "DARK HARVEST", "LEVIATHAN", "LAST STAND", "VENOMOUS", "RAINBOW AURA", "MY HERO"], sprite: "assets/L03_s.png" } },
   };

// --- 1. DATA AND DECLARATIONS ---
const vibes = ["Playful (MAG+/ATK-)", "Lazy (DEF+/ATK-)", "Humble (RES+/ATK-)", "Suave (SPD+/ATK-)", "Spicy (ATK+/MAG-)", "Somber (DEF+/MAG-)", "Mellow (RES+/MAG-)", "Bouncy (SPD+/MAG-)", "Reckless (ATK+/DEF-)", "Dramatic (MAG+/DEF-)", "Sweet (RES+/DEF-)", "Daring (SPD+/DEF-)", "Wild (ATK+/RES-)", "Goofy (MAG+/RES-)", "Clumsy (DEF+/RES-)", "Anxious (SPD+/RES-)", "Fierce (ATK+/SPD-)", "Zesty (MAG+/SPD-)", "Stalwart (DEF+/SPD-)", "Shy (RES+/SPD-)"];
   
const heldItemData = {
    "PLUMBERRY": { category: "combat", description: "TURN START: If HP is at or below 50%, heal 15% MAX HP. Once per battle." },
    "NOCONUT": { category: "combat", description: "BATTLE START: 50% chance to gain SHIELD equal to 15% MAX HP." },
    "GHOSTBERRY": { category: "combat", description: "BATTLE START: 50% chance to gain EVADE 1." },
    "CARROT": { category: "combat", description: "BATTLE START: 50% chance to gain REGEN 3." },
    "CABBAGE": { category: "combat", description: "BATTLE START: 50% chance to gain DEF UP 2." },
    "PUNKIN": { category: "combat", description: "BATTLE START: 50% chance to increase MAX HP by 10%." },
    "CORN": { category: "combat", description: "BATTLE START: 50% chance to gain HASTE 2." },
    "EGGPLANT": { category: "combat", description: "BATTLE START: 50% chance to gain MAG UP 2." },
    "ONION": { category: "combat", description: "BATTLE START: 50% chance to apply BLIND 2 to FRONT ENEMIES." },
    "POTATO": { category: "combat", description: "BATTLE START: 50% chance to gain ATK UP 2." },
    "BROCKLY": { category: "combat", description: "BATTLE START: 50% chance to gain HEXPROOF 2." },
    "TURNOP": { category: "combat", description: "BATTLE START: 50% chance to gain INVINCIBLE 1." },
    "FEATHER": { category: "combat", description: "Increase EVASION by 15% while in the BACK." },
    "TUFT OF FUR": { category: "combat", description: "Take 5% less damage while in the FRONT." },
    "METAL PIECE": { category: "combat", description: "This MoN's IRONCLAD moves also give it SHIELD equal to 5% MAX HP." },
    "ECTOPLASM": { category: "combat", description: "This MoN's NIGHTWATCH and MYSTIC moves deal 15% more damage." },
    "CRYSTAL HORN": { category: "combat", description: "This MoN's physical moves deal 15% more damage." },
    "DRAGON SCALE": { category: "combat", description: "While in the FRONT increase CRIT CHANCE by 20%." },
    "LIGHTNING SHROOM": { category: "combat", description: "This MoN's WHIMSICAL moves have a 10% chance to apply STUN 1." },
    "VENOM FANG": { category: "combat", description: "This MoN's NIGHTWATCH moves have a 50% chance to apply POISON 2." },
    "TIDE PEARL": { category: "combat", description: "This MoN's ATLANTIAN moves also heal all allies for 15% of this MoN's MAG." },
    "IRON BARK": { category: "combat", description: "BATTLE START: Gain SHIELD equal to 10% MAX HP." },
    "WILD MOSS": { category: "combat", description: "TURN START: Remove all debuffs from this MoN." },
    "WAR PAINT": { category: "combat", description: "While at or below 50% HP, this MoN's moves deal 30% more damage." },
    "MYSTERY SKULL": { category: "combat", description: "BATTLE START: 50% chance to apply DEF BREAK 2 or RES BREAK 2 to each enemy." },
    "SMOOTH SHELL": { category: "combat", description: "TURN START: 30% chance to spawn 1 SHELL token." },
    "PEBBLES": { category: "combat", description: "ON DAMAGED: Gain SHIELD equal to 5% MAX HP." },
    "SPIKY URCHIN": { category: "combat", description: "ON DAMAGED: Apply POISON 2 to the attacker." },
    "MAGE HAT": { category: "combat", description: "This MoN's magical moves deal 15% more damage." },
    "BALL OF FIRE": { category: "combat", description: "ON ATTACK: 50% chance to apply BURN 2." },
    "FLAMBERGE": { category: "combat", description: "(FIREBORN MoN only) This MoN's moves that target RANDOM ENEMY apply BURN 5 and RES BREAK 5." },
    "ICICLE": { category: "combat", description: "(ATLANTIAN MoN only) This MoN's moves that target ALL ENEMIES have a 15% chance to STUN 1." },
    "WHITE LOTUS": { category: "combat", description: "(OVERGROWTH MoN only) This MoN's DAMAGE moves also shield allies for 5% of their MAX HP." },
    "PENDULUM": { category: "combat", description: "(WHIMSICAL MoN only) If this MoN would faint, set HP to 1 instead. Once per battle." },
    "ANIMA": { category: "combat", description: "(NIGHTWATCH MoN only) This MoN's moves that target SINGLE ENEMY also hit the MoN behind its target." },
    "HEROIC SASH": { category: "combat", description: "(BRAWLER MoN only) While in the FRONT, this MoN can't take more than 40% of its MAX HP as damage." },
    "BOMB": { category: "combat", description: "(DRAGOON MoN only) This MoN's DAMAGE moves with 2 triggers or more also remove all buffs." },
    "RIBBON": { category: "combat", description: "(MYSTIC MoN only) BATTLE START: Gain REGEN 99. This MoN cannot be debuffed." },
    "CLAYMORE": { category: "combat", description: "(IRONCLAD MoN only) Increase this MoN's crit chance by 50%." },
    "TIME SHARD": { category: "combat", description: "TURN START: Reduce this MoN's move cooldowns by 1." },
    "VIBE CHARM": { category: "other", description: "BREEDING: If a parent holds this, the egg gets that parent's VIBE." },
    "ABILITY CHARM": { category: "other", description: "BREEDING: If a parent holds this, the egg gets that parent's first passive." },
    "EXP STAR": { category: "other", description: "Your whole team gains 50% more EXP from battles." },
    "MoN MAGNET": { category: "other", description: "Wild encounters always have 4 MoNs." },
    "ITEM FINDER": { category: "other", description: "Double the chance of item drops from MoNs and the environment." },
    "CANDY STONE": { category: "other", description: "Items dropped from MoNs have a 25% chance to turn into GUMDROP or LOLLIPOP." },
    "CHAMPION RING": { category: "combat", description: "BATTLE START: Gain INVINCIBLE 99." },
    "SPARKLY BALLOON": { category: "other", description: "Double the chance of SPARKLY MoNs appearing." }
};

const heldItemList = Object.keys(heldItemData);

// Held item effects the damage calc applies automatically. Items with a
// chance to trigger (POTATO, EGGPLANT, CABBAGE, etc.) are not applied; use
// the matching status toggles instead. Optional conditions:
//   holderHouse - only works when the holder is that house
//   position    - only works in that position ("Front" / "Back")
//   moveHouses  - only works on moves of those houses
//   maxHpPercent - only works while the holder is at or below that HP%
const heldItemEffects = {
    "CRYSTAL HORN": { physicalDamagePercent: 15 },
    "MAGE HAT":     { magicalDamagePercent: 15 },
    "ECTOPLASM":    { damagePercent: 15, moveHouses: ["Nightwatch", "Mystic"] },
    "WAR PAINT":    { damagePercent: 30, maxHpPercent: 50 },
    "DRAGON SCALE": { critChanceBonus: 20, position: "Front" },
    "CLAYMORE":     { critChanceBonus: 50, holderHouse: "Ironclad" },
    "TUFT OF FUR":  { damageTakenPercent: 5, position: "Front" },
    "FEATHER":      { evasionPercent: 15, position: "Back" },
    "HEROIC SASH":  { hitCapPercentMaxHp: 40, holderHouse: "Brawler", position: "Front" }
};

// Effects of the item held in a slot, or {} if its house/position
// requirement isn't met.
function getActiveItemEffects(num) {
    const eff = heldItemEffects[getSlotItem(num)];
    if (!eff) return {};
    if (eff.holderHouse && !getSlotTypes(num).includes(eff.holderHouse)) return {};
    if (eff.position && eff.position !== getSlotPosition(num)) return {};
    return eff;
}

function getSlotPosition(num) {
    return document.getElementById(`position-${num}`)?.value || "Front";
}

function getSlotItem(num) {
    return document.getElementById(`itemSelect-${num}`)?.value || "";
}
const types = ["Fireborn","Atlantian","Overgrowth","Whimsical","Nightwatch","Mystic","Dragoon","Ironclad","Brawler","Normal"];
const gradeMap = {'S': 1.0, 'A': 0.9, 'B': 0.85, 'C': 0.8, 'D': 0.75};

// Growth points come from level-up rows: each row gives one point to one of its
// three stats, or stays unspent. Every mon (normal and sparkly) has these rows.
const GROWTH_STATS = ['HP', 'ATK', 'MAG', 'DEF', 'RES', 'SPD'];
const GROWTH_ROWS = [
    { level: 8, options: ['HP', 'ATK', 'MAG'] },
    { level: 20, options: ['DEF', 'RES', 'SPD'] },
    { level: 32, options: ['ATK', 'MAG', 'SPD'] },
    { level: 44, options: ['DEF', 'RES', 'SPD'] },
    { level: 52, options: ['HP', 'ATK', 'MAG'] }
];
const GROWTH_CAP_TOTAL = GROWTH_ROWS.length;
// Most points a stat can ever have = how many rows offer it.
const growthMax = stat => GROWTH_ROWS.filter(r => r.options.includes(stat)).length;

// --- 2. LOGIC FUNCTIONS ---

function findMoveObject(moveName) {
    for (const type in moveData) {
        for (const tier in moveData[type]) {
            const found = moveData[type][tier].find(m => m.name === moveName);
            if (found) return found;
        }
    }
    return null;
}

// Helper: Scans moveData to find which Type category a move belongs to
function findMoveType(moveName) {
    for (const typeKey in moveData) {
        for (const tier in moveData[typeKey]) {
            if (moveData[typeKey][tier].some(m => m.name === moveName)) {
                return typeKey; // Returns "Normal", "Fireborn", etc.
            }
        }
    }
    return null;
}

function toggleDropdown(i, num) {
    const list = document.getElementById(`dropdown-list-${i}-${num}`);
    // Close all other dropdowns first (optional but recommended)
    document.querySelectorAll('.custom-dropdown-list').forEach(d => {
        if (d.id !== `dropdown-list-${i}-${num}`) d.style.display = "none";
    });
    list.style.display = (list.style.display === "block") ? "none" : "block";
}

// ---------------------------------------------------------------------
// Team Builder dropdowns: level headers, one passive group per box,
// greyed-out moves. Each form in monData has
//   moves:    21 entries = starting move, then 4 each for LV 4/16/28/40/48
//   passives: 14 entries = 2 starting passives, then 4 each for LV 12/24/36
// with repeated names kept, so list positions match the game.
// ---------------------------------------------------------------------
const MOVE_LEVELS = [4, 16, 28, 40, 48];
const PASSIVE_LEVELS = [12, 24, 36];

function groupHeaderHtml(text) {
    return `<div class="dropdown-group-header" style="padding: 3px 5px; background: #342420; color: #eadfc1; font-weight: bold; font-size: 0.75em; letter-spacing: 1px; text-align: center; cursor: default; pointer-events: none;">${text}</div>`;
}

// Map of list index -> header text to draw ABOVE that index.
function groupHeaders(list, headCount, startLabel, levels) {
    const headers = new Map();
    if (!list.length) return headers;
    headers.set(0, startLabel);
    if (list.length === headCount + levels.length * 4) {
        levels.forEach((lv, k) => headers.set(headCount + 4 * k, `LV ${lv}`));
    }
    return headers;
}

// Short tag next to a chosen move/passive ("Starting move", "Lv 16"...).
function groupTagFor(list, headCount, startTag, levels, name) {
    const idx = list.indexOf(name);
    if (idx < 0) return '';
    if (idx < headCount) return startTag;
    if (list.length !== headCount + levels.length * 4) return '';
    return `Lv ${levels[Math.floor((idx - headCount) / 4)]}`;
}

// The normal/sparkly form currently picked in a slot.
function getSlotForm(num) {
    const monSelect = document.getElementById(`monSelect-${num}`);
    const sparkleCheck = document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`);
    const mon = monSelect && monData[monSelect.value];
    if (!mon) return { moves: [], passives: [] };
    return (sparkleCheck && sparkleCheck.checked) ? mon.sparkly : mon.normal;
}

function setGroupTag(id, text, color) {
    const tag = document.getElementById(id);
    if (!tag) return;
    tag.innerText = text || '';
    if (color) tag.style.color = color;
}

// --- MOVES: greying out + level tags ---
function selectMove(i, num, moveName, tag) {
    // The hidden <select> stays the source of truth (export/import read it).
    const sel = document.getElementById(`move${i}-${num}`);
    if (sel) sel.value = moveName;
    toggleDropdown(i, num);
    updateMoveStyle(i, num, moveName, tag);
    updateMoveDisplay(moveName, `${i}-${num}`);
    refreshMoveLists(num);          // grey out moves that no longer fit
    // Keep the damage calc zone's move list in sync if this slot is the attacker.
    refreshDamageMoveListIfNeeded(num);
}

// Move rows: starting move is free, then one move per row (LV 4/16/28/40/48).
function moveRowsOf(form) {
    const mv = (form && form.moves) || [];
    if (mv.length !== 1 + MOVE_LEVELS.length * 4) return null;
    return MOVE_LEVELS.map((lv, k) => mv.slice(1 + 4 * k, 5 + 4 * k));
}

// Can all these moves be equipped together?
function movesFit(form, list) {
    return assignMoveRows(form, list) !== null;
}

// Which row each chosen move uses ({move: level}, starting move = 0), or null.
function assignMoveRows(form, list) {
    const chosen = list.filter(Boolean);
    if (new Set(chosen).size !== chosen.length) return null;
    const rows = moveRowsOf(form);
    if (!rows) return {};
    const rest = chosen.filter(x => x !== form.moves[0]);
    const owner = rows.map(() => -1);
    const place = (i, seen) => {
        for (let r = 0; r < rows.length; r++) {
            if (seen[r] || !rows[r].includes(rest[i])) continue;
            seen[r] = true;
            if (owner[r] < 0 || place(owner[r], seen)) { owner[r] = i; return true; }
        }
        return false;
    };
    if (!rest.every((_, i) => place(i, []))) return null;
    const out = {};
    if (chosen.includes(form.moves[0])) out[form.moves[0]] = 0;
    owner.forEach((i, r) => { if (i >= 0) out[rest[i]] = MOVE_LEVELS[r]; });
    return out;
}

// Rebuild the 4 move lists for a slot, greying moves that can't be learned
// alongside the other 3 boxes' moves.
function refreshMoveLists(num, form) {
    form = form || getSlotForm(num);
    const moves = (form && form.moves) || [];
    const darkTypes = ["Fireborn", "Nightwatch", "Atlantian", "Dragoon", "Brawler", "Ironclad"];
    const chosen = [1, 2, 3, 4].map(i => { const sel = document.getElementById(`move${i}-${num}`); return sel ? sel.value : ''; });
    const moveHeaders = groupHeaders(moves, 1, 'STARTING MOVE', MOVE_LEVELS);
    for (let i = 1; i <= 4; i++) {
        const list = document.getElementById(`dropdown-list-${i}-${num}`);
        if (!list) continue;
        const others = chosen.filter((x, j) => j !== i - 1 && x);
        let html = `<div onclick="selectMove(${i}, ${num}, '')" style="padding: 5px; cursor: pointer; background: var(--white); color: var(--black); border-bottom: 1px solid #342420;">Clear</div>`;
        moves.forEach((m, idx) => {
            if (moveHeaders.has(idx)) html += groupHeaderHtml(moveHeaders.get(idx));
            const tag = idx === 0 ? 'Starting move' : (moves.length === 21 ? `Lv ${MOVE_LEVELS[Math.floor((idx - 1) / 4)]}` : '');
            const type = findMoveType(m);
            const color = typeColors[type] || "#eadfc1";
            const icon = typeToIcon[type] || 'assets/house_default.png';
            const textColor = darkTypes.includes(type) ? "#eadfc1" : "#342420";
            const iconHtml = (type !== "Normal") ? `<img src="${icon}" style="width:16px; height:16px; pointer-events: none;">` : "";
            const ok = m === chosen[i - 1] || movesFit(form, [...others, m]);
            html += `<div class="move-opt${ok ? '' : ' off'}" ${ok ? `onclick="selectMove(${i}, ${num}, '${m}', '${tag}')"` : 'title="Can\'t be learned with your other moves"'}
                      style="background-color: ${color}; color: ${textColor}; padding: 5px; cursor: ${ok ? 'pointer' : 'not-allowed'};
                             display: flex; align-items: center; gap: 5px; border-bottom: 1px solid #342420;${ok ? '' : ' opacity: 0.35; filter: grayscale(1);'}">
                      ${iconHtml}
                      <span>${m}</span>
                  </div>`;
        });
        list.innerHTML = html;
    }
    // Tag each chosen move with the row it really uses.
    const rowsUsed = assignMoveRows(form, chosen);
    if (rowsUsed && moveRowsOf(form)) chosen.forEach((m, j) => {
        if (m && rowsUsed[m] !== undefined) setGroupTag(`move-tag-${j + 1}-${num}`, rowsUsed[m] === 0 ? 'Starting move' : `Lv ${rowsUsed[m]}`);
    });
}

function updateMoveStyle(i, num, moveName, tag) {
    const wrap = document.getElementById(`move-wrap-${i}-${num}`);
    const textDiv = document.getElementById(`move-display-${i}-${num}`);
    const icon = document.getElementById(`move-icon-${i}-${num}`);
    if (!wrap || !textDiv || !icon) return;

    // Safely update the span text without destroying the div's children
    const textSpan = textDiv.querySelector('span');
    if (textSpan) textSpan.innerText = moveName || `Move ${i}`;

    const moveType = findMoveType(moveName);
    const darkTypes = ["Fireborn", "Nightwatch", "Atlantian", "Dragoon", "Brawler", "Ironclad"];
    const isDark = darkTypes.includes(moveType);

    if (moveType && moveType !== "Normal") {
        wrap.style.backgroundColor = typeColors[moveType] || "#eadfc1";
        icon.src = typeToIcon[moveType] || 'assets/house_default.png';
        icon.style.display = "block";
        textSpan.style.color = isDark ? "#eadfc1" : "#342420";
    } else {
        wrap.style.backgroundColor = "var(--white)";
        textSpan.style.color = "var(--black)";
        icon.style.display = "none";
    }

    if (moveName && tag === undefined) {
        tag = groupTagFor(getSlotForm(num).moves || [], 1, 'Starting move', MOVE_LEVELS, moveName);
    }
    setGroupTag(`move-tag-${i}-${num}`, moveName ? tag : '', textSpan.style.color);
}

// --- PASSIVES: box 1 = starting + bred, box 2/3/4 = LV 12/24/36 ---
function togglePassiveDropdown(i, num) {
    const id = `pass-dropdown-list-${i}-${num}`;
    const list = document.getElementById(id);
    document.querySelectorAll('.custom-dropdown-list').forEach(d => {
        if (d.id !== id) d.style.display = "none";
    });
    list.style.display = (list.style.display === "block") ? "none" : "block";
}

// Starters come first in each form's passives (common, then rare).
function getStarterCount(form) {
    return (form && form.starterCount) || 2;
}

// Starter passives can be bred onto any mon.
const starterPassives = [...new Set(
    Object.values(monData).flatMap(mon => [mon.normal, mon.sparkly])
        .flatMap(form => ((form && form.passives) || []).slice(0, getStarterCount(form)))
)].sort();

// Every starter passive that isn't already in this mon's own list.
function getEggPassives(passives) {
    return passives.length ? starterPassives.filter(p => !passives.includes(p)) : [];
}

function selectPassive(i, num, passiveName, tag) {
    const sel = document.getElementById(`pass${i}-${num}`);
    if (sel) sel.value = passiveName;
    togglePassiveDropdown(i, num);
    updatePassiveLabel(i, num, passiveName, tag);
    updatePassiveDisplay(passiveName, `${i}-${num}`);
}

function updatePassiveLabel(i, num, passiveName, tag) {
    const span = document.querySelector(`#pass-display-${i}-${num} span`);
    if (span) span.innerText = passiveName || `Passive ${i}`;
    if (passiveName && tag === undefined) {
        const group = passiveSlotGroups(i, getSlotForm(num)).find(g => g.items.includes(passiveName));
        tag = group ? group.tag : '';
    }
    setGroupTag(`pass-tag-${i}-${num}`, passiveName ? tag : '');
}

function passiveSlotGroups(i, form) {
    const passives = (form && form.passives) || [];
    if (!passives.length) return [];
    const sc = getStarterCount(form);
    const starting = { header: 'STARTING PASSIVES', tag: 'Starting passive', items: passives.slice(0, sc) };
    const bred = { header: 'BRED PASSIVES', tag: 'Bred passive', items: getEggPassives(passives) };
    const levels = PASSIVE_LEVELS.map((lv, k) => ({ header: `LV ${lv}`, tag: `Lv ${lv}`, items: passives.slice(sc + 4 * k, sc + 4 * k + 4) }));
    if (passives.length !== sc + PASSIVE_LEVELS.length * 4) return [starting, { header: 'LEVEL-UP PASSIVES', tag: '', items: passives.slice(sc) }, bred];
    return i === 1 ? [starting, bred] : [levels[i - 2]];
}

function passiveSlotItems(i, form) {
    return passiveSlotGroups(i, form).flatMap(g => g.items);
}

function buildPassiveListHtml(i, num, form) {
    const row = (p, tag) => `<div onclick="selectPassive(${i}, ${num}, '${p}', '${tag}')" style="padding: 5px; cursor: pointer; background: var(--white); color: var(--black); border-bottom: 1px solid #342420;">${p}</div>`;
    let html = `<div onclick="selectPassive(${i}, ${num}, '')" style="padding: 5px; cursor: pointer; background: var(--white); color: var(--black); border-bottom: 1px solid #342420;">Clear</div>`;
    passiveSlotGroups(i, form).forEach(g => {
        if (!g.items.length) return;
        html += groupHeaderHtml(g.header);
        html += g.items.map(p => row(p, g.tag)).join('');
    });
    return html;
}

// Options for the hidden passive <select>.
function buildPassiveOptions(i, form) {
    return `<option value="">Passive ${i}</option>` +
        [...new Set(passiveSlotItems(i, form))].map(p => `<option value="${p}">${p}</option>`).join('');
}

function populateSlotDropdowns(num) {
    const monSelect = document.getElementById(`monSelect-${num}`);
    const sparkleCheck = document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`);

    if (!monSelect || !sparkleCheck) return;

    const mon = monData[monSelect.value];
    const data = mon ? (sparkleCheck.checked ? mon.sparkly : mon.normal) : { moves: [], passives: [] };

    // Update the hidden <select> elements. A mon change always resets
    // moves/passives to blank rather than preserving the prior selection.
    for (let i = 1; i <= 4; i++) {
        const sel = document.getElementById(`move${i}-${num}`);
        if (!sel) continue;
        sel.innerHTML = `<option value="">Move ${i}</option>` +
            [...new Set(data.moves || [])].map(m => `<option value="${m}">${m}</option>`).join('');
        sel.value = "";
        updateMoveStyle(i, num, "");
        updateMoveDisplay("", `${i}-${num}`);
    }

    for (let i = 1; i <= 4; i++) {
        const sel = document.getElementById(`pass${i}-${num}`);
        if (!sel) continue;
        sel.innerHTML = buildPassiveOptions(i, data);
        sel.value = "";
        updatePassiveLabel(i, num, "");
        updatePassiveDisplay("", `${i}-${num}`);

        // Build the custom scrolling passive list (same look as the move list)
        const list = document.getElementById(`pass-dropdown-list-${i}-${num}`);
        if (list) list.innerHTML = buildPassiveListHtml(i, num, data);
    }

    // Build the custom div-based move lists
    refreshMoveLists(num, data);

    // Damage calc zone's move dropdown depends on this slot's moves too.
    refreshDamageMoveListIfNeeded(num);
}

function getMultiplier(attackType, defTypes) {
    if (!defTypes || defTypes.length === 0 || defTypes[0] === "") return 1;
    let multiplier = 1;
    defTypes.forEach(defType => {
        if (!defType) return;
        let base = (effectivenessChart[attackType] && effectivenessChart[attackType][defType] !== undefined)
            ? effectivenessChart[attackType][defType] : 1;
        if (base === 2 && defTypes.includes(attackType)) base = 1;
        multiplier *= base;
    });
    // Double effective is 3x (not 4x); double resist is 0.33x (not 0.25x)
    if (multiplier === 4) multiplier = 3;
    else if (multiplier === 0.25) multiplier = 0.33;
    return multiplier;
}

function updateStats(num) {
    const level = parseInt(document.getElementById(`level-${num}`).value) || 50;
    const monName = document.getElementById(`monSelect-${num}`).value;
    const isSparkly = document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`).checked;
    const vibe = document.getElementById(`vibe-${num}`).value;

    let baseStats = { hp: 100, atk: 100, mag: 100, def: 100, res: 100, spd: 100 };
if (monName && monData[monName]) {
    baseStats = monData[monName].normal.stats;
}

    const statKeys = { 'HP':'hp', 'ATK':'atk', 'MAG':'mag', 'DEF':'def', 'RES':'res', 'SPD':'spd' };

    ['HP','ATK','MAG','DEF','RES','SPD'].forEach(s => {
        const base = baseStats[statKeys[s]] || 100;
        const grade = document.getElementById(`${s}-grade-${num}`).value;
        const growth = parseInt(document.getElementById(`${s}-growth-${num}`).value);
        
        let vibeMod = 1.0;
        if (vibe.includes(s + "+")) vibeMod = 1.1;
        else if (vibe.includes(s + "-")) vibeMod = 0.9;

        const levelM = Math.pow((level / 50.0), 0.7);
        const gradeMod = gradeMap[grade] || 1.0;
        const growthMod = 1.0 + (growth * 0.05);
        
        const final = Math.round(base * levelM * gradeMod * growthMod * vibeMod);
        document.getElementById(`${s}-result-${num}`).innerText = final;

        // Scale the stat bar fill on a 0-255 range and expose it via the
        // --fill CSS custom property (see .stat-bar-fill in the stylesheet).
        const barFill = document.getElementById(`${s}-bar-${num}`);
        if (barFill) {
            const pct = Math.max(0, Math.min(100, (final / 375) * 100));
            barFill.style.setProperty('--fill', pct + '%');
        }
    });
}

// Fit a list of wanted stats onto rows (one per row). Returns {row level: stat},
// or null if they can't all fit.
function fitRows(rows, wanted) {
    const owner = {};
    const tryItem = (i, seen) => {
        for (const r of rows) {
            if (!r.options.includes(wanted[i]) || seen.has(r.level)) continue;
            seen.add(r.level);
            if (owner[r.level] == null || tryItem(owner[r.level], seen)) { owner[r.level] = i; return true; }
        }
        return false;
    };
    for (let i = 0; i < wanted.length; i++) if (!tryItem(i, new Set())) return null;
    return Object.fromEntries(Object.entries(owner).map(([lv, i]) => [lv, wanted[i]]));
}

// Points per stat in a slot, read from its growth dropdowns.
function growthOf(num) {
    return Object.fromEntries(GROWTH_STATS.map(s =>
        [s, parseInt(document.getElementById(`${s}-growth-${num}`)?.value) || 0]));
}

// Can `stat` hold `v` points without moving any other stat's points?
function growthFits(g, stat, v) {
    const wanted = GROWTH_STATS.flatMap(s => Array(s === stat ? v : g[s]).fill(s));
    return !!fitRows(GROWTH_ROWS, wanted);
}

// Updates a slot's "X/5" readout and its growth dropdowns: values that would need
// another stat's point moved are greyed out, and each box is green when the stat
// can take another point, red when it can't.
function refreshGrowth(num) {
    const g = growthOf(num);
    GROWTH_STATS.forEach(s => {
        const sel = document.getElementById(`${s}-growth-${num}`);
        if (!sel) return;
        [...sel.options].forEach(o => { o.disabled = +o.value !== g[s] && !growthFits(g, s, +o.value); });
        const full = g[s] >= growthMax(s) || !growthFits(g, s, g[s] + 1);
        sel.classList.toggle('full', full);
        sel.classList.toggle('open', !full);
        sel.title = full ? 'No more points can go here: lower another stat on its rows first' : '';
    });
    const totalDisplay = document.getElementById(`growth-total-${num}`);
    if (totalDisplay) {
        const total = GROWTH_STATS.reduce((a, s) => a + g[s], 0);
        totalDisplay.innerText = total;
        totalDisplay.style.color = (total < GROWTH_CAP_TOTAL) ? "#3f7d4a" : "#b0413e";
    }
}

// Sets a slot's growth from saved counts. Points that can't fit the level-up
// rows (older saves allowed some) are left unspent.
function loadGrowth(num, counts) {
    const pts = [];
    GROWTH_STATS.forEach(s => {
        for (let k = 0; k < Math.min(counts[s] || 0, growthMax(s)); k++) {
            if (fitRows(GROWTH_ROWS, [...pts, s])) pts.push(s);
        }
    });
    GROWTH_STATS.forEach(s => {
        const sel = document.getElementById(`${s}-growth-${num}`);
        if (sel) sel.value = String(pts.filter(x => x === s).length);
    });
    refreshGrowth(num);
}

// Called on every growth-point dropdown change.
function handleGrowthChange(num) {
    refreshGrowth(num);
    updateStats(num);
}

function updateSprite(num) {
    const selectedName = document.getElementById(`monSelect-${num}`).value;
    updateMonDisplay(num, selectedName);
    const isSparkly = document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`).checked;
    const spriteBox = document.getElementById(`sprite-${num}`);
    
    const h1Wrap = document.getElementById(`house1-wrap-${num}`);
    const h2Wrap = document.getElementById(`house2-wrap-${num}`);
    const h1In = document.getElementById(`house1-${num}`);
    const h2In = document.getElementById(`house2-${num}`);
    const icon1 = document.getElementById(`icon1-${num}`);
    const icon2 = document.getElementById(`icon2-${num}`);
    
    const darkTypes = ["Fireborn", "Nightwatch", "Atlantian", "Dragoon", "Brawler", "Ironclad"];

    if (selectedName && monData[selectedName]) {
        const data = isSparkly ? monData[selectedName].sparkly : monData[selectedName].normal;
        spriteBox.style.backgroundImage = `url('${data.sprite}')`;
        spriteBox.style.backgroundSize = 'contain';
        spriteBox.style.backgroundRepeat = 'no-repeat';
        spriteBox.style.backgroundPosition = 'center';

        const setHouse = (val, wrap, input, icon) => {
            if (val) {
                wrap.style.display = "flex";
                input.value = val;
                input.style.backgroundColor = typeColors[val] || "#eadfc1";
                input.style.color = darkTypes.includes(val) ? "#eadfc1" : "#342420";
                icon.src = typeToIcon[val] || 'assets/house_default.png';
            } else { wrap.style.display = "none"; }
        };

        setHouse(data.houses[0], h1Wrap, h1In, icon1);
        setHouse(data.houses[1], h2Wrap, h2In, icon2);
        
        populateSlotDropdowns(num); 
        updateStats(num);
    } else {
        spriteBox.style.backgroundImage = 'none';
        h1Wrap.style.display = "none";
        h2Wrap.style.display = "none";
        populateSlotDropdowns(num);
    }

    // Attacker/defender identity in the damage calc zone may now be stale
    // (different mon => different types/stats), so refresh its labels too.
    refreshDamageParticipantsIfNeeded(num);
}

// --- MON DROPDOWN (searchable, with small sprite thumbnails) ---

function toggleMonDropdown(num) {
    const list = document.getElementById(`mon-dropdown-list-${num}`);
    if (!list) return;
    const willOpen = list.style.display !== "block";

    // Close all dropdowns (move lists + other mon lists) first
    document.querySelectorAll('.custom-dropdown-list').forEach(d => {
        d.style.display = "none";
    });

    if (willOpen) {
        list.style.display = "block";
        filterMonDropdown(num, ""); // reset filter to full list each time it's opened
        const search = document.getElementById(`mon-search-${num}`);
        if (search) {
            search.value = "";
            search.focus();
        }
    }
}

function selectMon(num, monName) {
    const sel = document.getElementById(`monSelect-${num}`);
    if (sel) sel.value = monName;

    const list = document.getElementById(`mon-dropdown-list-${num}`);
    if (list) list.style.display = "none";

    updateSprite(num);
}

function updateMonDisplay(num, monName) {
    const wrap = document.getElementById(`mon-display-${num}`);
    if (!wrap) return;
    const span = wrap.querySelector('span');
    const icon = document.getElementById(`mon-display-icon-${num}`);

    if (span) span.innerText = monName || "Select Mon";

    if (icon) {
        if (monName && monData[monName]) {
            icon.src = monData[monName].normal.sprite;
            icon.style.display = "inline-block";
        } else {
            icon.src = "";
            icon.style.display = "none";
        }
    }
}

function filterMonDropdown(num, query) {
    const list = document.getElementById(`mon-dropdown-list-${num}`);
    if (!list) return;
    const q = (query || "").trim().toLowerCase();
    list.querySelectorAll('.mon-option').forEach(opt => {
        const name = (opt.getAttribute('data-name') || "").toLowerCase();
        opt.style.display = (q === "" || name.includes(q)) ? "flex" : "none";
    });
}

function createSlot(num) {
    let monOptions = Object.keys(monData).map(name => `<option value="${name}">${name}</option>`).join('');

    let monDropdownOptions = `<div onclick="selectMon(${num}, '')" 
                                    style="padding:6px 8px; cursor:pointer; background: var(--white); color: var(--black); border-bottom:1px solid #342420; font-weight:bold;">
                                   Clear
                               </div>` +
        Object.keys(monData).map(name => {
        const sprite = monData[name].normal.sprite;
        return `<div class="mon-option" data-name="${name}" onclick="selectMon(${num}, '${name}')"
                     style="display:flex; align-items:center; gap:8px; padding:5px 8px; cursor:pointer; border-bottom:1px solid #342420; background: var(--white); color: var(--black);">
                    <img src="${sprite}" style="width:24px; height:24px; min-width:24px; object-fit:contain; pointer-events:none;">
                    <span>${name}</span>
                </div>`;
    }).join('');

    let vibeOptions = vibes.map(v => `<option>${v}</option>`).join('');
    const itemOpt = i => `<option value="${i}">${i}</option>`;
    let itemOptions =
        `<optgroup label="Battle Items">${heldItemList.filter(i => heldItemData[i].category === 'combat').map(itemOpt).join('')}</optgroup>` +
        `<optgroup label="Other Items (no battle effect)">${heldItemList.filter(i => heldItemData[i].category !== 'combat').map(itemOpt).join('')}</optgroup>`;
    let tierOpts = ['S','A','B','C','D'].map(t => `<option value="${t}">${t}</option>`).join('');
    return `<div class="slot"><div class="segment-title tab-slot">SLOT ${num}</div>
        <div style="display: flex; gap: 11px; margin-top: 11px; margin-bottom: 17px; align-items: center;">
            <input type="text" placeholder="NICKNAME" style="flex:1;"> Lv <input type="number" id="level-${num}" value="50" onchange="updateStats(${num})" style="width: 60px;"> 
            <label class="sparkle-label" style="display:flex; align-items:center; gap:4px; color: var(--black);">
                <input type="checkbox" class="sparkle-checkbox" onchange="updateSprite(${num})"> SPARKLE
            </label>
        </div>

        <div class="sprite-section">
            <div class="sprite-box" id="sprite-${num}" style="flex:1;"></div>
            <div class="info-col" style="flex:1;">
                <div class="mon-wrapper" id="mon-wrap-${num}" style="position: relative; margin-bottom: 5px;">
                    <div id="mon-display-${num}"
                         onclick="toggleMonDropdown(${num})"
                         style="height: 35px; display: flex; align-items: center; gap: 8px; padding: 0 8px; cursor: pointer; font-weight: bold; color: var(--black); border: 1px solid var(--black); background: var(--white);">
                        <img id="mon-display-icon-${num}" style="width:20px; height:20px; min-width:20px; object-fit:contain; display:none; pointer-events:none;">
                        <span>Select Mon</span>
                    </div>

                    <div id="mon-dropdown-list-${num}" class="custom-dropdown-list"
                         style="display: none; position: absolute; top: 35px; left: 0; width: 100%; z-index: 999; border: 1px solid var(--black); background: var(--white); max-height: 240px; overflow-y: auto;">
                        <div style="position: sticky; top: 0; background: var(--white); padding: 5px; border-bottom: 1px solid #342420;">
                            <input type="text" id="mon-search-${num}" placeholder="Search mon..."
                                   oninput="filterMonDropdown(${num}, this.value)"
                                   onclick="event.stopPropagation();"
                                   style="width: 100%; box-sizing: border-box; padding: 4px 6px; border: 1px solid var(--black);">
                        </div>
                        ${monDropdownOptions}
                    </div>

                    <select id="monSelect-${num}" onchange="updateSprite(${num})" style="display:none;">
                        <option value="">Select Mon</option>${monOptions}
                    </select>
                </div>
                <select id="itemSelect-${num}" onchange="updateItemDisplay(${num})"><option value="">Held Item</option>${itemOptions}</select>
                <div id="item-desc-${num}"></div>
            </div>
        </div>
        
   <div class="section-box moveset-box">
    <div class="segment-title tab-moveset">MOVESET</div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 11px;">
        ${[1,2,3,4].map(i => `
    <div>
        <div class="move-wrapper" id="move-wrap-${i}-${num}" style="position: relative; height: 35px; overflow: visible; border: 1px solid var(--black); background-color: var(--white); display: flex; flex-direction: column;">

            <div id="move-display-${i}-${num}" 
                 onclick="toggleDropdown(${i}, ${num})" 
                 style="height: 35px; display: flex; align-items: center; justify-content: space-between; padding: 0 8px; cursor: pointer; font-weight: bold; color: var(--black);">
                 <span>Move ${i}</span>
                 <span id="move-tag-${i}-${num}" class="slot-group-tag" style="margin-left: auto; margin-right: 6px; font-size: 0.7em; font-weight: normal; opacity: 0.75; pointer-events: none;"></span>
                 <img id="move-icon-${i}-${num}" class="move-type-icon" style="display:none; width: 20px; height: 20px; pointer-events: none;">
            </div>

            <div id="dropdown-list-${i}-${num}" class="custom-dropdown-list" style="display: none; position: absolute; top: 35px; left: 0; width: 100%; z-index: 999; border: 1px solid var(--black); background: var(--white); max-height: 200px; overflow-y: auto;">
            </div>

            <select id="move${i}-${num}" onchange="updateMoveDisplay(this.value, '${i}-${num}')" style="display: none;">
                <option value="">Move ${i}</option>
            </select>
        </div>
        <div id="move-desc-${i}-${num}"></div>
    </div>
`).join('')}
    </div>
</div>

        <div class="section-box passives-box">
            <div class="segment-title tab-passives">PASSIVES</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 11px;">
                ${[1,2,3,4].map(i => `
                    <div>
                        <div class="move-wrapper" id="pass-wrap-${i}-${num}" style="position: relative; height: 35px; overflow: visible; border: 1px solid var(--black); background-color: var(--white); display: flex; flex-direction: column;">
                            <div id="pass-display-${i}-${num}"
                                 onclick="togglePassiveDropdown(${i}, ${num})"
                                 style="height: 35px; display: flex; align-items: center; justify-content: space-between; padding: 0 8px; cursor: pointer; font-weight: bold; color: var(--black);">
                                 <span>Passive ${i}</span>
                                 <span id="pass-tag-${i}-${num}" class="slot-group-tag" style="margin-left: auto; font-size: 0.7em; font-weight: normal; opacity: 0.75; pointer-events: none;"></span>
                            </div>
                            <div id="pass-dropdown-list-${i}-${num}" class="custom-dropdown-list" style="display: none; position: absolute; top: 35px; left: 0; width: 100%; z-index: 999; border: 1px solid var(--black); background: var(--white); max-height: 200px; overflow-y: auto;">
                            </div>
                            <select id="pass${i}-${num}" onchange="updatePassiveDisplay(this.value, '${i}-${num}')" style="display: none;">
                                <option value="">Passive ${i}</option>
                            </select>
                        </div>
                        <div id="passive-desc-${i}-${num}"></div> 
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="display: flex; gap: 6px; margin-bottom: 10px;">
            <div id="house1-wrap-${num}" style="flex:1; display:none; align-items:center; gap:5px;"><img id="icon1-${num}" style="width:20px; height:20px;"><input type="text" id="house1-${num}" style="flex:1;" readonly></div>
            <div id="house2-wrap-${num}" style="flex:1; display:none; align-items:center; gap:5px;"><img id="icon2-${num}" style="width:20px; height:20px;"><input type="text" id="house2-${num}" style="flex:1;" readonly></div>
        </div>

        <div class="stats-panel"><div class="segment-title tab-stats">STATS</div>
            <div style="display:flex; justify-content:flex-end; align-items:baseline; margin-bottom:6px; font-size:16px; font-weight:bold; color: var(--black);">
                Growth Points:&nbsp;<span id="growth-total-${num}" style="font-size:20px;">0</span>/${GROWTH_CAP_TOTAL}
            </div>
            <div style="display: flex; flex-direction: column; gap: 6px;">
                ${['HP','ATK','MAG','DEF','RES','SPD'].map(s => {
                    const opts = Array.from({ length: growthMax(s) + 1 }, (_, v) => `<option value="${v}">${v}</option>`).join('');
                    return `
                    <div class="stat-row">
                        <span style="width:30px; font-weight:bold; font-size:11px; color: var(--black);">${s}</span> 
                        <select id="${s}-grade-${num}" onchange="updateStats(${num})" style="width:45px; padding:2px;">${tierOpts}</select>
                        <select id="${s}-growth-${num}" class="growth open" onchange="handleGrowthChange(${num})" style="width:40px; padding:2px;">${opts}</select>
                        <div class="stat-bar"><div class="stat-bar-fill" id="${s}-bar-${num}"></div></div>
                        <span id="${s}-result-${num}" style="font-size:11px; width:30px; text-align:right; color: var(--black);">40</span>
                    </div>`;
                }).join('')}
            </div>
            <div style="margin-top:15px; border-top:1px solid var(--black); padding-top:10px;">
                <label style="font-weight:bold; color: var(--black);">VIBE:</label> <select id="vibe-${num}" onchange="updateStats(${num})" style="margin-top:5px;">${vibeOptions}</select>
            </div>
        </div></div>`;
}

function updateItemDisplay(num) {
    const sel = document.getElementById(`itemSelect-${num}`);
    const descDiv = document.getElementById(`item-desc-${num}`);
    if (!sel || !descDiv) return;
    const item = heldItemData[sel.value];
    descDiv.innerHTML = item
        ? `<div style="font-size: 0.8em; padding: 6px; background: rgba(0,0,0,0.05); margin-top: 5px; border-left: 3px solid var(--black);">${item.description}</div>`
        : "";
}

function updatePassiveDisplay(passiveName, slotId) {
    const descDiv = document.getElementById(`passive-desc-${slotId}`);
    if (!descDiv) return;

    const description = passiveData[passiveName]; // Ensure passiveData is globally accessible
    if (description) {
        descDiv.innerHTML = `<div style="font-size: 0.8em; padding: 6px; background: rgba(0,0,0,0.05); margin-top: 5px; border-left: 3px solid #874185;">${description}</div>`;
    } else {
        descDiv.innerHTML = "";
    }
}

function updateMoveDisplay(moveName, slotId) {
    const descDiv = document.getElementById(`move-desc-${slotId}`);
    if (!descDiv) return;

    const moveObj = findMoveObject(moveName); // Your existing function
    const moveTypeFromData = findMoveType(moveName); // Using your new function

    if (moveObj) {
        // 1. Determine the house type (Use your helper, default to "Dragoon" if null or "Normal")
        let moveType = (moveTypeFromData === "Normal" || !moveTypeFromData) ? "Dragoon" : moveTypeFromData;
        
        // 2. Fetch the color from your typeColors dictionary
        const borderColor = typeColors[moveType] || "#342420";

        descDiv.innerHTML = `
            <div style="font-size: 0.8em; padding: 6px; background: rgba(0,0,0,0.05); margin-top: 5px; border-left: 3px solid ${borderColor};">
                ${moveObj.power} power | 
                ${moveObj.trigger} trigger(s) | 
                ${moveObj.target} |
                ${moveObj.scale} scaling | 
                ${moveTypeFromData || 'Unknown'} ${moveObj.pm} 
                ${moveObj.tag ? `| ${moveObj.tag.replace(/[\[\]]/g, '')}` : ''}
                <br>
                ${moveObj.cd} CD | ${moveObj.effect || 'none'}
            </div>`;
    } else {
        descDiv.innerHTML = "";
    }
}

// --- IMPORT / EXPORT SQUAD ---

function exportSquad() {
    const squad = [];
    for (let num = 1; num <= 2; num++) {
        const monSelect = document.getElementById(`monSelect-${num}`);
        if (!monSelect) continue;

        const slot = {
            nickname: document.querySelector(`.slot:nth-child(${num}) input[placeholder="NICKNAME"]`).value,
            level: document.getElementById(`level-${num}`).value,
            sparkle: document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`).checked,
            mon: monSelect.value,
            item: document.getElementById(`itemSelect-${num}`).value,
            vibe: document.getElementById(`vibe-${num}`).value,
            moves: [1,2,3,4].map(i => document.getElementById(`move${i}-${num}`).value),
            passives: [1,2,3,4].map(i => document.getElementById(`pass${i}-${num}`).value),
            stats: {}
        };

        ['HP','ATK','MAG','DEF','RES','SPD'].forEach(s => {
            slot.stats[s] = {
                grade: document.getElementById(`${s}-grade-${num}`).value,
                growth: document.getElementById(`${s}-growth-${num}`).value
            };
        });

        squad.push(slot);
    }

    const blob = new Blob([JSON.stringify(squad, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "monsterpatch-squad.json";
    a.click();
    URL.revokeObjectURL(url);
}

function importSquad() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = () => {
        const file = input.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            let squad;
            try {
                squad = JSON.parse(reader.result);
            } catch (e) {
                alert("Invalid squad file.");
                return;
            }

            squad.slice(0, 2).forEach((slot, idx) => {
                const num = idx + 1;
                const monSelect = document.getElementById(`monSelect-${num}`);
                if (!monSelect) return;

                document.querySelector(`.slot:nth-child(${num}) input[placeholder="NICKNAME"]`).value = slot.nickname || "";
                document.getElementById(`level-${num}`).value = slot.level || 50;
                document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`).checked = !!slot.sparkle;
                monSelect.value = slot.mon || "";
                document.getElementById(`itemSelect-${num}`).value = slot.item || "";
                updateItemDisplay(num);

                // Repopulate move/passive dropdowns for this mon before setting values
                updateSprite(num);

                (slot.moves || []).forEach((m, i) => {
                    const sel = document.getElementById(`move${i+1}-${num}`);
                    if (sel) { sel.value = m; updateMoveStyle(i+1, num, sel.value); updateMoveDisplay(sel.value, `${i+1}-${num}`); }
                });
                refreshMoveLists(num);
                // Each passive box only takes its own group, so put saved passives in
                // the box they belong to (older saves could have them in any order).
                const form = getSlotForm(num);
                const placed = {};
                const saved = (slot.passives || []).filter(Boolean);
                saved.forEach(p => {
                    const box = [1, 2, 3, 4].find(b => !placed[b] && passiveSlotItems(b, form).includes(p));
                    if (box) placed[box] = p;
                });
                Object.entries(placed).forEach(([b, p]) => {
                    const sel = document.getElementById(`pass${b}-${num}`);
                    if (sel) { sel.value = p; updatePassiveLabel(+b, num, p); updatePassiveDisplay(p, `${b}-${num}`); }
                });

                if (slot.stats) {
                    Object.entries(slot.stats).forEach(([s, v]) => {
                        document.getElementById(`${s}-grade-${num}`).value = v.grade || 'S';
                    });
                    loadGrowth(num, Object.fromEntries(GROWTH_STATS.map(s => [s, +(slot.stats[s] || {}).growth || 0])));
                }
                document.getElementById(`vibe-${num}`).value = slot.vibe || vibes[0];

                updateStats(num);
            });

            // Both slots may have changed mons/moves — refresh the damage
            // calc zone's dropdowns to match.
            populateDamageMoveList();
        };
        reader.readAsText(file);
    };
    input.click();
}

// --- 4. DAMAGE CALCULATION ZONE ---

// Structured, damage-relevant effects for a subset of passiveData entries.
// passiveData itself is just display text, so this is a parallel lookup
// used only by the damage calculator. Passives not listed here either have
// no effect on raw damage (buffs/shields/heals/utility) or depend on
// runtime battle state (active buffs, missing-HP%, RNG procs, "once per
// battle" flags) that this builder doesn't track, so they're intentionally
// left out rather than guessed at.
const passiveEffects= {
    "BASIC STRIKER":  { powerBonusByType: { "Normal": 20 } },
    "LIMIT BREAK":    { powerBonusAllDamage: 10 },
    "ELECTRIFY":      { powerBonusByTag: { "[Bolt]": 20 } },
    "AUTO BOLT":      { extraTriggersByMove: { "BOLT": 1 } },
    "LANCER":         { extraTriggersByTag: { "[Lance]": 1 } },
    "CANNONEER":      { extraTriggersByTag: { "[Cannon]": 1 } },
    "GHOSTLY":        { extraTriggersByTag: { "[Ghost]": 2 } },
    "AUTO FLARE":     { extraTriggersByTag: { "[Flare]": 2 } },
    "METALSMITH":     { extraTriggersByTag: { "[Hammer]": 2 } },
    "MORE SPORE":     { extraTriggersByTag: { "[Spores]": 1 } },
    "WILD HEART":     { extraTriggersByTarget: { "RANDOM ENEMY": 1 } },
    "SHARP TEETH":    { damagePercentByTag: { "[Bite]": 30 } },
    "HEAVY PUNCHER":  { damagePercentByTag: { "[Punch]": 20 } },
    "DRENCH":         { damagePercentByTypeAndTarget: { type: "Atlantian", target: "ALL ENEMIES", percent: 15 } },
    "DRAGON EYE":     { critChanceBonusByType: { "Dragoon": 25 } },
    "CRITICAL EYE":   { critChanceBonusByTarget: { "RANDOM ENEMY": 25 } },
    "SOUL BLASTER":   { forceScaleStat: "RES" },
    "BLUBBER":        { damageTakenPercent: 10 },
    "CHUBBY":         { damageTakenPercentConditional: { percent: 15, requiresHpAtLeast: 50 } },
    "MIGHTY FLUFF":   { hpMultiplier: 2 },
    "BIG HEART":      { hpMultiplierAdd: 0.2 },
    "FERAL":          { extraTriggersLowHp: { target: "SINGLE ENEMY", maxHpPercent: 60, triggers: 1 } },
    "TAIL THRASHER":  { targetByMove: { "TAIL SLAM": "All Enemies" } },
    "KAIJU STANCE":   { targetByTag: { "[Beam]": "All Enemies" }, spreadMultiplierByTag: { "[Beam]": 0.75 } },
    "BOMB SCALING":   { damageMultiplierByMove: { "EXPLODE": 1.2 } },
    "SLIMEY STUFF":   { ignoreCritsWhileBuffed: true },
    "MAX POLLEN":     { extraTriggersByBurn: 1, extraTriggersByPoison: 1 },
    "MAX BURN":       { extraTriggersByBurn: 1 },
    "MAX POISON":     { extraTriggersByPoison: 1 },
    "BERSERKER":      { damageByMissingHp: true },
    "PHANTOM":        { evasionWhileBuffed: 15 },
    "SLIMY SCALES":   { evasionWithRegen: 15 }
};
// Moves with a CONSUME effect, keyed by move name (uppercase).
// powerAdd / extraTriggers apply directly to the damage formula.
// targetNote is purely informational (can't be modeled by a single-hit calc).
const CONSUME_TOKEN_MOVES = {
    "DELUGE":         { token: "SHELL",     newTarget: "All Enemies", targetNote: "Targets ALL ENEMIES instead of single." },
    "STEAM SHOOT":    { token: "SUNLIGHT",  powerAdd: 50 },
    "FIRE BEAM":      { token: "SUNLIGHT",  powerAdd: 50 },
    "LEAF BEAM":      { token: "LEAF",      powerAdd: 50 },
    "ENDLESS VINES":  { token: "LEAF",      extraTriggers: 2 },
    "OBLIVION":       { token: "DARKNESS",  powerAdd: 35 },
    "SNEAKY STRIKES": { token: "DARKNESS",  extraTriggers: 3 },
    "TYPHOON":        { token: "LEAF + SHELL", doublePower: true }
};

// Moves that give the user HP or SHIELD based on the damage dealt.
const DAMAGE_RETURN_MOVES = {
    "NECTAR DRAIN": { kind: "Heals", percent: 50 },
    "SHIELD BASH":  { kind: "Gains SHIELD", percent: 50 }
};
const MAX_HIT_DAMAGE = 999;     // game cap on every hit and every poison/burn tick
const EXPUNGE_MAX_STACKS = 3;   // EXPUNGE triggers at most this many poison stacks

// --- Battle status modifiers (per-slot toggle buttons) ---
// Each slot (1 and 2) carries its own independent status state, since
// either slot can be attacker or defender depending on the dropdown
// selections above. STAT_BUFFS/STAT_BREAKS drive both the button list and
// the multiplier math; SHELL is handled separately as a stacking dropdown.
const STAT_BUFFS = [
    { key: 'atkUp',  stat: 'ATK', label: 'ATK UP',  desc: 'Increase ATK by 50%.' },
    { key: 'magUp',  stat: 'MAG', label: 'MAG UP',  desc: 'Increase MAG by 50%.' },
    { key: 'defUp',  stat: 'DEF', label: 'DEF UP',  desc: 'Increase DEF by 50%.' },
    { key: 'resUp',  stat: 'RES', label: 'RES UP',  desc: 'Increase RES by 50%.' },
    { key: 'haste',  stat: 'SPD', label: 'HASTE',   desc: 'Increase SPD by 50%.' },
    { key: 'regen',  label: 'REGEN',   desc: 'Heal each turn. Turns on SLIMY SCALES (+15% evasion).' },
    { key: 'evade',  label: 'EVADE',   desc: 'The next attack against this mon misses.' },
    { key: 'burrow', label: 'BURROW',  desc: 'All enemy attacks against this mon miss.' },
    { key: 'otherBuff', label: 'OTHER BUFF', desc: 'Any other buff (HEXPROOF, INVINCIBLE...). Counts for PHANTOM (+15% evasion while buffed) and SLIMEY STUFF (ignores crits while buffed).' }
];
const STAT_BREAKS = [
    { key: 'atkBreak', stat: 'ATK', label: 'ATK BREAK', desc: 'Decrease ATK by 50%.' },
    { key: 'magBreak', stat: 'MAG', label: 'MAG BREAK', desc: 'Decrease MAG by 50%.' },
    { key: 'defBreak', stat: 'DEF', label: 'DEF BREAK', desc: 'Decrease DEF by 50%.' },
    { key: 'resBreak', stat: 'RES', label: 'RES BREAK', desc: 'Decrease RES by 50%.' },
    { key: 'slow',     stat: 'SPD', label: 'SLOW',      desc: 'Decrease SPD by 50%.' },
    { key: 'blind',    label: 'BLIND',     desc: "This mon's attacks have a 25% chance to miss." }
];
const BASE_CRIT_CHANCE = 10; // every mon's crit chance before passives and items
const DARKNESS_MAX_TOKENS = 50; // tokens are capped at 50 per side
const BASE_MISS_CHANCE = 2;     // every attack's miss chance before evasion
const BLIND_MISS_CHANCE = 25;
const SHELL_MAX_STACKS = 45; // 45 x 2% = 90% cap (game clamps damage at x0.1)

function freshStatusState() {
    const s = { shell: 0, darkness: 0 };
    STAT_BUFFS.forEach(b => s[b.key] = false);
    STAT_BREAKS.forEach(b => s[b.key] = false);
    return s;
}

const slotStatusState = {
    1: freshStatusState(),
    2: freshStatusState()
};


// One-time CSS injection for the status buttons / toggle buttons / shell
// dropdown. Safe to call repeatedly; only injects once.
function injectDamageCalcStyles() {
    if (document.getElementById('dmg-calc-styles')) return;
    const style = document.createElement('style');
    style.id = 'dmg-calc-styles';
    const dragoonColor = typeColors["Dragoon"];
    const normalColor = typeColors["Normal"];
    style.textContent = `
        @font-face {
            font-family: 'MyConsolas';
            src: url('https://cdn.jsdelivr.net/gh/monsterpatchwiki-spec/font@main/consolas.ttf') format('truetype');
        }

        .damage-calc-zone,
        .damage-calc-zone * {
            font-family: 'MyConsolas', 'Consolas', monospace;
        }

        .damage-calc-zone {
            background-color: ${normalColor} !important;
            border-color: ${dragoonColor} !important;
            color: ${dragoonColor} !important;
            box-shadow: 0 0 8px ${dragoonColor};
        }

        .damage-calc-zone .btn {
            background-color: var(--black) !important;
            border-color: var(--black) !important;
            color: var(--white) !important;
        }

        .damage-calc-zone .dmg-result-box,
        .damage-calc-zone .dmg-result-box * {
            color: ${dragoonColor} !important;
        }

        .damage-calc-zone .dmg-status-shell-label,
        .damage-calc-zone .dmg-status-title {
            color: ${dragoonColor} !important;
        }

        .dmg-status-columns { display:flex; gap:16px; margin-top:14px; flex-wrap:wrap; }
        .dmg-status-col { flex:1; min-width:160px; display:flex; flex-direction:column; gap:6px; }
        .dmg-status-title { font-weight:bold; margin-bottom:4px; font-size:12px; opacity:0.8; }

        .status-btn, .toggle-btn {
            background: ${normalColor};
            color: ${dragoonColor};
            border: 1px solid ${dragoonColor};
            border-radius: 6px;
            padding: 6px 10px;
            cursor: pointer;
            text-align: left;
            font-size: 13px;
            width: 100%;
        }
        .status-btn:hover, .toggle-btn:hover { opacity: 0.8; }
        .status-btn.active { background: ${dragoonColor}; border-color: ${dragoonColor}; color: ${normalColor}; }
        .toggle-btn.active { background: ${dragoonColor}; border-color: ${dragoonColor}; color: ${normalColor}; }

        .dmg-status-shell-label { font-size:12px; margin-top:4px; opacity:0.8; }
        .shell-select {
            width:100%; padding:5px; border-radius:6px;
            background: ${normalColor};
            color: ${dragoonColor};
            border: 1px solid ${dragoonColor};
        }

        .btn-mini {
            font-size:11px; padding:2px 6px; margin-left:6px; cursor:pointer;
            background: ${normalColor};
            color: ${dragoonColor};
            border: 1px solid ${dragoonColor};
            border-radius:4px;
        }
        .btn-mini:hover { opacity: 0.8; }
        .btn-poison, .btn-burn {
        border-radius: 6px;
        padding: 6px 10px;
        cursor: pointer;
        text-align: left;
        font-size: 13px;
        width: 100%;
        border: 1px solid;
    }
    .btn-poison:hover, .btn-burn:hover { opacity: 0.8; }
    .status-row { display: flex; gap: 6px; align-items: stretch; }
    .status-row .status-ticks { width: 52px; flex: 0 0 52px; padding: 4px; text-align: center; }

    .btn-poison {
        background: #874185;
        border-color: #342420;
        color: #342420;
    }

    .btn-burn {
        background: #d15c62;
        border-color: #342420;
        color: #342420;
    }
    `;
    document.head.appendChild(style);
}

function statusButtonHTML(num, def) {
    const active = slotStatusState[num][def.key];
    return `<button type="button" class="status-btn${active ? ' active' : ''}" id="status-${def.key}-${num}" title="${def.desc}" onclick="toggleStatus(${num}, '${def.key}')">${def.label}</button>`;
}

function buildShellOptions(num) {
    const current = slotStatusState[num].shell;
    let opts = '';
    for (let i = 0; i <= SHELL_MAX_STACKS; i++) {
        const percent = i * 2;
        opts += `<option value="${i}"${i === current ? ' selected' : ''}>${i === 0 ? 'None' : `x${i} (${percent}% dmg reduction)`}</option>`;
    }
    return opts;
}

function buildStatusButtonsHTML(num) {
    const buffButtons = STAT_BUFFS.map(s => statusButtonHTML(num, s)).join('');
    const breakButtons = STAT_BREAKS.map(s => statusButtonHTML(num, s)).join('');
    return `
        <label class="dmg-status-shell-label">POSITION</label>
        <select id="position-${num}" class="shell-select" onchange="calculateDamage()">
            <option value="Front">Front</option>
            <option value="Back">Back</option>
        </select>
        ${buffButtons}
        ${breakButtons}
        <label class="dmg-status-shell-label">SHELL tokens (-2% dmg each, max 90%)</label>
        <select id="shell-${num}" class="shell-select" onchange="onShellChange(${num})">
            ${buildShellOptions(num)}
        </select>
        <label class="dmg-status-shell-label">DARKNESS tokens on this side (+2% evasion each)</label>
        <select id="darkness-${num}" class="shell-select" onchange="onDarknessChange(${num})">
            ${Array.from({ length: DARKNESS_MAX_TOKENS + 1 }, (_, i) => `<option value="${i}">${i === 0 ? 'None' : `x${i} (+${i * 2}% evasion)`}</option>`).join('')}
        </select>
    `;
}

// Called by a status button. Flips that status on/off for the given slot
// and recalculates.
function toggleStatus(num, key) {
    slotStatusState[num][key] = !slotStatusState[num][key];
    const btn = document.getElementById(`status-${key}-${num}`);
    if (btn) btn.classList.toggle('active', slotStatusState[num][key]);
    calculateDamage();
}

// Called by the SHELL dropdown for a given slot.
function onDarknessChange(num) {
    slotStatusState[num].darkness = parseInt(document.getElementById(`darkness-${num}`)?.value) || 0;
    calculateDamage();
}

function onShellChange(num) {
    const sel = document.getElementById(`shell-${num}`);
    slotStatusState[num].shell = sel ? (parseInt(sel.value) || 0) : 0;
    calculateDamage();
}

// Generic toggle for the Force Crit / Shield Ripper buttons (replaces the
// old checkboxes). Adds/removes the .active class and recalculates.
function toggleModBtn(id) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('active');
    calculateDamage();
}

function isModBtnActive(id) {
    const btn = document.getElementById(id);
    return !!btn && btn.classList.contains('active');
}

// Returns the ATK/MAG/DEF/RES/SPD multipliers (from UP + BREAK toggles)
// and the SHELL token count for a given slot.
function getStatusModifiersForSlot(num) {
    const s = slotStatusState[num] || freshStatusState();
    return {
        ATK: (s.atkUp ? 1.5 : 1) * (s.atkBreak ? 0.5 : 1),
        MAG: (s.magUp ? 1.5 : 1) * (s.magBreak ? 0.5 : 1),
        DEF: (s.defUp ? 1.5 : 1) * (s.defBreak ? 0.5 : 1),
        RES: (s.resUp ? 1.5 : 1) * (s.resBreak ? 0.5 : 1),
        SPD: (s.haste ? 1.5 : 1) * (s.slow ? 0.5 : 1),
        shellTokens: s.shell || 0,
        hasBuff: STAT_BUFFS.some(b => s[b.key]),
        regen: !!s.regen, evade: !!s.evade, burrow: !!s.burrow, blind: !!s.blind,
        darkness: s.darkness || 0
    };
}

// Builds the inner markup for the damage calc zone: attacker/move picker,
// defender picker, battle modifiers, status buttons, and a result readout.
function createDamageCalcZone() {
    injectDamageCalcStyles();
    return `
        <div class="dmg-columns">
    <div class="dmg-col">
        <label>ATTACKER</label>
        <select id="dmg-attacker" onchange="onDamageAttackerChange()">
            <option value="1">Slot 1</option>
            <option value="2">Slot 2</option>
        </select>
        <label>MOVE</label>
        <select id="dmg-move" onchange="calculateDamage()">
            <option value="">No moves set</option>
        </select>
        <label>Attacker HP <button type="button" class="btn-mini" onclick="syncAttackerHP(); calculateDamage()">Sync Max HP</button></label>
        <input type="number" id="dmg-atkhp" value="0" min="0" title="Used by BERSERKER, FERAL and WAR PAINT" onchange="calculateDamage()">
        <button type="button" class="toggle-btn" id="dmg-consume" onclick="toggleModBtn('dmg-consume')">Consume Token</button>
        <button type="button" class="toggle-btn" id="dmg-onetarget" style="display:none;" title="KAIJU STANCE beams deal 25% less damage unless only one enemy is left." onclick="toggleModBtn('dmg-onetarget')">Only 1 enemy left</button>
        <div id="dmg-sats-row" style="display:none;">
            <label>Your SATS (target must have SHIELD)</label>
            <input type="number" id="dmg-sats" value="0" min="0" title="SATS TOSS power = SATS / 100, rounded down. Leave at 0 if the target has no SHIELD." onchange="calculateDamage()">
        </div>
        <div id="dmg-expunge-row" style="display:none;">
            <label>Target's POISON stacks</label>
            <select id="dmg-expunge" title="EXPUNGE triggers up to 3 stacks" onchange="calculateDamage()"><option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3 or more</option></select>
        </div>
    </div>
    <div class="dmg-col">
        <label>DEFENDER</label>
        <select id="dmg-defender" onchange="onDamageDefenderChange()">
            <option value="2">Slot 2</option>
            <option value="1">Slot 1</option>
        </select>
        <label>Defender HP <button type="button" class="btn-mini" onclick="syncDefenderHP()">Sync Max HP</button></label>
        <input type="number" id="dmg-defhp" value="0" min="0" onchange="calculateDamage()">
    </div>
    <div class="dmg-col dmg-modifiers">
        <label>MODIFIERS</label>
        <button type="button" class="toggle-btn" id="dmg-crit" onclick="toggleModBtn('dmg-crit')">Force Crit</button>
        <button type="button" class="toggle-btn" id="dmg-shieldripper" onclick="toggleModBtn('dmg-shieldripper')">Shield Ripper</button>
        <div class="status-row">
            <button type="button" class="btn-poison" onclick="calculateStatusDamage('poison')">POISON DMG</button>
            <select id="dmg-poison-ticks" class="status-ticks" title="Poison ticks" onchange="calculateStatusDamage('poison')"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select>
            <select id="dmg-poison-allies" class="status-ticks" title="Other living mons on the attacker's side with MAX POISON or MAX POLLEN (each adds +1 hit per tick)" onchange="calculateStatusDamage('poison')"><option value="0">+0</option><option value="1">+1</option><option value="2">+2</option><option value="3">+3</option></select>
        </div>
        <div class="status-row">
            <button type="button" class="btn-burn" onclick="calculateStatusDamage('burn')">BURN DMG</button>
            <select id="dmg-burn-ticks" class="status-ticks" title="Burn ticks" onchange="calculateStatusDamage('burn')"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select>
            <select id="dmg-burn-allies" class="status-ticks" title="Other living mons on the attacker's side with MAX BURN or MAX POLLEN (each adds +1 hit per tick)" onchange="calculateStatusDamage('burn')"><option value="0">+0</option><option value="1">+1</option><option value="2">+2</option><option value="3">+3</option></select>
        </div>
    </div>
    <div class="dmg-col">
        <label>&nbsp;</label>
        <button class="btn" onclick="calculateDamage()">CALCULATE</button>
        <div class="dmg-result-box" id="dmg-result">
            <span style="font-size:12px;">Pick an attacker, move, and defender.</span>
        </div>
    </div>
</div>
        <div class="dmg-status-columns">
            <div class="dmg-status-col">
                <label class="dmg-status-title">SLOT 1 STATUS</label>
                ${buildStatusButtonsHTML(1)}
            </div>
            <div class="dmg-status-col">
                <label class="dmg-status-title">SLOT 2 STATUS</label>
                ${buildStatusButtonsHTML(2)}
            </div>
        </div>
    `;
}

// Call this once right after inserting createDamageCalcZone()'s HTML into
// the DOM, so the defender HP field starts pre-filled with the current
// defender's max HP stat instead of 0.
function initDamageCalcZone() {
    syncDefenderHP();
    syncAttackerHP();
    populateDamageMoveList();
}

// Repopulates the "MOVE" dropdown in the damage calc zone based on whichever
// slot is currently chosen as the attacker.
function populateDamageMoveList() {
    const attackerSel = document.getElementById('dmg-attacker');
    const moveSel = document.getElementById('dmg-move');
    if (!attackerSel || !moveSel) return;

    const atkNum = attackerSel.value;
    const moves = [1, 2, 3, 4]
        .map(i => document.getElementById(`move${i}-${atkNum}`)?.value)
        .filter(m => m);

    moveSel.innerHTML = moves.length
        ? moves.map(m => `<option value="${m}">${m}</option>`).join('')
        : `<option value="">No moves set</option>`;
}

// Called whenever the attacker dropdown changes.
function onDamageAttackerChange() {
    populateDamageMoveList();
    syncAttackerHP();
    calculateDamage();
}

// Called whenever the defender dropdown changes: re-syncs the raw HP field
// to the new defender's max HP stat, then recalculates.
function onDamageDefenderChange() {
    syncDefenderHP();
    calculateDamage();
}

// Max HP for a slot, including HP passives (Mighty Fluff, Big Heart).
function getSlotMaxHP(num) {
    const baseHP = getSlotStats(num).HP || 0;
    let hpMultiplier = 1;
    getSlotPassives(num).forEach(name => {
        const eff = passiveEffects[name];
        if (!eff) return;
        if (typeof eff.hpMultiplier === 'number') hpMultiplier *= eff.hpMultiplier;
        if (typeof eff.hpMultiplierAdd === 'number') hpMultiplier *= (1 + eff.hpMultiplierAdd);
    });
    return Math.round(baseHP * hpMultiplier);
}

// Pulls the currently-selected defender's max HP into the "Defender HP"
// field as a raw number (not a percentage). The user can then edit it down
// to whatever their actual remaining HP is.
function syncDefenderHP() {
    const defenderSel = document.getElementById('dmg-defender');
    const input = document.getElementById('dmg-defhp');
    if (!defenderSel || !input) return;
    input.value = input.dataset.max = getSlotMaxHP(defenderSel.value);
}

// Fills the "Attacker HP" field (used by BERSERKER, FERAL and WAR PAINT) with the attacker's max HP.
function syncAttackerHP() {
    const attackerSel = document.getElementById('dmg-attacker');
    const input = document.getElementById('dmg-atkhp');
    if (!attackerSel || !input) return;
    input.value = input.dataset.max = getSlotMaxHP(attackerSel.value);
}

// If an HP field is still at full HP but the mon's max HP has changed since
// (level, growth, passives), refill it. HP the user typed in is left alone.
function refreshFullHpFields() {
    const atk = document.getElementById('dmg-atkhp');
    const def = document.getElementById('dmg-defhp');
    if (atk && atk.value === (atk.dataset.max || '0')) syncAttackerHP();
    if (def && def.value === (def.dataset.max || '0')) syncDefenderHP();
}

// Called from populateSlotDropdowns()/selectMove() so the damage calc
// zone's move list stays in sync if the slot being edited is the current
// attacker.
function refreshDamageMoveListIfNeeded(num) {
    const attackerSel = document.getElementById('dmg-attacker');
    if (!attackerSel) return; // zone not built yet
    if (attackerSel.value == num) {
        populateDamageMoveList();
        calculateDamage();
    }
}

// Called from updateSprite() so a mon swap on either slot refreshes the
// damage calc result (types/stats may have changed), and re-syncs the raw
// HP field if the swapped slot is the current defender.
function refreshDamageParticipantsIfNeeded(num) {
    const attackerSel = document.getElementById('dmg-attacker');
    const defenderSel = document.getElementById('dmg-defender');
    if (!attackerSel || !defenderSel) return; // zone not built yet
    if (attackerSel.value == num) { populateDamageMoveList(); syncAttackerHP(); }
    if (defenderSel.value == num) syncDefenderHP();
    if (attackerSel.value == num || defenderSel.value == num) calculateDamage();
}

function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

// Reads the finished stat spans (post level/grade/growth/vibe) for a slot.
function getSlotStats(num) {
    const stats = {};
    ['HP', 'ATK', 'MAG', 'DEF', 'RES', 'SPD'].forEach(s => {
        const el = document.getElementById(`${s}-result-${num}`);
        stats[s] = el ? (parseInt(el.innerText) || 0) : 0;
    });
    return stats;
}

// Reads a slot's house types straight from monData.
function getSlotTypes(num) {
    const monName = document.getElementById(`monSelect-${num}`)?.value;
    const isSparkly = document.querySelector(`.slot:nth-child(${num}) .sparkle-checkbox`)?.checked;
    if (!monName || !monData[monName]) return [];
    const data = isSparkly ? monData[monName].sparkly : monData[monName].normal;
    return (data.houses || []).filter(h => h);
}

// Reads a slot's four equipped passive names (blanks filtered out).
function getSlotPassives(num) {
    return [1, 2, 3, 4]
        .map(i => document.getElementById(`pass${i}-${num}`)?.value)
        .filter(p => p);
}

// Returns false for moves that don't deal damage (heals, shields, buffs,
// etc.), based on the move's target field (allies/self) and tag (HEAL/
// SHIELD/BUFF/CLEANSE/REVIVE keywords), plus a zero/missing power fallback.
// If your moveData uses different field conventions than this, adjust the
// keyword lists below.
function isDamagingMove(moveObj) {
    const target = (moveObj.target || '').toUpperCase();
    const tag = (moveObj.tag || '').toUpperCase();

    const nonDamagingTargets = ['SELF', 'ALLY', 'ALLIES'];
    const nonDamagingTags = ['HEAL', 'SHIELD', 'BUFF', 'CLEANSE', 'REVIVE'];

    if (nonDamagingTargets.some(t => target.includes(t))) return false;
    if (nonDamagingTags.some(t => tag.includes(t))) return false;
    if (moveObj.name === 'SATS TOSS') return true; // listed power is 0; the real power comes from SATS
    if (!moveObj.power || parseFloat(moveObj.power) <= 0) return false;

    return true;
}

// Scans an attacker's equipped passives and returns the damage-relevant
// bonuses that apply to this specific move: extra power, extra hit
// triggers, a flat damage% bonus, a crit chance% bonus (informational
// only), and an optional forced scaling-stat override (e.g. Soul Blaster).
function computeAttackerPassiveModifiers(passiveNames, moveObj, moveName, moveType, hpPercent) {
    let powerAdd = 0;
    let extraTriggers = 0;
    let damagePercent = 0;
    let critChanceBonus = 0;
    let forceScaleStat = null;
    let berserker = false;
    let damageMultiplier = 1;
    const upperMoveName = (moveName || '').toUpperCase();
    // The game matches moves by tag (e.g. [Flare]), not by name, so
    // AUTO FLARE doesn't boost WYRMFLARE.
    const moveTags = (moveObj.tag || '').match(/\[[^\]]+\]/g) || [];
    const sumByTag = (map) => moveTags.reduce((t, tag) => t + (map[tag] || 0), 0);

    passiveNames.forEach(name => {
        const eff = passiveEffects[name];
        if (!eff) return;

        if (eff.powerBonusByType && eff.powerBonusByType[moveType]) {
            powerAdd += eff.powerBonusByType[moveType];
        }
        if (eff.powerBonusAllDamage) {
            powerAdd += eff.powerBonusAllDamage;
        }
        if (eff.powerBonusByMove && eff.powerBonusByMove[upperMoveName]) {
            powerAdd += eff.powerBonusByMove[upperMoveName];
        }
        if (eff.powerBonusByMoveNameIncludes) {
            Object.entries(eff.powerBonusByMoveNameIncludes).forEach(([key, val]) => {
                if (upperMoveName.includes(key)) powerAdd += val;
            });
        }
        if (eff.extraTriggersByMove && eff.extraTriggersByMove[upperMoveName]) {
            extraTriggers += eff.extraTriggersByMove[upperMoveName];
        }
        if (eff.extraTriggersByMoveNameIncludes) {
            Object.entries(eff.extraTriggersByMoveNameIncludes).forEach(([key, val]) => {
                if (upperMoveName.includes(key)) extraTriggers += val;
            });
        }
        if (eff.extraTriggersByTag) extraTriggers += sumByTag(eff.extraTriggersByTag);
        if (eff.powerBonusByTag) powerAdd += sumByTag(eff.powerBonusByTag);
        if (eff.damagePercentByTag) damagePercent += sumByTag(eff.damagePercentByTag);
        if (eff.extraTriggersByTarget) {
            Object.entries(eff.extraTriggersByTarget).forEach(([key, val]) => {
                if ((moveObj.target || '').toUpperCase().includes(key)) extraTriggers += val;
            });
        }
        if (eff.damagePercentByMoveNameIncludes) {
            Object.entries(eff.damagePercentByMoveNameIncludes).forEach(([key, val]) => {
                if (upperMoveName.includes(key)) damagePercent += val;
            });
        }
        if (eff.damagePercentByTypeAndTarget) {
            const d = eff.damagePercentByTypeAndTarget;
            if (moveType === d.type && (moveObj.target || '').toUpperCase().includes(d.target)) {
                damagePercent += d.percent;
            }
        }
        if (eff.critChanceBonusByType && eff.critChanceBonusByType[moveType]) {
            critChanceBonus += eff.critChanceBonusByType[moveType];
        }
        if (eff.critChanceBonusByTarget) {
            Object.entries(eff.critChanceBonusByTarget).forEach(([key, val]) => {
                if ((moveObj.target || '').toUpperCase().includes(key)) critChanceBonus += val;
            });
        }
        if (eff.forceScaleStat) {
            forceScaleStat = eff.forceScaleStat;
        }
        if (eff.damageByMissingHp) berserker = true;
        if (eff.extraTriggersLowHp) {
            const c = eff.extraTriggersLowHp;
            if (hpPercent <= c.maxHpPercent && (moveObj.target || '').toUpperCase() === c.target) extraTriggers += c.triggers;
        }
        if (eff.damageMultiplierByMove) damageMultiplier *= eff.damageMultiplierByMove[upperMoveName] || 1;
    });

    return { powerAdd, extraTriggers, damagePercent, critChanceBonus, forceScaleStat, berserker, damageMultiplier };
}

// Scans a defender's equipped passives and returns a flat damage-taken
// reduction% (conditional ones, like Chubby, are checked against the
// defender's derived HP%) and an HP multiplier for the %-of-HP readout
// (e.g. Mighty Fluff, Big Heart).
function computeDefenderPassiveModifiers(passiveNames, defenderHpPercent) {
    let damageTakenPercent = 0;
    let hpMultiplier = 1;

    passiveNames.forEach(name => {
        const eff = passiveEffects[name];
        if (!eff) return;

        if (eff.damageTakenPercent) {
            damageTakenPercent += eff.damageTakenPercent;
        }
        if (eff.damageTakenPercentConditional) {
            const c = eff.damageTakenPercentConditional;
            if (defenderHpPercent >= c.requiresHpAtLeast) damageTakenPercent += c.percent;
        }
        if (eff.hpMultiplier) {
            hpMultiplier *= eff.hpMultiplier;
        }
        if (eff.hpMultiplierAdd) {
            hpMultiplier *= (1 + eff.hpMultiplierAdd);
        }
    });

    return { damageTakenPercent, hpMultiplier };
}

// Runs the full per-hit damage formula at a fixed random-roll value
// (0.9 = min end of variance, 1.1 = max end) and returns the damage.
function calcOneHitAtRoll(offensiveStat, defensiveStat, movePower, houseMultiplier, stabMultiplier, modifiers, roll) {
    const scaledPower = movePower * 0.015;
    let dmg = (offensiveStat * scaledPower) + 2;
    dmg *= 80 / (80 + defensiveStat);
    dmg *= roll;
    dmg *= houseMultiplier;
    dmg *= stabMultiplier;
    dmg *= modifiers.berserkerMultiplier || 1;
    dmg *= modifiers.damageMultiplier || 1; // BOMB SCALING
    dmg *= 1 + (modifiers.bonusDamagePercent / 100);
    dmg *= modifiers.spreadMultiplier || 1; // KAIJU STANCE

    if (modifiers.forceCrit) {
        dmg *= 1.5; // default critDamageMultiplier
    }
    if (modifiers.shieldRipper) {
        dmg *= 2;
    }

    dmg *= (1 - clamp(modifiers.reductionPercent, 0, 100) / 100);
    dmg *= clamp(1 - modifiers.defTokens * 0.02, 0.1, 1);

    return Math.max(1, Math.round(dmg));
}

// Computes and displays estimated min-max damage for the selected
// attacker/move against the selected defender, factoring in equipped
// passives on both sides plus each slot's status toggles (UP/BREAK/HASTE/
// SLOW/SHELL), then running the full formula once per trigger (including
// passive-granted extra triggers) at both ends of the 0.9-1.1 random roll.
function calculateDamage() {
    const resultDiv = document.getElementById('dmg-result');
    if (!resultDiv) return;
    refreshFullHpFields();

    const atkNum = document.getElementById('dmg-attacker').value;
    const defNum = document.getElementById('dmg-defender').value;
    const moveName = document.getElementById('dmg-move').value;

    // Inputs only one move needs
    document.getElementById('dmg-sats-row').style.display = moveName === 'SATS TOSS' ? '' : 'none';
    document.getElementById('dmg-onetarget').style.display = 'none'; // shown again below if needed
    document.getElementById('dmg-expunge-row').style.display = moveName === 'EXPUNGE' ? '' : 'none';

    if (!moveName) {
        resultDiv.innerHTML = `<span style="font-size:15px;">Pick an attacker, move, and defender.</span>`;
        return;
    }

    const moveObj = findMoveObject(moveName);
    if (!moveObj) {
        resultDiv.innerHTML = `<span style="font-size:15px;">Move data not found.</span>`;
        return;
    }

    if (!isDamagingMove(moveObj)) {
        resultDiv.innerHTML = `<span style="font-size:15px;">${moveName} doesn't deal damage.</span>`;
        return;
    }

    const moveType = findMoveType(moveName);

    const scaleField = (moveObj.scale || 'ATK').toUpperCase();
    let offStatKey = 'ATK';
    ['HP', 'ATK', 'MAG', 'DEF', 'RES', 'SPD'].forEach(k => {
        if (scaleField.includes(k)) offStatKey = k;
    });

    const isMagical = (moveObj.pm || '').toUpperCase().startsWith('M');
    const defStatKey = isMagical ? 'RES' : 'DEF';

    const atkStats = getSlotStats(atkNum);
    const defStats = getSlotStats(defNum);

    const defTypes = getSlotTypes(defNum);
    const houseMultiplier = getMultiplier(moveType, defTypes);

    const atkTypes = getSlotTypes(atkNum);
    const stabMultiplier = (moveType && atkTypes.includes(moveType)) ? 1.25 : 1.0;

    const atkPassives = getSlotPassives(atkNum);
    const defPassives = getSlotPassives(defNum);
    const atkMaxHP = getSlotMaxHP(atkNum);
    const atkEntered = parseFloat(document.getElementById('dmg-atkhp')?.value);
    const atkCurrent = isNaN(atkEntered) ? atkMaxHP : atkEntered;
    const atkHpPercent = atkMaxHP > 0 ? (atkCurrent / atkMaxHP) * 100 : 100;

    const consumeActive = isModBtnActive('dmg-consume');
    const consumeData = CONSUME_TOKEN_MOVES[(moveName || '').toUpperCase()];
    const consumeApplies = consumeActive && !!consumeData;

    // Target changes happen before other passives are checked, so DELUGE with a
    // SHELL or TAIL SLAM with TAIL THRASHER counts as ALL ENEMIES (DRENCH yes, FERAL no).
    let spreadMultiplier = 1;
    let moveTarget = (consumeApplies && consumeData.newTarget) || moveObj.target;
    atkPassives.forEach(name => {
        const eff = passiveEffects[name] || {};
        moveTarget = eff.targetByMove?.[moveName] || eff.targetByTag?.[moveObj.tag] || moveTarget;
        spreadMultiplier *= eff.spreadMultiplierByTag?.[moveObj.tag] || 1;
    });
    // KAIJU STANCE: its damage cut only applies while more than one enemy is alive.
    document.getElementById('dmg-onetarget').style.display = spreadMultiplier !== 1 ? '' : 'none';
    if (isModBtnActive('dmg-onetarget')) spreadMultiplier = 1;
    const atkMods = computeAttackerPassiveModifiers(atkPassives, { ...moveObj, target: moveTarget }, moveName, moveType, atkHpPercent);

    let defHpMultiplier = 1;
    defPassives.forEach(name => {
        const eff = passiveEffects[name];
        if (!eff) return;
        if (typeof eff.hpMultiplier === 'number') defHpMultiplier *= eff.hpMultiplier;
        if (typeof eff.hpMultiplierAdd === 'number') defHpMultiplier *= (1 + eff.hpMultiplierAdd);
    });

    const defMaxHpStat = (defStats.HP || 1) * defHpMultiplier;
    const enteredHP = parseFloat(document.getElementById('dmg-defhp')?.value);
    const currentHP = isNaN(enteredHP) ? defMaxHpStat : enteredHP;
    const defenderHpPercent = clamp((currentHP / defMaxHpStat) * 100, 0, 999);

    const defMods = computeDefenderPassiveModifiers(defPassives, defenderHpPercent);

    const atkStatusMods = getStatusModifiersForSlot(atkNum);
    const defStatusMods = getStatusModifiersForSlot(defNum);

    const usedOffKey = atkMods.forceScaleStat || offStatKey;
    // Game: stat * 1.5 (UP) / 0.5 (BREAK), rounded, minimum 1.
    const applyStatMult = (stat, mult) => (mult === 1 ? stat : Math.max(1, Math.round(stat * mult)));
    const offensiveStat = applyStatMult((usedOffKey === 'HP' ? atkMaxHP : atkStats[usedOffKey]) || 0, atkStatusMods[usedOffKey] || 1);
    const defensiveStat = applyStatMult(defStats[defStatKey] || 0, defStatusMods[defStatKey] || 1);

    const atkItem = getSlotItem(atkNum);
    const atkItemEff = getActiveItemEffects(atkNum);
    const atkItemApplies = (!atkItemEff.moveHouses || atkItemEff.moveHouses.includes(moveType))
        && (!atkItemEff.maxHpPercent || atkHpPercent <= atkItemEff.maxHpPercent);
    const itemDamagePercent = !atkItemApplies ? 0
        : (atkItemEff.damagePercent || 0)
            + ((isMagical ? atkItemEff.magicalDamagePercent : atkItemEff.physicalDamagePercent) || 0);
    const itemCritChance = atkItemEff.critChanceBonus || 0;

    const defItem = getSlotItem(defNum);
    const defItemEff = getActiveItemEffects(defNum);
    const itemReductionPercent = defItemEff.damageTakenPercent || 0;
    // HEROIC SASH: no single hit can deal more than this.
    const hitCap = defItemEff.hitCapPercentMaxHp
        ? Math.max(1, Math.floor(defMaxHpStat * defItemEff.hitCapPercentMaxHp / 100))
        : Infinity;

    // SLIMEY STUFF: crits become normal hits while the defender has any buff.
    const critsIgnored = defStatusMods.hasBuff && defPassives.some(name => passiveEffects[name]?.ignoreCritsWhileBuffed);

    const manualModifiers = {
        forceCrit: isModBtnActive('dmg-crit') && !critsIgnored,
        damageMultiplier: atkMods.damageMultiplier,
        spreadMultiplier,
        shieldRipper: isModBtnActive('dmg-shieldripper'),
        reductionPercent: (parseFloat(document.getElementById('dmg-reduction')?.value) || 0) + defMods.damageTakenPercent + itemReductionPercent,
        bonusDamagePercent: (parseFloat(document.getElementById('dmg-bonus')?.value) || 0) + atkMods.damagePercent + itemDamagePercent,
        defTokens: defStatusMods.shellTokens,
        berserkerMultiplier: 1
    };

    // BERSERKER: damage x (1 + fraction of the attacker's HP missing).
    let berserkerMissing = 0;
    if (atkMods.berserker) {
        berserkerMissing = clamp(1 - atkHpPercent / 100, 0, 1);
        manualModifiers.berserkerMultiplier = 1 + berserkerMissing;
    }

    let basePower = parseFloat(moveObj.power) || 0;
    if (moveName === 'SATS TOSS') basePower = Math.floor(Math.max(0, parseFloat(document.getElementById('dmg-sats').value) || 0) / 100);
    if (consumeApplies && consumeData.doublePower) basePower *= 2;
    const power = basePower + atkMods.powerAdd + (consumeApplies ? (consumeData.powerAdd || 0) : 0);
    const hits = (parseInt(moveObj.trigger) || 1) + atkMods.extraTriggers + (consumeApplies ? (consumeData.extraTriggers || 0) : 0);

    let totalMin = 0;
    let totalMax = 0;

    for (let i = 0; i < hits; i++) {
        totalMin += Math.min(hitCap, MAX_HIT_DAMAGE, calcOneHitAtRoll(offensiveStat, defensiveStat, power, houseMultiplier, stabMultiplier, manualModifiers, 0.9));
        totalMax += Math.min(hitCap, MAX_HIT_DAMAGE, calcOneHitAtRoll(offensiveStat, defensiveStat, power, houseMultiplier, stabMultiplier, manualModifiers, 1.1));
    }

    // Based on the hit itself, before EXPUNGE's poison is added.
    const returnData = DAMAGE_RETURN_MOVES[moveName];
    const returned = dmg => {
        const v = Math.round(dmg * returnData.percent / 100);
        return returnData.kind === 'Gains SHIELD' ? Math.min(v, atkMaxHP) : v;
    };
    const returnNote = returnData ? `${returnData.kind} ${returned(totalMin)}-${returned(totalMax)}` : '';

    let expungeNote = '';
    if (moveName === 'EXPUNGE') {
        const stacks = Math.min(EXPUNGE_MAX_STACKS, parseInt(document.getElementById('dmg-expunge').value, 10) || 0);
        const perStack = statusTickDamage(defMaxHpStat) * statusHitsPerTick(atkPassives, 'poison');
        if (stacks) {
            totalMin += stacks * perStack;
            totalMax += stacks * perStack;
            expungeNote = `Includes ${stacks * perStack} POISON damage (${stacks} stack${stacks > 1 ? 's' : ''})`;
        }
    }

    const defHP = defMaxHpStat;
    const pctMin = ((totalMin / defHP) * 100).toFixed(1);
    const pctMax = ((totalMax / defHP) * 100).toFixed(1);

    // % chance to kill: linear interpolation of where the defender's
    // CURRENT HP falls within the min-max damage roll range.
    let killChance;
    if (totalMin >= currentHP) killChance = 100;
    else if (totalMax <= currentHP) killChance = 0;
    else killChance = ((totalMax - currentHP) / (totalMax - totalMin)) * 100;
    killChance = clamp(killChance, 0, 100);

    // Miss chance per hit (v0.830). BURROW, BLIND and EVADE are checked first,
    // then: miss % = clamp(2 + passive/item evasion + 2 x DARKNESS tokens, 0, 100).
    let evasion = getActiveItemEffects(defNum).evasionPercent || 0;
    defPassives.forEach(name => {
        const eff = passiveEffects[name] || {};
        if (eff.evasionWhileBuffed && defStatusMods.hasBuff) evasion += eff.evasionWhileBuffed;
        if (eff.evasionWithRegen && defStatusMods.regen) evasion += eff.evasionWithRegen;
    });
    const evasionMiss = clamp(BASE_MISS_CHANCE + evasion + 2 * defStatusMods.darkness, 0, 100);
    const blindMiss = atkStatusMods.blind ? BLIND_MISS_CHANCE : 0;
    let missNote;
    if (defStatusMods.burrow) missNote = '100% (BURROW)';
    else if (defStatusMods.evade) missNote = '100% for the next hit (EVADE)';
    else {
        const miss = 100 - (100 - blindMiss) * (100 - evasionMiss) / 100;
        missNote = `${+miss.toFixed(1)}% per hit${blindMiss ? ' (with BLIND)' : ''}`;
    }

    const critChance = critsIgnored ? 0 : clamp(BASE_CRIT_CHANCE + atkMods.critChanceBonus + itemCritChance, 0, 100);

    let effectivenessNote = "Neutral";
    if (houseMultiplier > 1) effectivenessNote = "Super effective";
    else if (houseMultiplier < 1 && houseMultiplier > 0) effectivenessNote = "Not very effective";
    else if (houseMultiplier === 0) effectivenessNote = "No effect";

    resultDiv.innerHTML = `
        <span class="dmg-result-value"><strong>${totalMin}-${totalMax}</strong></span> damage
        <span style="font-size:15px;"> (${pctMin}%-${pctMax}% HP)</span>
        ${hits > 1 ? `<br><span style="font-size:15px;">${hits} hits</span>` : ''}
        ${manualModifiers.forceCrit ? '<br><span style="color:#e74c3c;font-size:15px;">CRIT</span>' : ''}
        <br><span style="font-size:15px;">Kill chance: ${killChance.toFixed(0)}%</span>
        <br><span style="font-size:15px;" title="Kill chance assumes every hit lands">Miss chance: ${missNote}</span>
        <br><span style="font-size:15px;">Crit chance: ${critChance}%${itemCritChance > 0 ? ` (${atkItem} +${itemCritChance}%)` : ''}</span>
        ${critsIgnored ? '<br><span style="font-size:15px;">SLIMEY STUFF: crits ignored while buffed</span>' : ''}
        ${moveTarget !== moveObj.target ? `<br><span style="font-size:15px;">Targets ${moveTarget}</span>` : ''}
        ${spreadMultiplier !== 1 ? `<br><span style="font-size:15px;">KAIJU STANCE: x${spreadMultiplier} (multiple targets)</span>` : ''}
        ${atkMods.damageMultiplier !== 1 ? `<br><span style="font-size:15px;">BOMB SCALING: x${atkMods.damageMultiplier}</span>` : ''}
        ${returnNote ? `<br><span style="font-size:15px;">${returnNote}</span>` : ''}
        ${expungeNote ? `<br><span style="font-size:15px;">${expungeNote}</span>` : ''}
        ${itemDamagePercent > 0 ? `<br><span style="font-size:15px;">${atkItem}: +${itemDamagePercent}% damage</span>` : ''}
        ${itemReductionPercent > 0 ? `<br><span style="font-size:15px;">${defItem}: ${itemReductionPercent}% less damage taken</span>` : ''}
        ${hitCap !== Infinity ? `<br><span style="font-size:15px;">${defItem}: max ${hitCap} damage per hit</span>` : ''}
        ${atkMods.berserker ? `<br><span style="font-size:15px;">BERSERKER: x${manualModifiers.berserkerMultiplier.toFixed(2)} (${(berserkerMissing * 100).toFixed(0)}% HP missing)</span>` : ''}
        <br><span style="font-size:15px;">
            ${moveName} (${moveType || 'Unknown'}) vs ${defTypes.join('/') || 'no type'}
            &mdash; x${houseMultiplier} (${effectivenessNote})${stabMultiplier > 1 ? ' | STAB x1.25' : ''}
            ${consumeApplies ? `<br><span style="font-size:15px;color:#e67e22;">Consumed ${consumeData.token}${consumeData.targetNote ? ' — ' + consumeData.targetNote : ''}</span>` : ''}
${consumeActive && !consumeData ? `<br><span style="font-size:15px;opacity:0.7;">${moveName} has no CONSUME effect — toggle ignored.</span>` : ''}
        </span>
    `;
}

function getStatusExtraTriggers(passiveNames, kind) {
    const key = kind === 'poison' ? 'extraTriggersByPoison' : 'extraTriggersByBurn';
    let extra = 0;
    passiveNames.forEach(name => {
        const eff = passiveEffects[name];
        if (eff && eff[key]) extra += eff[key];
    });
    return extra;
}

// One poison/burn hit: 10% of max HP, minimum 1, capped at 999.
function statusTickDamage(maxHP) {
    return clamp(Math.round(maxHP * 0.1), 1, MAX_HIT_DAMAGE);
}

// Game: +1 hit per tick for EACH living mon on the poisoner's side with
// MAX POISON/MAX BURN, and for each with MAX POLLEN. The attacker counts itself;
// the dropdown adds teammates that aren't in the two calc slots.
function statusHitsPerTick(atkPassives, kind) {
    const allies = parseInt(document.getElementById(`dmg-${kind}-allies`)?.value, 10) || 0;
    return 1 + getStatusExtraTriggers(atkPassives, kind) + allies;
}

// Click handler for the POISON DMG / BURN DMG buttons.
// Damage is a flat 10% of the defender's max HP per tick (min 1),
// matching Mathf.Max(1, Mathf.RoundToInt(mon.maxhp * 0.1f)).
// Extra triggers come from MAX BURN/MAX POISON on the attacker's side:
// the attacker's own passives plus the "+N" teammates dropdown.
function calculateStatusDamage(kind) {
    const resultDiv = document.getElementById('dmg-result');
    if (!resultDiv) return;
    refreshFullHpFields();

    const atkNum = document.getElementById('dmg-attacker').value;
    const defNum = document.getElementById('dmg-defender').value;

    const defStats = getSlotStats(defNum);
    const defPassives = getSlotPassives(defNum);

    let defHpMultiplier = 1;
    defPassives.forEach(name => {
        const eff = passiveEffects[name];
        if (!eff) return;
        if (typeof eff.hpMultiplier === 'number') defHpMultiplier *= eff.hpMultiplier;
        if (typeof eff.hpMultiplierAdd === 'number') defHpMultiplier *= (1 + eff.hpMultiplierAdd);
    });

    const maxHP = (defStats.HP || 0) * defHpMultiplier;

    if (maxHP <= 0) {
        resultDiv.innerHTML = `<span style="font-size:15px;">Defender has no HP stat set.</span>`;
        return;
    }

    const enteredHP = parseFloat(document.getElementById('dmg-defhp')?.value);
    const currentHP = isNaN(enteredHP) ? maxHP : enteredHP;

    const atkPassives = getSlotPassives(atkNum);
    const triggersPerTick = statusHitsPerTick(atkPassives, kind);
    const extraTriggers = triggersPerTick - 1;

    const ticksInput = document.getElementById(`dmg-${kind}-ticks`);
    const ticks = parseInt(ticksInput?.value, 10) || 1;

    const perTick = statusTickDamage(maxHP);
    const triggers = ticks * triggersPerTick;
    const total = perTick * triggers;

    const killChance = total >= currentHP ? 100 : 0;

    const label = kind === 'poison' ? 'POISON' : 'BURN';
    const color = kind === 'poison' ? '#874185' : '#d15c62';
    const pct = ((total / maxHP) * 100).toFixed(1);

    resultDiv.innerHTML = `
        <span class="dmg-result-value" style="color:${color};"><strong>${total}</strong></span> ${label} damage
        <br><span style="font-size:15px;">${perTick}/hit &times; ${ticks} tick${ticks > 1 ? 's' : ''}${extraTriggers > 0 ? ` &times; ${triggersPerTick} (+${extraTriggers} from passives)` : ''} = ${triggers} hit${triggers > 1 ? 's' : ''}</span>
        <br><span style="font-size:15px;">${pct}% of max HP</span>
        <br><span style="font-size:15px;">Kill chance: ${killChance}%</span>
    `;
}

// --- 5. INITIALIZATION ---
const slotArea = document.getElementById('slot-area');
for(let i=1; i<=2; i++) slotArea.innerHTML += createSlot(i);
for(let i=1; i<=2; i++) refreshGrowth(i);

const damageCalcZone = document.getElementById('damage-calc-zone');
if (damageCalcZone) {
    damageCalcZone.innerHTML += createDamageCalcZone();
    populateDamageMoveList();
}

// Close the mon dropdown when clicking outside of it
document.addEventListener('click', (e) => {
    document.querySelectorAll('.mon-wrapper').forEach(wrap => {
        if (!wrap.contains(e.target)) {
            const list = wrap.querySelector('.custom-dropdown-list');
            if (list) list.style.display = "none";
        }
    });
});