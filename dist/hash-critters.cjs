var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  GLANCES: () => GLANCES,
  PALETTES: () => PALETTES,
  SHAPES: () => SHAPES,
  SHAPE_NAMES: () => SHAPE_NAMES,
  SPACE_KEYS: () => SPACE_KEYS,
  SPACE_MARK: () => SPACE_MARK,
  VERSION: () => VERSION,
  buildSvgPath: () => buildSvgPath,
  createAnimator: () => createAnimator,
  creatureSVG: () => creatureSVG,
  deriveCreature: () => deriveCreature,
  familyPalette: () => familyPalette,
  fromHsl: () => fromHsl,
  hash: () => hash,
  renderCreature: () => renderCreature,
  renderGallery: () => renderGallery,
  shade: () => shade,
  toDataURI: () => toDataURI,
  toHsl: () => toHsl
});
module.exports = __toCommonJS(index_exports);

// src/data.js
var PALETTES = [
  [
    "#4a6bff",
    "#7b3dff"
  ],
  [
    "#8a5cff",
    "#4b2fd6"
  ],
  [
    "#e04ee0",
    "#7a3dff"
  ],
  [
    "#b24dff",
    "#5a32e0"
  ],
  [
    "#5a8dff",
    "#6a3dff"
  ],
  [
    "#ff5fc8",
    "#9b3dff"
  ],
  [
    "#2fd48a",
    "#1c9a8a"
  ]
];
var SHAPES = [
  {
    "name": "cup",
    "eye": [
      50,
      44
    ],
    "cmds": [
      [
        "M",
        14,
        6
      ],
      [
        "L",
        86,
        6
      ],
      [
        "Q",
        96,
        15,
        97,
        6
      ],
      [
        "L",
        86,
        68
      ],
      [
        "C",
        50,
        96,
        82,
        90,
        66,
        96
      ],
      [
        "C",
        14,
        68,
        34,
        96,
        18,
        90
      ],
      [
        "L",
        4,
        15
      ],
      [
        "Q",
        14,
        6,
        3,
        6
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "drop",
    "eye": [
      50,
      62
    ],
    "cmds": [
      [
        "M",
        42,
        9
      ],
      [
        "Q",
        58,
        9,
        50,
        0
      ],
      [
        "C",
        96,
        66,
        72,
        28,
        96,
        44
      ],
      [
        "C",
        50,
        98,
        96,
        88,
        76,
        98
      ],
      [
        "C",
        4,
        66,
        24,
        98,
        4,
        88
      ],
      [
        "C",
        42,
        9,
        4,
        44,
        28,
        28
      ]
    ]
  },
  {
    "name": "drop-slim",
    "eye": [
      50,
      64
    ],
    "cmds": [
      [
        "M",
        44,
        10
      ],
      [
        "Q",
        56,
        10,
        50,
        0
      ],
      [
        "C",
        88,
        68,
        70,
        32,
        88,
        48
      ],
      [
        "C",
        50,
        98,
        88,
        88,
        72,
        98
      ],
      [
        "C",
        12,
        68,
        28,
        98,
        12,
        88
      ],
      [
        "C",
        44,
        10,
        12,
        48,
        30,
        32
      ]
    ]
  },
  {
    "name": "drop-plump",
    "eye": [
      50,
      62
    ],
    "cmds": [
      [
        "M",
        40,
        12
      ],
      [
        "Q",
        60,
        12,
        50,
        2
      ],
      [
        "C",
        100,
        64,
        78,
        30,
        100,
        44
      ],
      [
        "C",
        50,
        98,
        100,
        88,
        78,
        98
      ],
      [
        "C",
        0,
        64,
        22,
        98,
        0,
        88
      ],
      [
        "C",
        40,
        12,
        0,
        44,
        22,
        30
      ]
    ]
  },
  {
    "name": "triangle",
    "eye": [
      50,
      64
    ],
    "cmds": [
      [
        "M",
        38,
        16
      ],
      [
        "Q",
        62,
        16,
        50,
        0
      ],
      [
        "L",
        93,
        76
      ],
      [
        "Q",
        82,
        96,
        100,
        96
      ],
      [
        "L",
        18,
        96
      ],
      [
        "Q",
        7,
        76,
        0,
        96
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "bowl",
    "eye": [
      50,
      46
    ],
    "cmds": [
      [
        "M",
        14,
        14
      ],
      [
        "L",
        86,
        14
      ],
      [
        "Q",
        98,
        26,
        98,
        14
      ],
      [
        "C",
        50,
        92,
        98,
        66,
        78,
        92
      ],
      [
        "C",
        2,
        26,
        22,
        92,
        2,
        66
      ],
      [
        "Q",
        14,
        14,
        2,
        14
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "cloud",
    "eye": [
      60,
      58
    ],
    "cmds": [
      [
        "M",
        10,
        88
      ],
      [
        "C",
        22,
        48,
        0,
        86,
        0,
        52
      ],
      [
        "C",
        56,
        20,
        26,
        28,
        38,
        20
      ],
      [
        "C",
        98,
        62,
        80,
        20,
        98,
        38
      ],
      [
        "C",
        86,
        88,
        98,
        80,
        96,
        88
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "dome",
    "eye": [
      50,
      58
    ],
    "cmds": [
      [
        "M",
        4,
        80
      ],
      [
        "L",
        4,
        56
      ],
      [
        "C",
        50,
        8,
        4,
        28,
        24,
        8
      ],
      [
        "C",
        96,
        56,
        76,
        8,
        96,
        28
      ],
      [
        "L",
        96,
        80
      ],
      [
        "Q",
        84,
        94,
        96,
        94
      ],
      [
        "L",
        16,
        94
      ],
      [
        "Q",
        4,
        80,
        4,
        94
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "cloud-flip",
    "eye": [
      40,
      58
    ],
    "cmds": [
      [
        "M",
        10,
        88
      ],
      [
        "C",
        22,
        48,
        0,
        86,
        0,
        52
      ],
      [
        "C",
        56,
        20,
        26,
        28,
        38,
        20
      ],
      [
        "C",
        98,
        62,
        80,
        20,
        98,
        38
      ],
      [
        "C",
        86,
        88,
        98,
        80,
        96,
        88
      ],
      [
        "Z"
      ]
    ],
    "flip": true
  },
  {
    "name": "cloud3",
    "eye": [
      52,
      62
    ],
    "cmds": [
      [
        "M",
        12,
        88
      ],
      [
        "C",
        10,
        56,
        2,
        88,
        0,
        62
      ],
      [
        "C",
        34,
        40,
        12,
        44,
        24,
        36
      ],
      [
        "C",
        72,
        32,
        38,
        14,
        64,
        12
      ],
      [
        "C",
        92,
        64,
        88,
        32,
        100,
        46
      ],
      [
        "C",
        86,
        88,
        100,
        82,
        96,
        88
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "cloud3-flip",
    "eye": [
      48,
      62
    ],
    "cmds": [
      [
        "M",
        12,
        88
      ],
      [
        "C",
        10,
        56,
        2,
        88,
        0,
        62
      ],
      [
        "C",
        34,
        40,
        12,
        44,
        24,
        36
      ],
      [
        "C",
        72,
        32,
        38,
        14,
        64,
        12
      ],
      [
        "C",
        92,
        64,
        88,
        32,
        100,
        46
      ],
      [
        "C",
        86,
        88,
        100,
        82,
        96,
        88
      ],
      [
        "Z"
      ]
    ],
    "flip": true
  },
  {
    "name": "puffy",
    "eye": [
      50,
      52
    ],
    "cmds": [
      [
        "M",
        50,
        6
      ],
      [
        "C",
        84,
        22,
        66,
        0,
        84,
        8
      ],
      [
        "C",
        92,
        62,
        100,
        30,
        100,
        52
      ],
      [
        "C",
        54,
        94,
        88,
        86,
        70,
        96
      ],
      [
        "C",
        10,
        70,
        34,
        94,
        8,
        86
      ],
      [
        "C",
        18,
        24,
        0,
        54,
        4,
        30
      ],
      [
        "C",
        50,
        6,
        26,
        12,
        38,
        4
      ]
    ]
  },
  {
    "name": "bean",
    "eye": [
      54,
      60
    ],
    "cmds": [
      [
        "M",
        14,
        88
      ],
      [
        "C",
        12,
        46,
        0,
        86,
        0,
        54
      ],
      [
        "C",
        58,
        30,
        26,
        34,
        42,
        24
      ],
      [
        "C",
        96,
        58,
        80,
        36,
        98,
        42
      ],
      [
        "C",
        84,
        88,
        96,
        80,
        94,
        88
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "blob",
    "eye": [
      50,
      52
    ],
    "cmds": [
      [
        "M",
        50,
        4
      ],
      [
        "C",
        96,
        50,
        80,
        4,
        96,
        22
      ],
      [
        "C",
        50,
        96,
        96,
        78,
        80,
        96
      ],
      [
        "C",
        4,
        50,
        20,
        96,
        4,
        78
      ],
      [
        "C",
        50,
        4,
        4,
        22,
        20,
        4
      ]
    ]
  },
  {
    "name": "round",
    "eye": [
      50,
      50
    ],
    "cmds": [
      [
        "M",
        50,
        0
      ],
      [
        "C",
        100,
        50,
        77.6,
        0,
        100,
        22.4
      ],
      [
        "C",
        50,
        100,
        100,
        77.6,
        77.6,
        100
      ],
      [
        "C",
        0,
        50,
        22.4,
        100,
        0,
        77.6
      ],
      [
        "C",
        50,
        0,
        0,
        22.4,
        22.4,
        0
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "tile",
    "eye": [
      50,
      50
    ],
    "cmds": [
      [
        "M",
        18.8,
        3.1
      ],
      [
        "L",
        81.2,
        3.1
      ],
      [
        "C",
        100,
        21.9,
        91.6,
        3.1,
        100,
        11.5
      ],
      [
        "L",
        100,
        84.4
      ],
      [
        "C",
        81.2,
        100,
        100,
        94.7,
        91.6,
        100
      ],
      [
        "L",
        18.8,
        100
      ],
      [
        "C",
        0,
        84.4,
        8.4,
        100,
        0,
        94.7
      ],
      [
        "L",
        0,
        21.9
      ],
      [
        "C",
        18.7,
        3.1,
        0,
        11.5,
        8.4,
        3.1
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "shield",
    "eye": [
      50,
      44
    ],
    "cmds": [
      [
        "M",
        6.2,
        6.2
      ],
      [
        "L",
        93.8,
        6.2
      ],
      [
        "L",
        93.8,
        56.2
      ],
      [
        "C",
        50,
        100,
        93.8,
        80.4,
        74.2,
        100
      ],
      [
        "C",
        6.2,
        56.2,
        25.8,
        100,
        6.3,
        80.4
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "notched",
    "eye": [
      50,
      52
    ],
    "cmds": [
      [
        "M",
        0,
        28.1
      ],
      [
        "C",
        23.4,
        1.6,
        0,
        14.3,
        9.6,
        2.4
      ],
      [
        "C",
        50,
        25,
        37.2,
        0.7,
        49.1,
        11.2
      ],
      [
        "C",
        76.6,
        1.6,
        50.9,
        11.2,
        62.8,
        0.7
      ],
      [
        "C",
        100,
        28.1,
        90.4,
        2.4,
        100,
        14.3
      ],
      [
        "L",
        100,
        62.5
      ],
      [
        "C",
        50,
        100,
        100,
        83.2,
        77.6,
        100
      ],
      [
        "C",
        0,
        62.5,
        22.4,
        100,
        0,
        83.2
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "speech",
    "eye": [
      46,
      48
    ],
    "cmds": [
      [
        "M",
        50,
        0
      ],
      [
        "C",
        100,
        50,
        78.1,
        0,
        100,
        21.9
      ],
      [
        "C",
        50,
        100,
        100,
        81.2,
        75,
        100
      ],
      [
        "L",
        6.2,
        100
      ],
      [
        "L",
        6.2,
        50
      ],
      [
        "C",
        50,
        0,
        6.2,
        21.9,
        25,
        0
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "diamond",
    "eye": [
      50,
      50
    ],
    "cmds": [
      [
        "M",
        43.4,
        4.4
      ],
      [
        "C",
        56.6,
        4.4,
        47.1,
        0.8,
        52.9,
        0.8
      ],
      [
        "L",
        95.6,
        43.4
      ],
      [
        "C",
        95.6,
        56.6,
        99.2,
        47.1,
        99.2,
        52.9
      ],
      [
        "L",
        56.6,
        95.6
      ],
      [
        "C",
        43.4,
        95.6,
        52.9,
        99.2,
        47.1,
        99.2
      ],
      [
        "L",
        4.4,
        56.6
      ],
      [
        "C",
        4.4,
        43.4,
        0.8,
        52.9,
        0.8,
        47.1
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "ghost",
    "eye": [
      50,
      42
    ],
    "cmds": [
      [
        "M",
        6.2,
        43.8
      ],
      [
        "C",
        50,
        0,
        6.2,
        19.6,
        25.8,
        0
      ],
      [
        "C",
        93.8,
        43.7,
        74.2,
        0,
        93.8,
        19.6
      ],
      [
        "L",
        93.8,
        93.8
      ],
      [
        "L",
        79.1,
        84.4
      ],
      [
        "L",
        64.7,
        93.8
      ],
      [
        "L",
        50,
        84.4
      ],
      [
        "L",
        35.3,
        93.8
      ],
      [
        "L",
        20.9,
        84.4
      ],
      [
        "L",
        6.2,
        93.8
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "hexagon",
    "eye": [
      50,
      50
    ],
    "cmds": [
      [
        "M",
        28.1,
        3.1
      ],
      [
        "L",
        71.9,
        3.1
      ],
      [
        "L",
        100,
        50
      ],
      [
        "L",
        71.9,
        96.9
      ],
      [
        "L",
        28.1,
        96.9
      ],
      [
        "L",
        0,
        50
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "egg",
    "eye": [
      50,
      58
    ],
    "cmds": [
      [
        "M",
        50,
        0
      ],
      [
        "C",
        93.8,
        59.4,
        75,
        0,
        93.8,
        34.4
      ],
      [
        "C",
        50,
        100,
        93.8,
        84.4,
        75,
        100
      ],
      [
        "C",
        6.2,
        59.4,
        25,
        100,
        6.2,
        84.4
      ],
      [
        "C",
        50,
        0,
        6.2,
        34.4,
        25,
        0
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "keyhole",
    "eye": [
      50,
      34
    ],
    "cmds": [
      [
        "M",
        50,
        0
      ],
      [
        "C",
        81.4,
        20.7,
        63.7,
        0.1,
        76,
        8.2
      ],
      [
        "C",
        75,
        57.8,
        86.8,
        33.3,
        84.3,
        47.8
      ],
      [
        "L",
        90.6,
        90.6
      ],
      [
        "C",
        90.6,
        97,
        91.8,
        92.6,
        91.7,
        95
      ],
      [
        "C",
        85,
        100,
        89.4,
        98.9,
        87.3,
        100
      ],
      [
        "L",
        15,
        100
      ],
      [
        "C",
        9.4,
        97,
        12.7,
        100,
        10.6,
        98.9
      ],
      [
        "C",
        9.4,
        90.6,
        8.3,
        95,
        8.2,
        92.6
      ],
      [
        "L",
        25,
        57.8
      ],
      [
        "C",
        18.6,
        20.7,
        15.7,
        47.8,
        13.2,
        33.3
      ],
      [
        "C",
        50,
        0,
        24,
        8.2,
        36.3,
        0.1
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "moon",
    "eye": [
      38,
      50
    ],
    "cmds": [
      [
        "M",
        62.5,
        0
      ],
      [
        "L",
        87.5,
        0
      ],
      [
        "C",
        96.9,
        9.4,
        92.7,
        0,
        96.9,
        4.2
      ],
      [
        "L",
        96.9,
        90.6
      ],
      [
        "C",
        87.5,
        100,
        96.9,
        95.8,
        92.7,
        100
      ],
      [
        "L",
        62.5,
        100
      ],
      [
        "C",
        12.5,
        50,
        34.9,
        100,
        12.5,
        77.6
      ],
      [
        "C",
        62.5,
        0,
        12.5,
        22.4,
        34.9,
        0
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "flower",
    "eye": [
      50,
      50
    ],
    "cmds": [
      [
        "M",
        50,
        0
      ],
      [
        "C",
        71.9,
        15.6,
        59.4,
        0,
        62.5,
        12.5
      ],
      [
        "C",
        96.9,
        21.9,
        81.2,
        18.8,
        93.8,
        12.5
      ],
      [
        "C",
        93.8,
        50,
        100,
        31.2,
        90.6,
        40.6
      ],
      [
        "C",
        100,
        78.1,
        96.9,
        59.4,
        100,
        68.8
      ],
      [
        "C",
        71.9,
        87.5,
        93.8,
        87.5,
        81.2,
        81.2
      ],
      [
        "C",
        50,
        100,
        62.5,
        93.8,
        59.4,
        100
      ],
      [
        "C",
        28.1,
        87.5,
        40.6,
        100,
        37.5,
        90.6
      ],
      [
        "C",
        3.1,
        81.2,
        18.8,
        84.4,
        6.2,
        90.6
      ],
      [
        "C",
        6.2,
        53.1,
        0,
        71.9,
        9.4,
        62.5
      ],
      [
        "C",
        0,
        25,
        3.1,
        43.8,
        0,
        34.4
      ],
      [
        "C",
        28.1,
        15.6,
        6.2,
        15.6,
        18.8,
        21.9
      ],
      [
        "C",
        50,
        0,
        37.5,
        9.4,
        40.6,
        0
      ],
      [
        "Z"
      ]
    ]
  },
  {
    "name": "pebble",
    "eye": [
      50,
      52
    ],
    "cmds": [
      [
        "M",
        15.6,
        28.1
      ],
      [
        "C",
        56.2,
        9.4,
        15.6,
        0,
        53.1,
        3.1
      ],
      [
        "C",
        93.8,
        34.4,
        71.9,
        0,
        100,
        6.2
      ],
      [
        "C",
        65.6,
        90.6,
        100,
        56.2,
        96.9,
        90.6
      ],
      [
        "C",
        12.5,
        71.9,
        46.9,
        100,
        15.6,
        93.8
      ],
      [
        "C",
        15.6,
        28.1,
        0,
        59.4,
        0,
        34.4
      ],
      [
        "Z"
      ]
    ]
  }
];
var SPACE_MARK = {
  "ansi6": "#22a99a",
  "ansi3": "#e3814f",
  "ansi4": "#5b8def",
  "ansi5": "#8b7cf6",
  "ansi2": "#3fae6a",
  "ansi1": "#d9649a"
};
var SPACE_KEYS = Object.keys(SPACE_MARK);
var GLANCES = [[-1, 0], [1, 0], [-0.7, -0.8], [0.7, -0.8], [-0.7, 0.8], [0.7, 0.8], [0, -1], [0, 1]];
var SHAPE_NAMES = SHAPES.map((s) => s.name);

// src/index.js
var VERSION = "1.0.0";
function hash(seed) {
  let h = 2166136261;
  const str = String(seed);
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let n = 0;
  return () => {
    let x = h + Math.imul(++n, 2654435769) | 0;
    x = Math.imul(x ^ x >>> 16, 2246822507);
    x = Math.imul(x ^ x >>> 13, 3266489909);
    return ((x ^ x >>> 16) >>> 0) / 4294967296;
  };
}
function shade(c, f) {
  return "#" + [1, 3, 5].map(
    (i) => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, "0")
  ).join("");
}
function toHsl(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function fromHsl(h, s, l) {
  h = (h % 360 + 360) % 360;
  s = Math.min(1, Math.max(0, s));
  l = Math.min(0.8, Math.max(0.25, l));
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}
function familyPalette(space, r1, r2, r3) {
  if (!space || space === "reference") return null;
  const base = space.startsWith("#") ? space : SPACE_MARK[space];
  if (!base || base.length !== 7) return null;
  const [h, s, l] = toHsl(base);
  const h1 = h + (r1 - 0.5) * 30, dl = (r2 - 0.5) * 0.14;
  return [fromHsl(h1, s, l + dl + 0.05), fromHsl(h1 + (r3 < 0.5 ? -1 : 1) * 24, s, l + dl - 0.1)];
}
function buildSvgPath(shape, rnd, { jitter = 0 } = {}) {
  const turn = (x, y) => {
    var _a;
    for (let r = 0; r < ((_a = shape.rot) != null ? _a : 0); r++) [x, y] = [100 - y, x];
    return [shape.flip ? 100 - x : x, y];
  };
  const j = (v) => (v + (rnd() - 0.5) * 2 * jitter).toFixed(1);
  const parts = [];
  for (const [c, ...n] of shape.cmds) {
    const p = [];
    for (let k = 0; k < n.length; k += 2) {
      const [tx, ty] = turn(n[k], n[k + 1]);
      p.push(j(tx), j(ty));
    }
    if (c === "M") parts.push(`M ${p[0]} ${p[1]}`);
    else if (c === "L") parts.push(`L ${p[0]} ${p[1]}`);
    else if (c === "Q") parts.push(`Q ${p[2]} ${p[3]}, ${p[0]} ${p[1]}`);
    else if (c === "C") parts.push(`C ${p[2]} ${p[3]}, ${p[4]} ${p[5]}, ${p[0]} ${p[1]}`);
    else parts.push("Z");
  }
  return parts.join(" ");
}
function deriveCreature(seed, options = {}) {
  var _a, _b;
  const { space: rawSpace = "reference", palette, shape: forcedShape, jitter = 0 } = options;
  const rnd = hash(seed);
  const picked = SHAPES[Math.floor(rnd() * SHAPES.length)];
  const shape = forcedShape != null ? (_a = SHAPES.find((s) => s.name === forcedShape)) != null ? _a : picked : picked;
  const [r1, r2, r3, r4] = [rnd(), rnd(), rnd(), rnd()];
  let space = rawSpace;
  if (space === "mixed") {
    space = rnd() < 1 / 3 ? "reference" : SPACE_KEYS[Math.floor(rnd() * SPACE_KEYS.length)];
  }
  const [c1, c2] = (_b = palette != null ? palette : familyPalette(space, r1, r2, r3)) != null ? _b : r4 < 0.08 ? PALETTES[PALETTES.length - 1] : PALETTES[Math.floor(r1 * (PALETTES.length - 1))];
  const angle = rnd() * 60 + 150;
  const path = buildSvgPath(shape, rnd, { jitter });
  const size = 100;
  const ew = Math.max(7, Math.round(size * 0.52));
  const eh = Math.round(ew * 1.1);
  const oval = rnd() < 0.5;
  const pw = Math.max(2, Math.round(ew * (oval ? 0.36 : 0.5)));
  const ph = Math.max(3, Math.round(oval ? eh * 0.68 : pw));
  const ex = size * shape.eye[0] / 100 - ew / 2 + (rnd() - 0.5) * (size * 0.14);
  const ey = size * shape.eye[1] / 100 - eh / 2;
  const mx = (ew - pw) / 2;
  const my = (eh - ph) / 2;
  rnd();
  rnd();
  const moonRight = rnd() < 0.6;
  const rad = (angle - 90) * Math.PI / 180;
  const gradient = {
    angle,
    x1: 50 - Math.cos(rad) * 50,
    y1: 50 - Math.sin(rad) * 50,
    x2: 50 + Math.cos(rad) * 50,
    y2: 50 + Math.sin(rad) * 50
  };
  return {
    seed: String(seed),
    shape,
    shapeName: shape.name,
    space,
    colors: [c1, c2],
    gradient,
    path,
    eye: {
      x: ex,
      y: ey,
      width: ew,
      height: eh,
      pupil: { x: mx, y: my, width: pw, height: ph },
      iris: {
        x: moonRight ? 0 : ew * 0.16,
        y: eh * 0.07,
        width: ew * 0.84,
        height: eh * 0.86
      },
      moonRight,
      oval
    }
  };
}
var uidCounter = 0;
function creatureSVG(seed, options = {}) {
  const { size = 32, id, ...deriveOpts } = options;
  const d = deriveCreature(seed, deriveOpts);
  const gradId = id != null ? id : `hc-${++uidCounter}`;
  const eye = d.eye;
  const eyeCx = eye.x + eye.width / 2;
  const eyeCy = eye.y + eye.height / 2;
  const irisCx = eye.x + eye.iris.x + eye.iris.width / 2;
  const irisCy = eye.y + eye.iris.y + eye.iris.height / 2;
  const pupilCx = eye.x + eye.pupil.x + eye.pupil.width / 2;
  const pupilCy = eye.y + eye.pupil.y + eye.pupil.height / 2;
  const f = (v) => v.toFixed(2);
  const sizeAttrs = size == null ? "" : ` width="${size}" height="${size}"`;
  return `<svg viewBox="0 0 100 100"${sizeAttrs} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="creature ${d.shapeName} (${d.seed})"><defs><linearGradient id="${gradId}" x1="${f(d.gradient.x1)}%" y1="${f(d.gradient.y1)}%" x2="${f(d.gradient.x2)}%" y2="${f(d.gradient.y2)}%"><stop offset="0%" stop-color="${d.colors[0]}"/><stop offset="100%" stop-color="${d.colors[1]}"/></linearGradient></defs><path d="${d.path}" fill="url(#${gradId})"/><ellipse cx="${f(eyeCx)}" cy="${f(eyeCy)}" rx="${f(eye.width / 2)}" ry="${f(eye.height / 2)}" fill="${shade(d.colors[1], 0.42)}"/><ellipse cx="${f(irisCx)}" cy="${f(irisCy)}" rx="${f(eye.iris.width / 2)}" ry="${f(eye.iris.height / 2)}" fill="#0e0e14"/><ellipse cx="${f(pupilCx)}" cy="${f(pupilCy)}" rx="${f(eye.pupil.width / 2)}" ry="${f(eye.pupil.height / 2)}" fill="#fff"/></svg>`;
}
function toDataURI(seed, options = {}) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(creatureSVG(seed, options))}`;
}
var BLINK_HEIGHT = 1.5;
function scaleEye(eye, size) {
  const s = size / 100;
  const px = (v) => Math.round(v * s);
  return {
    x: px(eye.x),
    y: px(eye.y),
    width: px(eye.width),
    height: px(eye.height),
    pupil: { x: px(eye.pupil.x), y: px(eye.pupil.y), width: px(eye.pupil.width), height: px(eye.pupil.height) },
    iris: { x: px(eye.iris.x), y: px(eye.iris.y), width: px(eye.iris.width), height: px(eye.iris.height) }
  };
}
function renderCreature(seed, options = {}) {
  const { size = 32, id, onSelect, ...deriveOpts } = options;
  if (typeof document === "undefined") throw new Error("renderCreature requires a DOM");
  const d = deriveCreature(seed, deriveOpts);
  const gradId = id != null ? id : `hc-${++uidCounter}`;
  const px = scaleEye(d.eye, size);
  const el = document.createElement(onSelect ? "button" : "div");
  el.type = onSelect ? "button" : void 0;
  el.className = "hash-critter";
  el.dataset.seed = d.seed;
  el.dataset.shape = d.shapeName;
  el.dataset.space = d.space;
  el.style.cssText = `position:relative;width:${size}px;height:${size}px;padding:0;border:0;background:none;`;
  if (onSelect) {
    el.title = `Click to copy: ${d.seed}`;
    el.addEventListener("click", () => onSelect(d.seed, el));
  }
  el.innerHTML = `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;overflow:visible" aria-hidden="true"><defs><linearGradient id="${gradId}" x1="${d.gradient.x1.toFixed(1)}%" y1="${d.gradient.y1.toFixed(1)}%" x2="${d.gradient.x2.toFixed(1)}%" y2="${d.gradient.y2.toFixed(1)}%"><stop offset="0%" stop-color="${d.colors[0]}"/><stop offset="100%" stop-color="${d.colors[1]}"/></linearGradient></defs><path d="${d.path}" fill="url(#${gradId})"/></svg>`;
  const eyeEl = document.createElement("div");
  eyeEl.className = "hc-eye";
  eyeEl.setAttribute("aria-hidden", "true");
  eyeEl.style.cssText = `position:absolute;pointer-events:none;overflow:hidden;border-radius:9999px;left:${px.x}px;top:${px.y}px;width:${px.width}px;height:${px.height}px;background:${shade(d.colors[1], 0.42)};transition:top 70ms ease-in,height 70ms ease-in;`;
  const irisEl = document.createElement("div");
  irisEl.className = "hc-iris";
  irisEl.style.cssText = `position:absolute;border-radius:9999px;background:#0e0e14;width:${px.iris.width}px;height:${px.iris.height}px;top:${px.iris.y}px;left:${px.iris.x}px;`;
  eyeEl.appendChild(irisEl);
  const pupilEl = document.createElement("div");
  pupilEl.className = "hc-pupil";
  pupilEl.style.cssText = `position:absolute;border-radius:9999px;background:#fff;width:${px.pupil.width}px;height:${px.pupil.height}px;left:${px.pupil.x}px;top:${px.pupil.y}px;transition:left 180ms ease-out,top 180ms ease-out;`;
  eyeEl.appendChild(pupilEl);
  el.appendChild(eyeEl);
  const handle = {
    seed: d.seed,
    descriptor: d,
    element: el,
    eyeEl,
    pupilEl,
    eye: px,
    pupil: px.pupil,
    hasGaze: false,
    reset() {
      this.hasGaze = false;
      eyeEl.style.top = `${px.y}px`;
      eyeEl.style.height = `${px.height}px`;
      pupilEl.style.left = `${px.pupil.x}px`;
      pupilEl.style.top = `${px.pupil.y}px`;
    }
  };
  el.hashCritter = handle;
  return el;
}
function toHandle(item) {
  var _a;
  if (!item) return null;
  return (_a = item.hashCritter) != null ? _a : item;
}
function createAnimator(handles, options = {}) {
  const { interval = 1500, paused = false, random = Math.random } = options;
  const list = (Array.isArray(handles) ? handles : [handles]).map(toHandle).filter(Boolean);
  let timer = null;
  let isPaused = paused;
  function tick() {
    const blinking = [];
    for (const c of list) {
      if (random() < 0.2) {
        blinking.push(c);
        c.eyeEl.style.top = `${c.eye.y + (c.eye.height - BLINK_HEIGHT) / 2}px`;
        c.eyeEl.style.height = `${BLINK_HEIGHT}px`;
      }
      if (random() < 0.15) {
        if (c.hasGaze && random() < 0.55) {
          c.hasGaze = false;
          c.pupilEl.style.left = `${c.pupil.x}px`;
          c.pupilEl.style.top = `${c.pupil.y}px`;
        } else {
          const [gx, gy] = GLANCES[Math.floor(random() * GLANCES.length)];
          c.hasGaze = true;
          c.pupilEl.style.left = `${c.pupil.x * (1 + 0.5 * gx)}px`;
          c.pupilEl.style.top = `${c.pupil.y * (1 + 0.5 * gy)}px`;
        }
      }
    }
    if (blinking.length) {
      setTimeout(() => {
        for (const c of blinking) {
          c.eyeEl.style.top = `${c.eye.y}px`;
          c.eyeEl.style.height = `${c.eye.height}px`;
        }
      }, 130);
    }
  }
  function start() {
    stop();
    if (isPaused) return;
    timer = setInterval(() => {
      if (!isPaused && (typeof document === "undefined" || !document.hidden)) tick();
    }, interval);
  }
  function stop() {
    if (timer != null) {
      clearInterval(timer);
      timer = null;
    }
  }
  return {
    start,
    stop,
    tick,
    pause() {
      isPaused = true;
    },
    resume() {
      isPaused = false;
      start();
    },
    get paused() {
      return isPaused;
    }
  };
}
function renderGallery(container, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!container) throw new Error("renderGallery requires a container element");
  const state = {
    count: (_a = options.count) != null ? _a : 64,
    size: (_b = options.size) != null ? _b : 32,
    space: (_c = options.space) != null ? _c : "mixed",
    animate: (_d = options.animate) != null ? _d : true,
    labels: (_e = options.labels) != null ? _e : false,
    seedPrefix: (_f = options.seedPrefix) != null ? _f : "agent",
    batch: (_g = options.batch) != null ? _g : 1,
    onSelect: options.onSelect,
    customSeeds: [...(_h = options.customSeeds) != null ? _h : []]
  };
  let animator = null;
  let creatures = [];
  function render() {
    if (animator) animator.stop();
    container.innerHTML = "";
    creatures = [];
    const seeds = [
      ...state.customSeeds.map((address) => ({ address, space: state.space === "mixed" ? "reference" : state.space })),
      ...Array.from({ length: state.count }, (_, i) => ({
        address: `${state.seedPrefix}-${state.batch}-${i.toString(16).padStart(3, "0")}`,
        space: state.space === "mixed" ? i % 3 === 0 ? "reference" : SPACE_KEYS[i % SPACE_KEYS.length] : state.space
      }))
    ];
    const frag = document.createDocumentFragment();
    for (const { address, space } of seeds) {
      const el = renderCreature(address, {
        size: state.size,
        space,
        onSelect: state.onSelect
      });
      if (state.labels) {
        const meta = document.createElement("div");
        meta.className = "hash-critter-meta";
        meta.textContent = `${address} \xB7 ${el.dataset.shape} \xB7 ${el.dataset.space}`;
        meta.style.cssText = "font:10px/1.4 ui-monospace,monospace;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%";
        const wrap = document.createElement("div");
        wrap.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0";
        wrap.appendChild(el);
        wrap.appendChild(meta);
        frag.appendChild(wrap);
      } else {
        frag.appendChild(el);
      }
      creatures.push(el);
    }
    container.appendChild(frag);
    if (state.animate && creatures.length) {
      animator = createAnimator(creatures);
      animator.start();
    }
  }
  render();
  return {
    render,
    rerender: render,
    update(patch = {}) {
      Object.assign(state, patch);
      render();
    },
    setSize(size) {
      state.size = size;
      render();
    },
    setCount(count) {
      state.count = count;
      render();
    },
    setSpace(space) {
      state.space = space;
      render();
    },
    reseed() {
      state.batch++;
      render();
    },
    pause() {
      animator == null ? void 0 : animator.pause();
    },
    resume() {
      animator == null ? void 0 : animator.resume();
    },
    stop() {
      animator == null ? void 0 : animator.stop();
    },
    prepend(seed) {
      state.customSeeds.unshift(String(seed));
      render();
    },
    get creatures() {
      return creatures;
    },
    get state() {
      return { ...state };
    },
    destroy() {
      animator == null ? void 0 : animator.stop();
      container.innerHTML = "";
      creatures = [];
    }
  };
}
