export interface Product {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  brand: string;
  price: number;
  oldPrice: number;
  discount: number;
  rating: number;
  emi: string;
  warranty: string;
  image: string;
  stock: number;
  description: string;
  specs: Record<string, string>;
  features: string[];
}

export const INITIAL_PRODUCTS: Product[] = [
  // 📱 Mobile Phones
  {
    id: "mob-1",
    name: "AeroPhone X1 Titanium",
    category: "mobile",
    categoryName: "📱 Mobile Phones",
    brand: "Aero",
    price: 124999,
    oldPrice: 139999,
    discount: 11,
    rating: 4.9,
    emi: "From ₹5,999/mo",
    warranty: "2 Years Brand Warranty",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=600",
    stock: 14,
    description: "The ultimate flagship smartphone engineered with aerospace-grade brushed titanium, featuring a holographic LTPO display and our fastest neural AI chip.",
    specs: {
      "Processor": "Aero-Neural X5 (3nm)",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB UFS 4.1",
      "Display": "6.82\" Holographic Super Retina QHD+",
      "Camera": "108MP Periscope + 48MP Wide + 16MP Zoom",
      "Battery": "5200mAh with 120W SuperCharge"
    },
    features: ["Brushed Titanium frame", "Holographic Dynamic Island", "100x Space Zoom", "Under-display front scanner"]
  },
  {
    id: "mob-2",
    name: "Nova S24 Pro",
    category: "mobile",
    categoryName: "📱 Mobile Phones",
    brand: "Nova",
    price: 79999,
    oldPrice: 89999,
    discount: 11,
    rating: 4.7,
    emi: "From ₹3,899/mo",
    warranty: "1 Year Brand Warranty",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600",
    stock: 25,
    description: "A gorgeous luxury device designed for mobile photographers. Capture midnight landscapes with the ultra-sensitive night vision sensor.",
    specs: {
      "Processor": "Snapdragon 8 Gen 4",
      "RAM": "12GB",
      "Storage": "256GB Dual-Stream",
      "Display": "6.7\" AMOLED 144Hz",
      "Camera": "200MP Main Crystal + 12MP UltraWide",
      "Battery": "5000mAh with Smart Cooling"
    },
    features: ["Aesthetic Glass Back", "Liquid Vapor Cooling Chamber", "Pixel-Perfect Night Mode"]
  },

  // 💻 Laptops
  {
    id: "lap-1",
    name: "Voltgrid CarbonBook 14",
    category: "laptop",
    categoryName: "💻 Laptops",
    brand: "Voltgrid",
    price: 94999,
    oldPrice: 119999,
    discount: 21,
    rating: 4.8,
    emi: "From ₹4,599/mo",
    warranty: "3 Years Comprehensive Onsite Warranty",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
    stock: 8,
    description: "Ultra-thin carbon fiber ultrabook weighing only 980g, engineered for high-performance students and executives who refuse to compromise.",
    specs: {
      "Processor": "Intel Core Ultra 7 155H",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB PCIe Gen4 SSD",
      "Display": "14.2\" 3K OLED InfiniteTouch 120Hz",
      "Graphics": "Intel Arc Xe Graphics",
      "Weight": "0.98 kg"
    },
    features: ["Carbon Fiber Chasis", "Zero-Bezel Touch Display", "Silent-Vane Duel Cooling Fan", "Up to 18 hrs battery life"]
  },
  {
    id: "lap-2",
    name: "Raider Nitro 16 Gaming Laptop",
    category: "laptop",
    categoryName: "💻 Laptops",
    brand: "Raider",
    price: 139999,
    oldPrice: 169999,
    discount: 18,
    rating: 4.9,
    emi: "From ₹6,799/mo",
    warranty: "2 Years Accidental Damage Protection",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600",
    stock: 5,
    description: "A cyber-aesthetic absolute powerhouse for competitive gamers and high-end video editors, featuring dual liquid-metal cooling pads.",
    specs: {
      "Processor": "AMD Ryzen 9 8945HS",
      "RAM": "32GB DDR5 Dual-Channel",
      "Storage": "2TB NVMe SSD",
      "Display": "16.1\" QHD+ 240Hz IPS-Level",
      "Graphics": "NVIDIA RTX 4080 (16GB GDDR6)",
      "Battery": "99Wh Flight-Safe"
    },
    features: ["AuraSync RGB per-key mechanical keyboard", "Liquid Metal liquid cooling", "AI Framerate Booster"]
  },

  // 🎧 Earbuds & Audio
  {
    id: "aud-1",
    name: "Vox Sonic Pro ANC Earbuds",
    category: "audio",
    categoryName: "🎧 Earbuds & Audio",
    brand: "Vox",
    price: 9999,
    oldPrice: 14999,
    discount: 33,
    rating: 4.6,
    emi: "From ₹499/mo",
    warranty: "1 Year Replacement Warranty",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600",
    stock: 45,
    description: "Next-gen immersive acoustics with Adaptive active noise cancellation up to 48dB. Features dynamic head-tracking spatial audio.",
    specs: {
      "Drivers": "11mm Custom Dual Balanced Armature",
      "Latency": "35ms Ultra-Low Gaming Mode",
      "Battery Life": "45 Hours Total with Wireless Case",
      "ANC Level": "48dB Intelligent Auto-Adapt",
      "Waterproof": "IPX7 Hydro-Shield"
    },
    features: ["Dual Chamber audio design", "Spatial Acoustics with Motion Sensors", "Touch Slide Volume Slider"]
  },
  {
    id: "aud-2",
    name: "Onyx SoundStage 300 Speaker",
    category: "audio",
    categoryName: "🎧 Earbuds & Audio",
    brand: "Onyx",
    price: 24999,
    oldPrice: 34999,
    discount: 28,
    rating: 4.8,
    emi: "From ₹1,199/mo",
    warranty: "1 Year Brand Warranty",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600",
    stock: 12,
    description: "Audiophile-grade home speaker that projects rich sound in 360 degrees, filling Guwahati's largest halls with high-fidelity acoustic bass.",
    specs: {
      "Output power": "120W RMS Triple Amp",
      "Connectivity": "Wi-Fi 6, Bluetooth 5.4, eARC, Optical",
      "Voice Assistant": "Alexa, Google Assistant, Voltgrid AI Sync",
      "Crossover": "Active Digital DSP Core"
    },
    features: ["Metallic mesh minimalist design", "Adaptive Room acoustics auto-tuning", "Dynamic copper subwoofers"]
  },

  // ⌚ Smart Watches
  {
    id: "wat-1",
    name: "Chronos Watch Ultra Pro",
    category: "watch",
    categoryName: "⌚ Smart Watches",
    brand: "Voltgrid",
    price: 29999,
    oldPrice: 39999,
    discount: 25,
    rating: 4.9,
    emi: "From ₹1,499/mo",
    warranty: "2 Years Brand Assistance",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600",
    stock: 22,
    description: "Engineered for rugged explorers. Features a bulletproof sapphire dial, titanium casing, and highly accurate dual-frequency multi-satellite GPS.",
    specs: {
      "Chassis": "49mm Grade 5 Titanium",
      "Display": "2.12\" Always-On Retina AMOLED (3000 nits)",
      "Battery": "Up to 7 Days Peak / 30 Days Eco Mode",
      "Sensors": "Heart Rate, Blood Oxygen SpO2, ECG, Altitude & Depthmeter",
      "Water Resistance": "100m MIL-STD 810H"
    },
    features: ["Sapphire Crystal Dial Shield", "Dual-Band GPS Navigation MAPS", "Action Customizable orange button"]
  },

  // 📺 TVs
  {
    id: "tv-1",
    name: "Aero View 55\" Matte QLED 4K",
    category: "tv",
    categoryName: "📺 TVs",
    brand: "Aero",
    price: 54999,
    oldPrice: 79999,
    discount: 31,
    rating: 4.7,
    emi: "From ₹2,699/mo",
    warranty: "3 Years Panel + Board Warranty",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600",
    stock: 9,
    description: "Sleek matte finish display that eliminates reflections. Experience stunning visual depth with Dolby Vision IQ and 120Hz high refresh gaming mode.",
    specs: {
      "Display Technology": "Matte QLED Quantum Dot",
      "Resolution": "Real 4K Ultra HD (3840 x 2160)",
      "Sound": "60W Dolby Atmos Cinematic 4.2 Setup",
      "Smart OS": "Google TV with built-in Chromecast",
      "HDMI Ports": "4x HDMI 2.1 (eARC, VRR, ALLM)"
    },
    features: ["Pure Reflections Shield", "Premium slim metallic bezel-less borders", "Voltgrid Smart Hub dashboard"]
  },

  // ❄️ Refrigerators
  {
    id: "ref-1",
    name: "IceVault Smart Dual-Door Refrigerator",
    category: "refrigerator",
    categoryName: "❄️ Refrigerators",
    brand: "Nova",
    price: 45999,
    oldPrice: 59999,
    discount: 23,
    rating: 4.8,
    emi: "From ₹2,199/mo",
    warranty: "10 Years Digital Inverter Compressor Warranty",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600",
    stock: 7,
    description: "Premium French-door refrigerator with a smart touchscreen command center. Plan recipes, play music, and inspect contents from your phone.",
    specs: {
      "Capacity": "480 Litres Multi-Load",
      "Energy Rating": "5 Star High-Efficiency Rating",
      "Compressor": "Smart Pulse Inverter",
      "Cooling": "Twin-Cooling Multi-Flow Plus Air vents"
    },
    features: ["Embedded 12-inch Smart Pad Screen", "Interactive Ice Dispenser on door", "Internal food recognition system"]
  },

  // 🧺 Washing Machines
  {
    id: "wm-1",
    name: "AeroSteam Direct Drive Washing Machine",
    category: "washing-machine",
    categoryName: "🧺 Washing Machines",
    brand: "Aero",
    price: 36999,
    oldPrice: 47999,
    discount: 22,
    rating: 4.7,
    emi: "From ₹1,799/mo",
    warranty: "5 Years Full Machine Warranty",
    image: "https://images.unsplash.com/photo-1582730149719-61117df75040?auto=format&fit=crop&q=80&w=600",
    stock: 11,
    description: "Fully automatic front load equipped with active AI fabric diagnosis. Saves up to 40% water and uses direct laser steam for sterilizing clothes.",
    specs: {
      "Type": "Front Load Automatic Digital Wash",
      "Capacity": "9.0 kg Heavy Duty",
      "RPM speed": "1400 RPM SuperSpin Turbo",
      "Motors": "Intelligent Direct Drive Motor"
    },
    features: ["Steam Wash Allergy Care Cycle", "Intelligent fabric sensor presets", "QuietSpin Magnetic Dampers"]
  },

  // 🏠 Home Appliances
  {
    id: "ha-1",
    name: "Voltgrid FrostBlast 1.5 Ton AC",
    category: "home-appliances",
    categoryName: "🏠 Home Appliances",
    brand: "Voltgrid",
    price: 42999,
    oldPrice: 54999,
    discount: 21,
    rating: 4.8,
    emi: "From ₹2,099/mo",
    warranty: "5 Years Condenser + PCB Onsite Warranty",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600",
    stock: 15,
    description: "Guwahati summers are no match for this smart AC. Equipped with AI temperature forecasting and PM2.5 medical-grade air purifier filters.",
    specs: {
      "Type": "Split Inverter Smart Air Conditioner",
      "Capacity": "1.5 Ton suitable for 150 sq.ft",
      "Energy Efficiency": "5 Star ISEER 5.4",
      "Air Purifying": "Integrated Plasma PM2.5 Shield"
    },
    features: ["Self-Cleaning Smart Dehumidifier", "Wi-Fi mobile application console control", "Extremely stealth silent 22dB sleep operation"]
  },

  // 🎮 Gaming
  {
    id: "gam-1",
    name: "Aether Console X Gaming Station",
    category: "gaming",
    categoryName: "🎮 Gaming",
    brand: "Aether",
    price: 49999,
    oldPrice: 54999,
    discount: 9,
    rating: 4.9,
    emi: "From ₹2,400/mo",
    warranty: "1 Year International Standard Warranty",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=600",
    stock: 6,
    description: "Ultra-high speed SSD custom workstation delivering unmatched fidelity at native 4K 120 FPS. Immersive haptic feedback guarantees extreme thrill.",
    specs: {
      "GPU Architecture": "8K Ray Tracing Custom Engine",
      "Memory": "16GB GDDR6 Fast Bus",
      "SSD Speed": "7.5GB/s Instant Read Speed",
      "Output Support": "8K HDR + HDR10+ Dolby Vision"
    },
    features: ["Haptic ultra triggers", "Fluid 120Hz refresh gameplay", "WhisperQuiet dual exhaust cooling system"]
  }
];
