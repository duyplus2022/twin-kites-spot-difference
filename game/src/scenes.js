// Scene definitions: each difference has a stable id and a centre
// in panel coordinates (600 x 480). The renderer draws panel B by
// applying the override named by the difference id.
export const SCENES = [
  {
    id: "river",
    title: "Scene 1 · River Kite Festival",
    short: "River Kite Festival",
    sky: ["#8fd3f4", "#dff6ff"],
    diffs: [
      { id: "kite-color", x: 175, y: 150, label: "Main kite colour" },
      { id: "boat-flag", x: 318, y: 300, label: "Boat flag" },
      { id: "extra-cloud", x: 435, y: 62, label: "Extra cloud" },
      { id: "sun-size", x: 510, y: 66, label: "Sun size" },
      { id: "bird-count", x: 378, y: 104, label: "Third bird" },
      { id: "window-light", x: 96, y: 298, label: "House window light" },
      { id: "tree-fruit", x: 522, y: 272, label: "Fruit on the tree" },
    ],
  },
  {
    id: "reef",
    title: "Scene 2 · Coral Reef Dive",
    short: "Coral Reef Dive",
    sky: ["#0b5f8a", "#39b6d9"],
    diffs: [
      { id: "fish-color", x: 150, y: 150, label: "Big fish colour" },
      { id: "starfish", x: 482, y: 404, label: "Starfish" },
      { id: "turtle-dir", x: 382, y: 186, label: "Turtle direction" },
      { id: "bubbles", x: 252, y: 112, label: "Bubble cluster" },
      { id: "chest-lid", x: 300, y: 392, label: "Treasure chest lid" },
      { id: "coral-color", x: 92, y: 382, label: "Coral colour" },
      { id: "extra-fish", x: 505, y: 122, label: "Extra small fish" },
    ],
  },
  {
    id: "observatory",
    title: "Scene 3 · Mountain Observatory",
    short: "Mountain Observatory",
    sky: ["#101735", "#2c3a6e"],
    diffs: [
      { id: "bright-star", x: 205, y: 58, label: "Bright star" },
      { id: "owl-eye", x: 472, y: 216, label: "Owl eye colour" },
      { id: "moon-flip", x: 92, y: 72, label: "Moon crescent" },
      { id: "cabin-light", x: 182, y: 344, label: "Cabin window light" },
      { id: "pine-tree", x: 524, y: 318, label: "Pine tree" },
      { id: "scope-angle", x: 338, y: 296, label: "Telescope angle" },
      { id: "shooting-star", x: 408, y: 88, label: "Shooting star" },
    ],
  },
];
