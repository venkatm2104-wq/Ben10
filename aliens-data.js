/**
 * Comprehensive Ben 10 Alien Database
 * Codon Stream & Omnitrix DNA Catalog
 */
const ALIENS_DATA = [
  {
    id: "heatblast",
    name: "Heatblast",
    species: "Pyronite",
    homeworld: "Pyros (Star-like World)",
    era: "classic",
    classType: "fire",
    accentColor: "#ff4500",
    glowColor: "rgba(255, 69, 0, 0.6)",
    dnaCode: "DNA-PYR-001",
    height: "6 ft 4 in (1.93 m)",
    weight: "220 lbs (100 kg)",
    quote: "Think fast! Things are about to heat up!",
    description: "A magma-based life form whose body is composed of a bright inner magma body covered by reddish-brown volcanic rock. Capable of projecting scorching fire blasts, riding flaming geysers, and absorbing heat energy.",
    stats: {
      strength: 78,
      speed: 70,
      intelligence: 65,
      durability: 82,
      energy: 95,
      combat: 80
    },
    abilities: [
      "Pyro-Kinesis & Fire Projection",
      "Magma Surfing & Rocket Flight",
      "Thermal Absorption & Heat Immunity",
      "Explosive Volcanic Geysers",
      "Terrakinesis (Limited molten earth control)"
    ],
    weaknesses: [
      "Extinguished by massive amounts of water or fire suppressant",
      "Can catch a cold, turning flames into cryo-bursts"
    ],
    signatureMove: "Supernova Meteor Blast - Condenses stellar thermal core to unleash a vaporizing cone of fire.",
    category: "Classic Ten"
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    species: "Petrosapien",
    homeworld: "Petropia (Crystalline Crystalline Core)",
    era: "classic",
    classType: "strength",
    accentColor: "#00e5ff",
    glowColor: "rgba(0, 229, 255, 0.6)",
    dnaCode: "DNA-PET-002",
    height: "6 ft 8 in (2.03 m)",
    weight: "340 lbs (154 kg)",
    quote: "You can't break what's already harder than diamond!",
    description: "Composed of organic, ultra-dense green-cyan crystal resembling pure silicate crystal. Petrosapiens can manipulate crystal molecular matrix, morphing arms into crystalline blades, launching razor flechettes, and reflecting concentrated energy beams.",
    stats: {
      strength: 88,
      speed: 60,
      intelligence: 70,
      durability: 96,
      energy: 85,
      combat: 86
    },
    abilities: [
      "Organic Crystalline Manipulation",
      "Razor Shard Barrage & Crystal Blades",
      "Energy Beam Refraction & Deflection",
      "Rapid Crystalline Shield Regeneration",
      "Superhuman Physical Durability"
    ],
    weaknesses: [
      "High-frequency sonic vibrations can shatter crystalline integrity",
      "Heavy blunt impact from cosmic Titans can fracture limbs"
    ],
    signatureMove: "Crystal Spire Prism - Erects massive subterranean crystalline spikes and reflects enemy attacks 360 degrees.",
    category: "Classic Ten"
  },
  {
    id: "xlr8",
    name: "XLR8",
    species: "Kineceleran",
    homeworld: "Kinet (High-Velocity Storm Planet)",
    era: "classic",
    classType: "speed",
    accentColor: "#00b4d8",
    glowColor: "rgba(0, 180, 216, 0.6)",
    dnaCode: "DNA-KIN-003",
    height: "5 ft 10 in (1.78 m)",
    weight: "140 lbs (63.5 kg)",
    quote: "Blink, and you'll miss your own defeat!",
    description: "A semi-armored velociraptor-like alien with wheeled orbs on his feet. XLR8 can reach velocities surpassing 500 mph within milliseconds, running on water and straight up vertical walls while perceiving the world in frozen slow motion.",
    stats: {
      strength: 58,
      speed: 99,
      intelligence: 75,
      durability: 65,
      energy: 70,
      combat: 85
    },
    abilities: [
      "Hypersonic Velocities (Mach 4+ bursts)",
      "Friction Control & Micro-tornado Creation",
      "Scissor Blade Claws & Tail Whip",
      "Molecular Wall-Running & Water-Skimming",
      "Hyper-Accelerated Reflexive Thinking"
    ],
    weaknesses: [
      "Sticky substances or frictionless ice can disrupt wheel-feet traction",
      "Magnets and electromagnetic fields can disorient motor equilibrium"
    ],
    signatureMove: "Centrifugal Vortex - Circles enemies at sonic speed to siphon away oxygen and launch them into orbit.",
    category: "Classic Ten"
  },
  {
    id: "fourarms",
    name: "Four Arms",
    species: "Tetramand",
    homeworld: "Khoros (Harsh Desert Arena)",
    era: "classic",
    classType: "strength",
    accentColor: "#e63946",
    glowColor: "rgba(230, 57, 70, 0.6)",
    dnaCode: "DNA-TET-004",
    height: "12 ft (3.65 m)",
    weight: "800 lbs (363 kg)",
    quote: "Two arms are good. Four arms? Way better!",
    description: "A four-eyed, four-armed crimson behemoth with armored musculature and thick armored skin. Tetramands live in a warrior caste culture, making Four Arms Ben's go-to brute force alien capable of lifting entire trucks with one hand.",
    stats: {
      strength: 97,
      speed: 62,
      intelligence: 55,
      durability: 93,
      energy: 40,
      combat: 92
    },
    abilities: [
      "Colossal Physical Super-Strength",
      "Acoustic Sonic Shockwave Clap",
      "Immense Seismic Leaps",
      "Heavy Armored Skin (Fire & Laser resistant)",
      "Quad-Limb Grappling & Crushing Power"
    ],
    weaknesses: [
      "Bulky frame makes him clumsy in tight tunnels",
      "Lacks ranged projectile versatility against flying targets"
    ],
    signatureMove: "Tetramand Sonic Quake - Claps all four massive palms together to generate an atmospheric concussion wave.",
    category: "Classic Ten"
  },
  {
    id: "upgrade",
    name: "Upgrade",
    species: "Galvanic Mechamorph",
    homeworld: "Galvan B (Moon of Galvan Prime)",
    era: "classic",
    classType: "tech",
    accentColor: "#39ff14",
    glowColor: "rgba(57, 255, 20, 0.6)",
    dnaCode: "DNA-MEC-005",
    height: "Variable (Default 6 ft 2 in)",
    weight: "Variable (Liquid Nanites)",
    quote: "Technological upgrade initiated. Maximum overdrive!",
    description: "A sentient biomechanical being made of billions of microscopic nanites created accidentally by Azmuth's Galvanic Helix experiment. Upgrade can liquefy into any machine, possessing it, rebuilding it far beyond original specs, and firing optic plasma lasers.",
    stats: {
      strength: 72,
      speed: 70,
      intelligence: 92,
      durability: 84,
      energy: 90,
      combat: 78
    },
    abilities: [
      "Techno-Symbiotic Possession & Overclocking",
      "Nanite Liquefaction & Malleability",
      "Optic High-Intensity Plasma Beam",
      "Instant Mechanical Repair & Cyber Hacking",
      "Morphing Limbs into Weapons & Shields"
    ],
    weaknesses: [
      "Electromagnetic pulses (EMP) and electrical overload can disrupt nanite bonds",
      "Acid and corrosive chemicals can dissolve metallic polymers"
    ],
    signatureMove: "Hyper-Galvan Overhaul - Infiltrates opposing machinery and weaponizes all systems against the creator.",
    category: "Classic Ten"
  },
  {
    id: "ghostfreak",
    name: "Ghostfreak",
    species: "Ectonurite",
    homeworld: "Anur Phaetos (Shadow Cosmos)",
    era: "classic",
    classType: "stealth",
    accentColor: "#a370f7",
    glowColor: "rgba(163, 112, 247, 0.6)",
    dnaCode: "DNA-ECT-006",
    height: "6 ft 0 in (1.83 m)",
    weight: "0 lbs (Intangible Phantasm)",
    quote: "You can't strike what has no flesh... but I can chill your soul.",
    description: "A phantom-like alien wrapped in a protective gray dermal cloth that shields his true grotesque form from lethal sunlight. Possesses phase intangibility, invisibility, body possession, and nightmare telekinesis.",
    stats: {
      strength: 65,
      speed: 80,
      intelligence: 82,
      durability: 75,
      energy: 88,
      combat: 84
    },
    abilities: [
      "Absolute Intangibility & Phasing",
      "True Invisibility & Camouflage",
      "Host Biological Possession",
      "Chestral Tentacle Manifestation",
      "Telekinesis & Fear Induction"
    ],
    weaknesses: [
      "True form is scorched and burned by unfiltered solar ultraviolet rays",
      "Energy fields specifically tuned to ectoplasm can trap him"
    ],
    signatureMove: "Spectral Incursion - Phases directly into the adversary to seize motor control of their body.",
    category: "Classic Ten"
  },
  {
    id: "cannonbolt",
    name: "Cannonbolt",
    species: "Arburian Pelarota",
    homeworld: "Arburia (Tragic Lost Planet)",
    era: "classic",
    classType: "strength",
    accentColor: "#ffb703",
    glowColor: "rgba(255, 183, 3, 0.6)",
    dnaCode: "DNA-ARB-007",
    height: "7 ft 6 in (2.29 m)",
    weight: "650 lbs (295 kg)",
    quote: "Strike! Nothing rolls harder than an Arburian wrecking ball!",
    description: "A hulking, broad-shouldered alien covered in thick, golden yellow armor plating. Cannonbolt can curl into an armored sphere, bouncing at immense speeds with kinetic momentum strong enough to smash through reinforced titanium bunkers.",
    stats: {
      strength: 89,
      speed: 91,
      intelligence: 60,
      durability: 98,
      energy: 45,
      combat: 82
    },
    abilities: [
      "Armored Sphere Morphing",
      "Kinetic Ricochet & High-Impact Bowling",
      "Near-Impenetrable Outer Carapace",
      "Extreme Momentum Multiplication",
      "Atmospheric Atmospheric Re-entry Shield"
    ],
    weaknesses: [
      "In bipedal form, center of gravity is unwieldy and sluggish",
      "Can get stuck bouncing in small enclosed titanium rooms"
    ],
    signatureMove: "Planetary Bowling Strike - Launches into supersonic ball roll, ricocheting off surfaces to pulverize battalions.",
    category: "Classic Ten"
  },
  {
    id: "greymatter",
    name: "Grey Matter",
    species: "Galvan",
    homeworld: "Galvan Prime (Center of Scientific Wonders)",
    era: "classic",
    classType: "tech",
    accentColor: "#90e0ef",
    glowColor: "rgba(144, 224, 239, 0.6)",
    dnaCode: "DNA-GAL-008",
    height: "5 inches (12.7 cm)",
    weight: "2 lbs (0.9 kg)",
    quote: "Small stature, infinite intellect. Never underestimate physics!",
    description: "A frog-like, 5-inch-tall Galvan genius. While tiny in stature, his brain possesses astronomical computational power, intuitive knowledge of all alien technologies, and the ability to turn scrap metal into high-energy pulse blasters in seconds.",
    stats: {
      strength: 15,
      speed: 68,
      intelligence: 100,
      durability: 35,
      energy: 50,
      combat: 60
    },
    abilities: [
      "Omniscient Technical & Theoretical Intelligence",
      "Sub-Atomic Structural Analysis",
      "Wall-Climbing Finger Pads",
      "Instantaneous Weapon & Machine Fabrication",
      "Nervous System Pressure Point Manipulation"
    ],
    weaknesses: [
      "Extremely diminutive size makes him vulnerable to predatory creatures",
      "Physically weak without technological gadgets"
    ],
    signatureMove: "Neural Override - Infiltrates the internal circuitry or nervous system of a foe to deactivate them with a poke.",
    category: "Classic Ten"
  },
  {
    id: "ripjaws",
    name: "Ripjaws",
    species: "Piscciss Volann",
    homeworld: "Piscciss (Aquatic Water World)",
    era: "classic",
    classType: "stealth",
    accentColor: "#06d6a0",
    glowColor: "rgba(6, 214, 160, 0.6)",
    dnaCode: "DNA-PIS-009",
    height: "7 ft (2.13 m)",
    weight: "275 lbs (125 kg)",
    quote: "Down in the deep dark waters, I am the top of the food chain!",
    description: "An anglerfish/shark hybrid alien built for the extreme pressure of the ocean abyss. He can unhinge his colossal steel-crushing jaws, morph his legs into a powerful aquatic tail fin, and illuminate the darkest depths with his bioluminescent lure.",
    stats: {
      strength: 82,
      speed: 92,
      intelligence: 64,
      durability: 77,
      energy: 55,
      combat: 84
    },
    abilities: [
      "Steel-Severing Hinged Jaws",
      "Tail Fin Aquatic Propulsion (100+ knots)",
      "Pressure Immunity (Depths exceeding 30,000 ft)",
      "Bioluminescent Angler Lure",
      "Razor Claws Capable of Tearing Metal"
    ],
    weaknesses: [
      "Requires constant hydration; dehydrates rapidly and suffocates on dry land",
      "Heat and arid environments cause rapid exhaustion"
    ],
    signatureMove: "Abyssal Steel Jaws - Bites through submarine hulls and robotic exoskeletons with hydraulic force.",
    category: "Classic Ten"
  },
  {
    id: "stinkfly",
    name: "Stinkfly",
    species: "Lepidopterran",
    homeworld: "Lepidopterra (Giant Rain Forest Biosphere)",
    era: "classic",
    classType: "fire",
    accentColor: "#80b918",
    glowColor: "rgba(128, 185, 24, 0.6)",
    dnaCode: "DNA-LEP-010",
    height: "6 ft 5 in (1.96 m)",
    weight: "185 lbs (84 kg)",
    quote: "Smells like victory! Or maybe just toxic slime!",
    description: "A winged insectoid alien with four eye stalks that grant 360-degree vision. Stinkfly is an aerial acrobat able to hover, execute barrel rolls, and spew streams of highly flammable, adhesive, and corrosive mucus from his eyes and mouth.",
    stats: {
      strength: 66,
      speed: 84,
      intelligence: 60,
      durability: 62,
      energy: 78,
      combat: 76
    },
    abilities: [
      "High-Mobility 360-Degree Flight",
      "Multi-Compound Slime & Acidic Goo Spit",
      "Flammable Methane Chemical Glands",
      "Four Eyestalk Panoramic Vision",
      "Scissor Tail Stinger"
    ],
    weaknesses: [
      "Wings are delicate; wet wings ground him immediately",
      "Pungent odor makes stealth infiltration impossible"
    ],
    signatureMove: "Toxic Napalm Stream - Spews adhesive slime that ignites upon spark to create an explosive perimeter.",
    category: "Classic Ten"
  },
  {
    id: "swampfire",
    name: "Swampfire",
    species: "Methanosian",
    homeworld: "Methanos (Swamp Gas Planet)",
    era: "alienforce",
    classType: "fire",
    accentColor: "#55a630",
    glowColor: "rgba(85, 166, 48, 0.6)",
    dnaCode: "DNA-MET-011",
    height: "6 ft 6 in (1.98 m)",
    weight: "240 lbs (109 kg)",
    quote: "Ready for some hot organic compost?",
    description: "A plant-like humanoid with a methane-spewing head resembling a burning flower. Methanosians combine pyrokinesis with chlorokinesis: shooting intense fire from their palms, controlling nearby flora, and regenerating lost limbs instantaneously.",
    stats: {
      strength: 84,
      speed: 70,
      intelligence: 72,
      durability: 94,
      energy: 92,
      combat: 85
    },
    abilities: [
      "Methane Flame Blast & Fire Projection",
      "Instantaneous Bodily Regeneration & Vine Growth",
      "Chlorokinesis (Rapid Plant Growth Control)",
      "Putrid Methane Gas Generation",
      "Vine Root Grounding for Super Strength"
    ],
    weaknesses: [
      "Overwhelming foul methane stench cannot be masked",
      "Freezing temperatures can slow down regeneration"
    ],
    signatureMove: "Verdant Inferno - Spawns mutant briar roots beneath enemies and ignites them with pressurized methane sparks.",
    category: "Alien Force"
  },
  {
    id: "bigchill",
    name: "Big Chill",
    species: "Necrofriggian",
    homeworld: "Kylmyys (Sub-Zero Frigid World)",
    era: "alienforce",
    classType: "stealth",
    accentColor: "#48cae4",
    glowColor: "rgba(72, 202, 228, 0.6)",
    dnaCode: "DNA-NEC-012",
    height: "6 ft 2 in (1.88 m)",
    weight: "175 lbs (79 kg)",
    quote: "Chill out... before I freeze your very molecules.",
    description: "A ghostly, moth-like humanoid capable of folding his four wings into a hooded cloak. Necrofriggians drop ambient temperature to absolute zero simply by passing through solid matter, freezing solid anything in their phantom wake.",
    stats: {
      strength: 74,
      speed: 82,
      intelligence: 78,
      durability: 80,
      energy: 94,
      combat: 83
    },
    abilities: [
      "Absolute Zero Cryokinesis & Freezing Vapor",
      "Phase Intangibility (Pass through solids)",
      "Cryogenic Phasing (Freezes objects as he phases)",
      "Silent Hovering & Supersonic Gliding",
      "Extreme Thermal & Radiation Tolerance"
    ],
    weaknesses: [
      "Certain energy barriers can disrupt molecular phasing",
      "Inorganic crystalline weapons can crack frozen forms"
    ],
    signatureMove: "Glacial Phantasm - Phases directly through enemy armor, dropping its molecular temperature to near absolute zero.",
    category: "Alien Force"
  },
  {
    id: "humungousaur",
    name: "Humungousaur",
    species: "Vaxasaurian",
    homeworld: "Terradino (Prehistoric Titan Planet)",
    era: "alienforce",
    classType: "strength",
    accentColor: "#9c6644",
    glowColor: "rgba(156, 102, 68, 0.6)",
    dnaCode: "DNA-VAX-013",
    height: "12 ft (expands to 60 ft)",
    weight: "6,000 lbs (scales to 60 tons)",
    quote: "Size matters. And I just got ten times bigger!",
    description: "A brown sauropod-like titan with impenetrable scaly hide and raw muscular force. Vaxasaurians can shift their cellular density, growing from a formidable 12 feet tall up to a colossal 60-foot dinosaur juggernaut with spiked backplates.",
    stats: {
      strength: 98,
      speed: 55,
      intelligence: 58,
      durability: 96,
      energy: 40,
      combat: 90
    },
    abilities: [
      "Size Alteration (12 ft to 60 ft tall)",
      "Colossal Tectonic Physical Strength",
      "Spiked Stegosaur Tail Slam",
      "Impenetrable Bulletproof Armor Plates",
      "Earthquake Stomps & Shockwaves"
    ],
    weaknesses: [
      "Massive size makes him vulnerable to electric shocks and energy beams",
      "Lower agility makes maneuvering in urban zones difficult"
    ],
    signatureMove: "Titan Quake - Expands to maximum 60-foot height and slams his spiked tail to crack open the Earth's mantle.",
    category: "Alien Force"
  },
  {
    id: "echoecho",
    name: "Echo Echo",
    species: "Sonorosian",
    homeworld: "Sonorosia (Acoustic Resonance Planet)",
    era: "alienforce",
    classType: "tech",
    accentColor: "#e0e1dd",
    glowColor: "rgba(224, 225, 221, 0.6)",
    dnaCode: "DNA-SON-014",
    height: "4 ft 0 in (1.22 m)",
    weight: "75 lbs (Silicon Exoskeleton)",
    quote: "Hear that? That's the sound of you losing, on repeat!",
    description: "A small silicon-based organism living inside a living amplifier suit. Echo Echo can emit destructive acoustic sound waves capable of shattering steel and duplicate himself infinitely, creating an unstoppable army of sonic warriors.",
    stats: {
      strength: 55,
      speed: 72,
      intelligence: 76,
      durability: 74,
      energy: 95,
      combat: 84
    },
    abilities: [
      "Deafening Ultrasonic Sonic Screams",
      "Infinite Self-Duplication / Cloning",
      "Acoustic Sound Barrier Forcefields",
      "Vibrational Levitation & Echolocation",
      "Autonomous Clone Synchronization"
    ],
    weaknesses: [
      "Silicon suits can be fractured by heavy hydraulic pressure",
      "Sound dampers and vacuum chambers nullify acoustic projection"
    ],
    signatureMove: "Wall of Sound - Dozens of clones circle the target, firing cross-cutting harmonic acoustic waves that pulverize matter.",
    category: "Alien Force"
  },
  {
    id: "alienx",
    name: "Alien X",
    species: "Celestialsapien",
    homeworld: "Forge of Creation (Outside Space-Time)",
    era: "cosmic",
    classType: "cosmic",
    accentColor: "#b5179e",
    glowColor: "rgba(181, 23, 158, 0.8)",
    dnaCode: "DNA-CEL-015",
    height: "Variable (Default 7 ft 5 in)",
    weight: "Boundless (Cosmic Matter)",
    quote: "Motion carried. Reality has been rewritten.",
    description: "A mysterious silhouette humanoid resembling a window into the deep cosmos, filled with shining stars and galaxies. Celestialsapiens are omnipotent reality warpers who can recreate entire destroyed universes with a single thought.",
    stats: {
      strength: 100,
      speed: 100,
      intelligence: 100,
      durability: 100,
      energy: 100,
      combat: 100
    },
    abilities: [
      "Absolute Omnipotent Reality Warping",
      "Timeline, Time & Dimensional Manipulation",
      "Total Invulnerability to Any Mortal Force",
      "Matter Re-creation from Pure Nothingness",
      "Cosmic Teleportation across Multiverses"
    ],
    weaknesses: [
      "Internal deliberative deadlock: Requires consensus between dual personalities (Bellicus and Serena)",
      "Cannot act until both minds agree on a motion"
    ],
    signatureMove: "Universal Genesis - Reconstructs the entire fabric of space-time and rewrites universal physics at will.",
    category: "Cosmic Pantheon"
  },
  {
    id: "feedback",
    name: "Feedback",
    species: "Conductoid",
    homeworld: "Teslavorr (Charged Nebula Region)",
    era: "omniverse",
    classType: "tech",
    accentColor: "#ffbe0b",
    glowColor: "rgba(255, 190, 11, 0.6)",
    dnaCode: "DNA-CON-016",
    height: "6 ft 3 in (1.91 m)",
    weight: "190 lbs (86 kg)",
    quote: "Plug into the power! Thanks for the recharge!",
    description: "Ben's all-time favorite alien from his youth. A sleek black-and-white humanoid with golden plug antennae, tail, and finger sockets. Conductoids can absorb any magnitude of energy—including the Big Bang—and discharge it with devastating precision.",
    stats: {
      strength: 78,
      speed: 88,
      intelligence: 80,
      durability: 84,
      energy: 99,
      combat: 91
    },
    abilities: [
      "Limitless Energy Absorption & Storage",
      "High-Voltage Electric Thunderbolt Discharge",
      "Electric Wire Grinding & Plasma Flight",
      "Energy Siphoning through Plug Tendrils",
      "Cosmic Event Containment (Contained the Annihilargh)"
    ],
    weaknesses: [
      "Must actively contact energy or drain an electrical source to maintain maximum blast voltage",
      "Physical strikes without energy offer no fuel for counter-battery"
    ],
    signatureMove: "Cosmic Annihilargh Blast - Catches and absorbs universal-level energy to fire a world-shattering golden particle beam.",
    category: "Omniverse"
  },
  {
    id: "waybig",
    name: "Way Big",
    species: "To'kustar",
    homeworld: "Cosmic Storms (Deep Space Nebulae)",
    era: "classic",
    classType: "cosmic",
    accentColor: "#4361ee",
    glowColor: "rgba(67, 97, 238, 0.6)",
    dnaCode: "DNA-TOK-017",
    height: "250 ft (76 m)",
    weight: "60,000 tons",
    quote: "Look up... way, way up!",
    description: "Born in cosmic storms during rare cosmic anomalies, To'kustars are colossal beings of titan proportions. Way Big towers over skyscrapers, can resist atmospheric entry, and can cross his arms in an L-stance to unleash a devastating cosmic ray.",
    stats: {
      strength: 100,
      speed: 78,
      intelligence: 70,
      durability: 99,
      energy: 98,
      combat: 88
    },
    abilities: [
      "Gigantic Size (Skyscraper Scale: 250+ ft)",
      "L-Stance Cosmic Ray Beam",
      "Interstellar Durability & Void Breathing",
      "Super-Speed Movement for a Colossus",
      "Planetary Vortex Creation"
    ],
    weaknesses: [
      "The fin on his head is a sensitive nerve center; strikes there cause paralysis",
      "Colossal mass can accidentally devastate allied city structures"
    ],
    signatureMove: "Cosmic Ray Obliteration - Crosses right forearm over left wrist to emit a searing ray capable of splitting asteroids.",
    category: "Classic Ten"
  },
  {
    id: "rath",
    name: "Rath",
    species: "Appoplexian",
    homeworld: "Appoplexia (Hyper-Aggressive Savanna)",
    era: "alienforce",
    classType: "strength",
    accentColor: "#fb5607",
    glowColor: "rgba(251, 86, 7, 0.6)",
    dnaCode: "DNA-APP-018",
    height: "9 ft 0 in (2.74 m)",
    weight: "520 lbs (236 kg)",
    quote: "LET ME TELL YA SOMETHING! RATH DOES NOT BACK DOWN FROM ANYBODY!",
    description: "An anthropomorphic, orange tiger-like bipedal alien with twin retractable wrist blades. Appoplexians are driven by absolute boundless rage, high-flying pro wrestling slams, and an uncontrollable urge to shout 'LET ME TELL YA SOMETHING!'.",
    stats: {
      strength: 95,
      speed: 78,
      intelligence: 42,
      durability: 92,
      energy: 35,
      combat: 94
    },
    abilities: [
      "Feral Berserker Superhuman Strength",
      "Retractable 12-inch Wrist Blades",
      "Unbreakable Skeletal Frame & Impact Resistance",
      "Acrobatic Pro-Wrestling Grappling Mastery",
      "Intimidating Vocal Roar"
    ],
    weaknesses: [
      "Blinded by unrestrained anger; easily baited and provoked",
      "Frequently picks fights with inanimate objects or allies"
    ],
    signatureMove: "Appoplexian Piledriver - Hoists the enemy high above his head and leaps into the stratosphere to slam them down.",
    category: "Alien Force"
  },
  {
    id: "chromastone",
    name: "Chromastone",
    species: "Crystalsapien",
    homeworld: "Petropia (Guardian Deity of Mor'Otesi)",
    era: "alienforce",
    classType: "fire",
    accentColor: "#7209b7",
    glowColor: "rgba(114, 9, 183, 0.6)",
    dnaCode: "DNA-CRY-019",
    height: "6 ft 10 in (2.08 m)",
    weight: "360 lbs (163 kg)",
    quote: "Absorbing energy is my specialty. Ready for the rainbow?",
    description: "A super-dense, crystalline being of deep magenta silicon with neon spikes. As the sole guardian entity of Petropia, Chromastone acts as an invincible living prism that absorbs electrical, laser, or cosmic energy and refires it as ultraviolet prismatic lasers.",
    stats: {
      strength: 86,
      speed: 72,
      intelligence: 76,
      durability: 95,
      energy: 97,
      combat: 86
    },
    abilities: [
      "Energy Absorption & Spectral Channeling",
      "Ultraviolet Prismatic Light Projection",
      "Near-Indestructible Silicon Body Structure",
      "Space Flight & Radiative Energy Conduction",
      "Petrosapien Species Restoration"
    ],
    weaknesses: [
      "Absorbing attacks that exceed his internal crystalline conduit threshold can shatter his shell",
      "Pure physical kinetic strikes cannot be absorbed"
    ],
    signatureMove: "Prismatic Nova - Absorbs incoming enemy barrage and unleashes a blinding rainbow laser burst in all directions.",
    category: "Alien Force"
  },
  {
    id: "wildmutt",
    name: "Wildmutt",
    species: "Vulpimancer",
    homeworld: "Vulpin (Toxic Waste Scavenger World)",
    era: "classic",
    classType: "stealth",
    accentColor: "#f77f00",
    glowColor: "rgba(247, 127, 0, 0.6)",
    dnaCode: "DNA-VUL-020",
    height: "5 ft at shoulder, 7 ft length",
    weight: "300 lbs (136 kg)",
    quote: "[Feral Primal Growl / Sonic Snarl]",
    description: "A blind, beast-like quadruped covered in bright orange fur with razor-sharp quills on his back. Lacking eyes, Wildmutt perceives the world through a 360-degree thermographic gill matrix that tracks microscopic scent and atmospheric vibrations.",
    stats: {
      strength: 81,
      speed: 86,
      intelligence: 52,
      durability: 79,
      energy: 25,
      combat: 87
    },
    abilities: [
      "Thermographic & Vibrational Gill Senses",
      "Superhuman Tracking across Hundreds of Miles",
      "Razor-Sharp Prehensile Claws & Quills",
      "Acrobatic Quadrupedal Parkour",
      "Immunity to Optical Illusions & Blindness"
    ],
    weaknesses: [
      "Overwhelming odors or high-pitch sonic whistles overload his sensory gills",
      "Cannot verbally communicate with human teammates"
    ],
    signatureMove: "Primal Quake Pounce - Sprints invisibly across shadows to tackle prey with quad-fanged claws and ejectable quills.",
    category: "Classic Ten"
  }
];

if (typeof window !== "undefined") {
  window.ALIENS_DATA = ALIENS_DATA;
}
