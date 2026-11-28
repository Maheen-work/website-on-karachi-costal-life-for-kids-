const SPECIES_DATA = [
  {
    id: "green-sea-turtle",
    name: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    category: "Reptiles",
    habitatKey: "beaches",
    habitat: "Sandy beaches (Hawke's Bay & Sandspit) and seagrass beds",
    diet: "Seagrass and algae (herbivore as adults)",
    status: "Endangered",
    spotLocation: "Sandspit and Hawke's Bay beaches in Karachi",
    image: "Green sea turtle.jpg",
    alt: "A green sea turtle swimming over seagrass",
    audio: "animals' sounds/sea turtle.mp3",
    description: "Green sea turtles travel thousands of kilometers across the ocean and return to Karachi's sandy beaches to lay their eggs.",
    funFacts: [
      "They are named for the green color of their body fat, not their shells.",
      "Mother turtles come ashore at night to dig nests in the sand.",
      "They can hold their breath underwater for up to five hours while resting."
    ]
  },
  {
    id: "olive-ridley-turtle",
    name: "Olive Ridley Turtle",
    scientificName: "Lepidochelys olivacea",
    category: "Reptiles",
    habitatKey: "beaches",
    habitat: "Warm coastal waters and sandy nesting beaches",
    diet: "Jellyfish, crabs, shrimp, and snails",
    status: "Vulnerable",
    spotLocation: "Karachi coast and offshore Arabian Sea waters",
    image: "Olive ridley turtle.jpg",
    alt: "An olive ridley hatchling on white sand",
    audio: "",
    description: "The olive ridley is one of the smallest sea turtles and is known for its olive-green, heart-shaped shell.",
    funFacts: [
      "Baby hatchlings use the reflection of moonlight on the water to find the sea.",
      "They have strong jaws designed for crunching crab and snail shells.",
      "Warm sand produces more female hatchlings, while cooler sand produces males."
    ]
  },
  {
    id: "humpback-dolphin",
    name: "Indian Ocean Humpback Dolphin",
    scientificName: "Sousa plumbea",
    category: "Marine mammals",
    habitatKey: "coastal-waters",
    habitat: "Shallow coastal waters, creeks, and mangrove channels",
    diet: "Mullet, sardines, and other coastal fish",
    status: "Endangered",
    spotLocation: "Korangi Creek, Gizri Creek, and Clifton waters",
    image: "Indian ocean humpback dolphin.jpg",
    alt: "Two humpback dolphins leaping out of the water",
    audio: "animals' sounds/dolphin.mp3",
    description: "This shy dolphin lives close to Karachi's shore and gets its name from the noticeable hump under its dorsal fin.",
    funFacts: [
      "They use echolocation clicks and whistles to hunt fish in muddy creek water.",
      "Unlike deep-sea dolphins, they prefer water less than 20 meters deep.",
      "They often swim slowly in small groups near mangrove channels."
    ]
  },
  {
    id: "finless-porpoise",
    name: "Finless Porpoise",
    scientificName: "Neophocaena phocaenoides",
    category: "Marine mammals",
    habitatKey: "coastal-waters",
    habitat: "Shallow coastal waters and mangrove estuaries",
    diet: "Small fish, squid, and shrimp",
    status: "Vulnerable",
    spotLocation: "Indus Delta creeks and Karachi coastal waters",
    image: "Yangtze Finless Porpoise.jpg",
    alt: "Finless porpoises swimming in blue water",
    audio: "animals' sounds/porpoise.mp3",
    description: "Instead of a tall fin on its back, the finless porpoise has a smooth, low ridge and a rounded forehead.",
    funFacts: [
      "It has no dorsal fin, which helps it swim easily in shallow mangrove creeks.",
      "Baby porpoises sometimes ride on their mother's rough back ridge.",
      "They are very shy and rarely jump out of the water like dolphins."
    ]
  },
  {
    id: "greater-flamingo",
    name: "Greater Flamingo",
    scientificName: "Phoenicopterus roseus",
    category: "Birds",
    habitatKey: "mangroves",
    habitat: "Mudflats, lagoons, and shallow coastal wetlands",
    diet: "Tiny shrimp, algae, and water insects",
    status: "Least Concern",
    spotLocation: "Korangi Creek, Sandspit backwaters, and Hawksbay mudflats",
    image: "Greater flamingo.jpg",
    alt: "A pink flamingo standing in shallow water",
    audio: "animals' sounds/flamingo.mp3",
    description: "Greater flamingos visit Karachi's mudflats in large flocks, wading through shallow water on their long stilt-like legs.",
    funFacts: [
      "Their pink feathers come from the shrimp and algae they eat.",
      "They hold their curved beaks upside down in the water to filter out food.",
      "Flamingos often rest while standing on just one leg."
    ]
  },
  {
    id: "smooth-coated-otter",
    name: "Smooth-coated Otter",
    scientificName: "Lutrogale perspicillata",
    category: "Mammals",
    habitatKey: "mangroves",
    habitat: "Mangrove swamps, tidal creeks, and river estuaries",
    diet: "Fish, crabs, and frogs",
    status: "Vulnerable",
    spotLocation: "Indus Delta mangroves near Karachi",
    image: "smooth coated otter.jpg",
    alt: "A smooth-coated otter standing up and holding a stone",
    audio: "animals' sounds/otter.mp3",
    description: "Smooth-coated otters are playful swimmers with sleek waterproof fur, webbed feet, and strong flattened tails.",
    funFacts: [
      "They live in noisy, social family groups that chirp and whistle to each other.",
      "Their thick fur traps air bubbles to keep them warm and dry in the water.",
      "They can close their ears and nostrils while diving for fish."
    ]
  },
  {
    id: "fishing-cat",
    name: "Fishing Cat",
    scientificName: "Prionailurus viverrinus",
    category: "Mammals",
    habitatKey: "mangroves",
    habitat: "Mangrove forests, reed beds, and coastal wetlands",
    diet: "Fish, frogs, crabs, and water birds",
    status: "Vulnerable",
    spotLocation: "Coastal wetlands and mangrove thickets around Sindh",
    image: "Fishing Cat.jpg",
    alt: "A fishing cat standing in tall green grass",
    audio: "animals' sounds/fishing cat.mp3",
    description: "Unlike most house cats, the fishing cat loves water and dives right into creeks to catch fish.",
    funFacts: [
      "They have partially webbed front paws that work like paddles in water.",
      "They tap the water surface lightly with a paw to trick fish into coming closer.",
      "Their double-layered fur prevents cold water from reaching their skin."
    ]
  },
  {
    id: "mudskipper",
    name: "Mudskipper",
    scientificName: "Boleophthalmus pectinirostris",
    category: "Fish",
    habitatKey: "mangroves",
    habitat: "Intertidal mudflats and mangrove roots",
    diet: "Algae, tiny worms, and small insects",
    status: "Least Concern",
    spotLocation: "Karachi mangrove mudflats at low tide",
    image: "Great Blue Spotted Mudskipper (Bolephthalmus pectinirostris).jpg",
    alt: "A mudskipper resting on wet mud",
    audio: "",
    description: "Mudskippers are amazing amphibious fish that can walk, skip, and climb onto mudflats when the tide goes out.",
    funFacts: [
      "They carry water inside their gill chambers so they can breathe on land.",
      "They use their strong front fins like little arms to push themselves across mud.",
      "Their bulging eyes sit on top of their heads so they can see all around."
    ]
  },
  {
    id: "fiddler-crab",
    name: "Fiddler Crab",
    scientificName: "Austruca sindensis",
    category: "Crustaceans",
    habitatKey: "mangroves",
    habitat: "Muddy mangrove shores and sandy tidal flats",
    diet: "Organic bits and algae sifted from wet mud",
    status: "Least Concern",
    spotLocation: "Sandspit mangroves and Korangi mudflats",
    image: "Fiddler Crab.jpg",
    alt: "A fiddler crab holding up its one giant claw",
    audio: "",
    description: "Male fiddler crabs are easy to spot because one of their front claws is huge while the other is tiny.",
    funFacts: [
      "Males wave their giant claw in the air like a violin bow to attract mates.",
      "If a male loses its giant claw, the smaller claw grows big to replace it.",
      "They dig deep burrows in the mud to hide when high tide comes in."
    ]
  }
];
