export const BLUEPRINTS = [
  {
    id: 1,
    title: "Geometric Wall Shelf",
    materials: "Cardboard, Tape, Paint",
    description: "Turn old cardboard into a geometric shelf for lightweight decor pieces.",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    headerBg: "#cfe7d8",
    category: "Home Decor",
    difficulty: "Easy",
    time: "2 hrs",
    builds: 42,
    materialItems: ["Corrugated cardboard", "Strong tape", "Acrylic paint", "Ruler"],
    steps: [
      {
        title: "Measure and cut panels",
        description: "Cut equal cardboard pieces for vertical dividers and shelf bases.",
        image: "https://images.unsplash.com/photo-1582582494700-1f77f3f2f31c?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Build frame modules",
        description: "Tape each module and reinforce corners with extra folded strips.",
        image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Join and paint",
        description: "Assemble modules into one structure and paint two coats.",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    tips: ["Double-layer base shelves for strength", "Seal with clear coat for durability"]
  },
  {
    id: 2,
    title: "Vertical Herb Garden",
    materials: "Plastic Bottles, Soil",
    description: "Reuse bottles to create a compact wall garden for herbs and greens.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
    headerBg: "#d8eee3",
    category: "Gardening",
    difficulty: "Medium",
    time: "4 hrs",
    builds: 89,
    materialItems: ["Plastic bottles", "Potting soil", "Seeds", "Twine"],
    steps: [
      {
        title: "Prepare bottle planters",
        description: "Clean bottles, cut windows, and punch drainage holes.",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Mount rows",
        description: "Thread twine through each planter and hang in vertical rows.",
        image: "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Fill and plant",
        description: "Add soil, seeds, and water from top to let moisture flow down.",
        image: "https://images.unsplash.com/photo-1463123081488-789f998ac9c4?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    tips: ["Place in direct morning light", "Use mint in separate container"]
  },
  {
    id: 3,
    title: "Patchwork Tote Bag",
    materials: "Old Denim, Thread",
    description: "Stitch old denim into a durable patchwork tote for daily use.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    headerBg: "#dfe8f2",
    category: "Textile",
    difficulty: "Easy",
    time: "3 hrs",
    builds: 31,
    materialItems: ["Old denim", "Heavy thread", "Scissors", "Pins"],
    steps: [
      {
        title: "Cut equal denim pieces",
        description: "Cut squares from old jeans and arrange by tone.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Sew front and back panels",
        description: "Join patches into two panels and reinforce edges.",
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Attach straps",
        description: "Sew long handles and top-stitch bag opening for durability.",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    tips: ["Use a denim needle if available", "Add inner pocket from leftover fabric"]
  },
  {
    id: 4,
    title: "Tin Can Lantern Set",
    materials: "Tin Cans, Wire, Paint",
    description: "Create hanging lanterns from cleaned tin cans with punched patterns.",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
    headerBg: "#f5e5d8",
    category: "Lighting",
    difficulty: "Hard",
    time: "5 hrs",
    builds: 23,
    materialItems: ["Tin cans", "Nail", "Hammer", "Wire"],
    steps: [
      {
        title: "Freeze and mark",
        description: "Fill cans with water and freeze before punching patterns.",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Punch design",
        description: "Hammer small holes along your sketched guide.",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
      },
      {
        title: "Paint and hang",
        description: "Spray paint exterior, add wire handle, and insert tea light.",
        image: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=1200&q=80"
      }
    ],
    tips: ["Sand sharp rims before use", "Use LED tea lights for safety"]
  }
];

export const FEATURED_BLUEPRINTS = BLUEPRINTS.slice(0, 3);

export const RECENT_POSTS = [
  {
    id: 101,
    author: "Maya R.",
    project: "Wall Shelf from Delivery Boxes",
    likes: 84,
    afterImg: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    author: "Carlos T.",
    project: "Bottle Herb Wall",
    likes: 212,
    afterImg: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    author: "Priya S.",
    project: "Denim Tote Build",
    likes: 57,
    afterImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    author: "Jordan K.",
    project: "Desk Terrarium",
    likes: 143,
    afterImg: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80"
  }
];

export const GALLERY_POSTS = [
  {
    id: 201,
    user: "Maya R.",
    avatar: "MR",
    avatarBg: "#d8f3dc",
    blueprint: "Geometric Wall Shelf",
    category: "Home Decor",
    afterImg: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
    caption: "Built this shelf from shipping boxes and matte paint. Super light and sturdy.",
    likes: 84,
    ecoPoints: 120,
    verified: true,
    note: "Weekend build using zero new materials.",
    galleryImages: [
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 202,
    user: "Carlos T.",
    avatar: "CT",
    avatarBg: "#dbeafe",
    blueprint: "Vertical Herb Garden",
    category: "Gardening",
    afterImg: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
    caption: "Bottle garden outside my kitchen window. Basil and mint are growing fast.",
    likes: 212,
    ecoPoints: 180,
    verified: false,
    note: "Cut, mounted, and planted in one afternoon.",
    galleryImages: [
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 203,
    user: "Priya S.",
    avatar: "PS",
    avatarBg: "#ede9fe",
    blueprint: "Patchwork Tote Bag",
    category: "Textile",
    afterImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    caption: "Patchwork tote from old jeans. Added a hidden inner pocket for keys.",
    likes: 57,
    ecoPoints: 95,
    verified: true,
    note: "Great beginner sewing project.",
    galleryImages: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 204,
    user: "Jordan K.",
    avatar: "JK",
    avatarBg: "#ffe4e6",
    blueprint: "Tin Can Lantern Set",
    category: "Lighting",
    afterImg: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
    caption: "Lantern trio with punched star pattern. Looks amazing on the balcony.",
    likes: 143,
    ecoPoints: 160,
    verified: false,
    note: "Used LED tea lights for safety.",
    galleryImages: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];
