export type Product = {
  name: string;
  category: string;
  department: string;
  brand: string;
  price: number;
  inStock: boolean;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  variants?: { name: string; options: string[] }[];
  specifications?: { label: string; value: string }[];
  gallery?: string[];
};

export type ProductVariantSelections = Record<string, string>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export const products: Product[] = [
  {
    name: "EMEET GeniusCall HS50 Headset",
    category: "Office Audio",
    department: "Office Equipment",
    brand: "EMEET",
    price: 4500,
    inStock: true,
    image: "/Best%20Selling/1761472044-EMEET_GeniusCall_HS50__1_.webp",
    imageAlt: "EMEET GeniusCall HS50 over-ear headset",
    description:
      "A wired headset for office calls and meetings, featuring a noise-cancelling microphone and USB-A or USB-C connectivity.",
    features: [
      "Wired on-ear headset",
      "Noise-cancelling microphone",
      "USB-A and USB-C connections",
      "Inline volume and mute controls",
    ],
    variants: [{ name: "Connection", options: ["USB-A", "USB-C"] }],
    specifications: [
      { label: "Type", value: "Wired on-ear headset" },
      { label: "Microphone", value: "Noise-cancelling microphone" },
      { label: "Connections", value: "USB-A and USB-C" },
      { label: "Weight", value: "126 g" },
    ],
    gallery: [
      "/Best%20Selling/emeet-geniuscall-hs50-additional-1.png",
      "/Best%20Selling/emeet-geniuscall-hs50-additional-2.png",
      "/Best%20Selling/emeet-geniuscall-hs50-additional-3.png",
    ],
  },
  {
    name: "PULWTOP Laptop Docking Station",
    category: "Laptop Accessories",
    department: "Personal Computer",
    brand: "PULWTOP",
    price: 16500,
    inStock: true,
    image: "/Best%20Selling/1780727873-PULWTOP_Laptop_Docking_Station.jpg",
    imageAlt: "PULWTOP laptop docking station",
    description:
      "A PULWTOP docking station designed to expand the connectivity options of a laptop.",
    features: ["Laptop docking station", "Computer accessory"],
    gallery: [
      "/new%20arrivals/pultop-laptop-docking-station-additional-1.png",
      "/new%20arrivals/pultop-laptop-docking-station-additional-2.png",
      "/new%20arrivals/pultop-laptop-docking-station-additional-3.png",
    ],
  },
  {
    name: "DG08 Bone Conduction Headphones",
    category: "Audio",
    department: "Gadget & Entertainment",
    brand: "PARAMITA",
    price: 3500,
    inStock: true,
    image:
      "/Best%20Selling/DG08-Bone-Conduction-Headphones-BT5.3-Wireless-Earphones-IPX6-with-Mic.webp",
    imageAlt: "DG08 wireless bone conduction headphones",
    description:
      "Wireless bone-conduction headphones with Bluetooth 5.3, an IPX6 rating, and a built-in microphone.",
    features: [
      "Bone-conduction design",
      "Bluetooth 5.3",
      "IPX6 water-resistance rating",
      "Built-in microphone",
    ],
    specifications: [
      { label: "Type", value: "Wireless bone-conduction headphones" },
      { label: "Bluetooth", value: "Version 5.3" },
      { label: "Water resistance", value: "IPX6" },
      { label: "Microphone", value: "Built-in" },
    ],
    gallery: [
      "/Best%20Selling/dg08-bone-conduction-headphones-additional-1.png",
      "/Best%20Selling/dg08-bone-conduction-headphones-additional-2.png",
    ],
  },
  {
    name: "Dell EMC PowerEdge T440 Tower Server",
    category: "Server & Networking",
    department: "Server & Network",
    brand: "Dell",
    price: 185000,
    inStock: true,
    image: "/Best%20Selling/Dell-EMC-PowerEdge-T440-Tower-Server.webp",
    imageAlt: "Dell EMC PowerEdge T440 tower server",
    description:
      "A Dell EMC PowerEdge T440 tower server listed for server and networking use.",
    features: ["Tower server", "Dell EMC PowerEdge T440 series"],
    gallery: [
      "/Best%20Selling/dell-emc-poweredge-t440-additional-1.png",
      "/Best%20Selling/dell-emc-poweredge-t440-additional-2.png",
    ],
  },
  {
    name: "Digital Display Mini Handheld Fan",
    category: "Gadgets",
    department: "Gadget & Entertainment",
    brand: "Other",
    price: 1650,
    inStock: true,
    image:
      "/Best%20Selling/Digital-Display-USB-Rechargeable-High-Speed-Mini-Hand-Held-Foldable-Cooling-Fan-3.jpg",
    imageAlt: "Digital display rechargeable handheld fan",
    description:
      "A USB-rechargeable, foldable mini handheld fan with a digital display.",
    features: [
      "USB rechargeable",
      "Digital display",
      "Foldable handheld design",
    ],
    gallery: [
      "/Best%20Selling/digital-display-mini-handheld-fan-additional-1.png",
      "/Best%20Selling/digital-display-mini-handheld-fan-additional-2.png",
      "/Best%20Selling/digital-display-mini-handheld-fan-additional-3.png",
    ],
  },
  {
    name: "Inbertec Noise-Cancelling Headset",
    category: "Office Audio",
    department: "Office Equipment",
    brand: "Inbertec",
    price: 4900,
    inStock: true,
    image:
      "/Best%20Selling/Inbertec-Standard-Noise-Cancelling-USB-3.5mm-Head-Phone-for-office-Home-Duo-C10DJU-3.webp",
    imageAlt: "Inbertec noise-cancelling office headset",
    description:
      "A noise-cancelling headset with USB and 3.5 mm connections for office or home use.",
    features: [
      "Noise-cancelling headset",
      "USB connection",
      "3.5 mm connection",
      "For office or home use",
    ],
    gallery: [
      "/new%20arrivals/inbertec-noise-cancelling-headset-additional-1.png",
      "/new%20arrivals/inbertec-noise-cancelling-headset-additional-2.png",
    ],
  },
  {
    name: "IHomey 3-in-1 Tower Fan and Air Purifier",
    category: "Home Appliances",
    department: "Smart Home & Office Solution",
    brand: "IHomey",
    price: 32000,
    inStock: true,
    image:
      "/Best%20Selling/1748858457-IHomey_3_In_1_Cold_And_Hot_Bladeless_Electric_Tower_Fan_With_Air_Purifier_AM-046__1_.jpg",
    imageAlt: "IHomey 3-in-1 bladeless tower fan and air purifier",
    description:
      "An IHomey 3-in-1 cold and hot bladeless tower fan with an air purifier.",
    features: ["Cold and hot fan", "Bladeless design", "Air purifier"],
    gallery: [
      "/Best%20Selling/1748858468-IHomey_3_In_1_Cold_And_Hot_Bladeless_Electric_Tower_Fan_With_Air_Purifier_AM-046__2_.jpg",
    ],
  },
  {
    name: "UTIM USB Flash Drive",
    category: "Storage",
    department: "PC Component",
    brand: "UTIM",
    price: 450,
    inStock: true,
    image: "/Best%20Selling/utim-pendrive-1.png",
    imageAlt: "UTIM USB flash drive",
    description: "A UTIM USB flash drive for portable file storage.",
    features: ["USB flash drive", "Portable file storage"],
    gallery: [
      "/Best%20Selling/utim-pen-drive-additional-1.png",
      "/Best%20Selling/utim-pen-drive-additional-2.png",
      "/Best%20Selling/utim-pen-drive-additional-3.png",
    ],
  },
  {
    name: "Laptop RAM",
    category: "Computer Components",
    department: "PC Component",
    brand: "UTIM",
    price: 2800,
    inStock: true,
    image: "/Best%20Selling/1750657270-laptop_ram.jpg",
    imageAlt: "Laptop memory module",
    description: "A memory module intended for compatible laptop systems.",
    features: ["Laptop memory module", "Check device compatibility before purchase"],
    gallery: [
      "/Best%20Selling/laptop-ram-additional-1.png",
      "/Best%20Selling/laptop-ram-additional-2.png",
    ],
  },
  {
    name: "EMEET OfficeCore M0 Plus Speakerphone",
    category: "Office Audio",
    department: "Office Equipment",
    brand: "EMEET",
    price: 17500,
    inStock: true,
    image: "/new%20arrivals/1761112927-EMEET_OfficeCore_M0_Plus__1_.webp",
    imageAlt: "EMEET OfficeCore M0 Plus conference speakerphone",
    description:
      "A portable conference speakerphone for meetings, with USB-C and Bluetooth connectivity and a four-microphone array.",
    features: [
      "Four-microphone array with 360-degree pickup",
      "USB-C and Bluetooth connections",
      "Noise and echo reduction",
      "2600 mAh battery",
    ],
    specifications: [
      { label: "Microphone array", value: "Four omnidirectional microphones" },
      { label: "Voice pickup", value: "360 degrees; up to 9.8 ft" },
      { label: "Connections", value: "USB-C and Bluetooth" },
      { label: "Battery", value: "2600 mAh" },
      { label: "Weight", value: "250 g" },
    ],
    gallery: [
      "/new%20arrivals/emeet-officecore-m0-plus-additional-1.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-2.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-3.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-4.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-5.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-6.png",
      "/new%20arrivals/emeet-officecore-m0-plus-additional-7.png",
    ],
  },
  {
    name: "EMEET SmartCam S600L",
    category: "Smart Home",
    department: "Smart Home & Office Solution",
    brand: "EMEET",
    price: 12500,
    inStock: true,
    image: "/new%20arrivals/1775551343-EMEET_SmartCam_S600L__1_.webp",
    imageAlt: "EMEET SmartCam S600L camera",
    description:
      "A 4K webcam with an integrated ring light, autofocus, and a built-in privacy shutter.",
    features: [
      "4K at 30 fps and 1080p at 60 fps",
      "1/2-inch CMOS sensor",
      "73-degree field of view with PDAF autofocus",
      "Integrated ring light",
      "Two microphones and privacy shutter",
    ],
    specifications: [
      { label: "Image sensor", value: "1/2-inch CMOS" },
      { label: "Maximum video", value: "3840 x 2160 at 30 fps" },
      { label: "Field of view", value: "73 degrees" },
      { label: "Focus", value: "PDAF autofocus" },
      { label: "Microphones", value: "Two built-in microphones" },
      { label: "Connection", value: "USB-C" },
    ],
    gallery: [
      "/new%20arrivals/emeet-smartcam-s600l-additional-1.png",
      "/new%20arrivals/emeet-smartcam-s600l-additional-2.png",
      "/new%20arrivals/emeet-smartcam-s600l-additional-3.png",
      "/new%20arrivals/emeet-smartcam-s600l-additional-4.png",
    ],
  },
  {
    name: "EMEET R2 Webcam",
    category: "Webcams",
    department: "Office Equipment",
    brand: "EMEET",
    price: 8500,
    inStock: true,
    image: "/new%20arrivals/1785131043-r2_front.webp",
    imageAlt: "EMEET R2 webcam",
    description: "An EMEET R2 webcam for video meetings and conferencing.",
    features: ["Video conferencing webcam", "EMEET R2"],
    gallery: [
      "/new%20arrivals/emeet-r2-webcam-additional-1.png",
      "/new%20arrivals/emeet-r2-webcam-additional-2.png",
    ],
  },
  {
    name: "EMEET PIXY Wireless Camera",
    category: "Cameras",
    department: "Security System",
    brand: "EMEET",
    price: 34500,
    inStock: true,
    image: "/new%20arrivals/1785213484-EMEET_PIXY_Wireless_2.webp",
    imageAlt: "EMEET PIXY wireless camera",
    description: "A wireless camera in the EMEET PIXY product line.",
    features: ["Wireless camera", "EMEET PIXY series"],
    gallery: [
      "/new%20arrivals/emeet-pixy-wireless-2-additional-1.png",
      "/new%20arrivals/emeet-pixy-wireless-2-additional-2.png",
      "/new%20arrivals/emeet-pixy-wireless-2-additional-3.png",
    ],
  },
  {
    name: "EMEET UB200T Headset",
    category: "Office Audio",
    department: "Office Equipment",
    brand: "EMEET",
    price: 3500,
    inStock: true,
    image: "/new%20arrivals/1789362811-UB200T.jpg",
    imageAlt: "EMEET UB200T headset",
    description: "An EMEET headset for office audio and calls.",
    features: ["Office headset", "EMEET UB200T"],
    gallery: [
      "/new%20arrivals/emeet-ub200t-headset-additional-1.png",
      "/new%20arrivals/emeet-ub200t-headset-additional-2.png",
    ],
  },
  {
    name: "120W 5-Port Fast Charger",
    category: "Charging",
    department: "Gadget & Entertainment",
    brand: "Other",
    price: 3200,
    inStock: true,
    image:
      "/new%20arrivals/1758603389-120W_Fast_Charger_5_Ports__3PD_Type_C_and_2_USB___1_.jpg",
    imageAlt: "120 watt five-port fast charger",
    description:
      "A 120W fast charger with three USB-C PD ports and two USB-A ports.",
    features: [
      "120W charging",
      "Three USB-C PD ports",
      "Two USB-A ports",
    ],
    specifications: [
      { label: "Maximum output", value: "120W" },
      { label: "Ports", value: "3 USB-C PD and 2 USB-A" },
    ],
    gallery: [
      "/new%20arrivals/120w-5-port-fast-charger-additional-1.png",
      "/new%20arrivals/120w-5-port-fast-charger-additional-2.png",
    ],
  },
  {
    name: "Bluetooth Smart Glasses",
    category: "Wearable Tech",
    department: "Gadget & Entertainment",
    brand: "Other",
    price: 9500,
    inStock: false,
    image:
      "/new%20arrivals/Anti-Blue-Light-Multi-Function-Intelligent-for-Bluetooth-Glasses-Voice-Call-Music-Listening-1.jpg",
    imageAlt: "Bluetooth smart glasses",
    description:
      "Bluetooth glasses for voice calls and music listening, with anti-blue-light lenses.",
    features: [
      "Bluetooth voice calls",
      "Music listening",
      "Anti-blue-light lenses",
    ],
    gallery: [
      "/new%20arrivals/bluetooth-smart-glasses-additional-1.png",
      "/new%20arrivals/bluetooth-smart-glasses-additional-2.png",
      "/new%20arrivals/bluetooth-smart-glasses-additional-3.png",
    ],
  },
  {
    name: "KALOBEE GW13 PRO Smart Watch",
    category: "Wearable Tech",
    department: "Gadget & Entertainment",
    brand: "KALOBEE",
    price: 5500,
    inStock: false,
    image:
      "/Featured%20categories/1782285656-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__1_.jpeg",
    imageAlt: "KALOBEE GW13 PRO smartwatch",
    description:
      "A KALOBEE smartwatch with Bluetooth calling and fitness-tracking features.",
    features: ["Bluetooth calling", "Fitness tracking", "Smartwatch"],
    gallery: [
      "/Featured%20categories/1782285671-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__5_.jpeg",
      "/Featured%20categories/1782285698-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__3_.jpeg",
      "/Featured%20categories/1782285711-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__2_.jpeg",
      "/Featured%20categories/1782285723-Kalobee_GW13_PRO_Smart_Watch_with_Bluetooth_Calling___Fitness_Tracker__1_.jpg",
    ],
  },
  {
    name: "KSTAR 650VA Offline UPS",
    category: "UPS & Power Backup",
    department: "UPS & Power Backup",
    brand: "KSTAR",
    price: 5000,
    inStock: false,
    image: "/category-products/ups/kstar-650va-offline.png",
    imageAlt: "KSTAR 650VA offline UPS",
    description: "A KSTAR 650VA offline UPS for backup power.",
    features: ["650VA capacity", "Offline UPS"],
    specifications: [
      { label: "Capacity", value: "650VA" },
      { label: "Type", value: "Offline UPS" },
    ],
    gallery: [
      "/category-products/ups/kstar-650va-offline-additional-1.png",
      "/category-products/ups/kstar-650va-offline-additional-2.png",
    ],
  },
  {
    name: "PROLINK 650VA Offline UPS",
    category: "UPS & Power Backup",
    department: "UPS & Power Backup",
    brand: "PROLINK",
    price: 5500,
    inStock: false,
    image: "/category-products/ups/prolink-650va-offline.png",
    imageAlt: "PROLINK 650VA offline UPS",
    description:
      "A PROLINK 650VA offline UPS with a 450W load capacity, 12V 8.2Ah battery, and approximately 5–15 minutes of backup time for one PC and monitor.",
    features: [
      "650VA offline UPS",
      "450W load capacity",
      "12V 8.2Ah battery",
      "Approximately 5–15 minutes backup time",
    ],
    specifications: [
      { label: "Model", value: "PROLINK 650VA" },
      { label: "Type", value: "Offline UPS" },
      { label: "Capacity", value: "650VA" },
      { label: "Load capacity", value: "450W" },
      { label: "Transfer rate", value: "2ms typical" },
      { label: "LED display", value: "No" },
      { label: "Battery", value: "1 x 12V 8.2Ah" },
      { label: "Backup time", value: "Approx. 5–15 minutes (1 PC and 1 monitor)" },
      { label: "Body material", value: "Plastic" },
      { label: "Warranty", value: "1 year" },
    ],
    gallery: [
      "/category-products/ups/prolink-650va-offline-additional-1.png",
      "/category-products/ups/prolink-650va-offline-additional-2.png",
      "/category-products/ups/prolink-650va-offline-additional-3.png",
    ],
  },
  {
    name: "ESET Internet Security for 3 Users",
    category: "Software",
    department: "Software",
    brand: "ESET",
    price: 2800,
    inStock: false,
    image: "/category-products/software/eset-internet-security-3-users.png",
    imageAlt: "ESET Internet Security for three users",
    description:
      "An ESET Internet Security license for three users, valid for one year.",
    features: [
      "Internet security software",
      "Three-user license",
      "One-year term",
    ],
    specifications: [
      { label: "License type", value: "Internet security software" },
      { label: "Users", value: "3" },
      { label: "Term", value: "1 year" },
    ],
    gallery: [
      "/category-products/software/eset-internet-security-3-users-additional-1.png",
    ],
  },
];

export function getProductSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getProductBySlug(slug: string) {
  return products.find((product) => getProductSlug(product.name) === slug);
}

export function getProductVariantSelections(
  product: Product,
  selections?: unknown,
): ProductVariantSelections | null {
  const variants = product.variants ?? [];
  if (selections === undefined) {
    return Object.fromEntries(
      variants.map((variant) => [variant.name, variant.options[0]]),
    );
  }
  if (!isRecord(selections)) return null;

  const requested = selections;
  if (Object.keys(requested).length !== variants.length) return null;

  const selected: ProductVariantSelections = {};
  for (const variant of variants) {
    const value = requested[variant.name];
    if (typeof value !== "string" || !variant.options.includes(value)) {
      return null;
    }
    selected[variant.name] = value;
  }

  return selected;
}
