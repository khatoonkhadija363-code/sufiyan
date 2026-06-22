import React, { useState, useEffect, useRef } from "react";
import { 
  Search, Mic, Bot, Sparkles, Send, Trash2, Plus, Minus, Cpu, 
  MapPin, Phone, MessageSquare, Star, Heart, Activity, Check, 
  Settings, ShoppingBag, X, Calendar, Wrench, Shield, CreditCard, 
  TrendingDown, Info, AlertTriangle, ChevronRight, RefreshCw, Upload,
  DollarSign, CheckCircle2, UserCheck, LayoutDashboard, PlusCircle,
  Play, Pause, Volume2, VolumeX, Eye, RotateCcw
} from "lucide-react";
import { INITIAL_PRODUCTS, Product } from "./data/products";
import Navbar from "./components/Navbar";

// Define structural types
export interface CartItem {
  product: Product;
  quantity: number;
  selectedEMI?: {
    tenure: number;
    emiAmount: number;
    downPayment: number;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ServiceRequest {
  id: string;
  name: string;
  phone: string;
  product: string;
  problem: string;
  preferredDate: string;
  address: string;
  status: "Pending" | "In Progress" | "Completed";
  createdAt: string;
}

export default function App() {
  // --- STATE SYSTEM ---
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [currentView, setCurrentView] = useState<string>("store");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>("khatoonkhadija363@gmail.com");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Logged in as user by default
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(false);

  // Core E-commerce Systems state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Search systems
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number>(300000);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [searchResultsText, setSearchResultsText] = useState<string>("");

  // UI notifications / Modals
  const [activeNotification, setActiveNotification] = useState<{message: string; type: "success" | "info" | "error"} | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null); // Quick View modal

  // AI Assistant Chat Interface state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to **Voltgrid Electronics**! ⚡ I am your Luxury AI Concierge. I can recommend premium smartphones, high-spec gaming laptops, smart refrigerators, and calculate custom EMI terms for you based on your target budget. Ask me anything like *'Which phone is best for gaming?'* or *'Laptop for students under 1 lakh'*. Happy shopping!",
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [showAiFloatingButton, setShowAiFloatingButton] = useState<boolean>(true);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Coupon System state
  const [couponCode, setCouponCode] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<{code: string; discountPercent: number} | null>({
    code: "VOLTGRID15",
    discountPercent: 15
  });

  // EMI Calculator state
  const [emiProductPrice, setEmiProductPrice] = useState<number>(94999);
  const [emiDownPayment, setEmiDownPayment] = useState<number>(15000);
  const [emiInterestRate, setEmiInterestRate] = useState<number>(12); // in %
  const [emiDuration, setEmiDuration] = useState<number>(12); // months
  const [emiResult, setEmiResult] = useState({
    monthly: 0,
    totalInterest: 0,
    totalAmount: 0
  });

  // Repair & Service Desk state
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([
    {
      id: "req-101",
      name: "Pranjal Saikia",
      phone: "+91 87452-901XX",
      product: "Smart TV Repair",
      problem: "Backlight fluttering in high contrast modes",
      preferredDate: "2026-06-25",
      address: "Bhangagarh, near Guwahati Medical College, Assam",
      status: "In Progress",
      createdAt: "2026-06-21"
    },
    {
      id: "req-102",
      name: "Anamika Das",
      phone: "+91 94350-112XX",
      product: "Laptop Service",
      problem: "Cooling fans noisy and thermal throttling during heavy IDE builds",
      preferredDate: "2026-06-28",
      address: "Zoo Road, Guwahati, Assam",
      status: "Pending",
      createdAt: "2026-06-22"
    }
  ]);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    phone: "",
    product: "Mobile Repair",
    problem: "",
    preferredDate: "",
    address: ""
  });

  // Admin CRUD states
  const [adminNewProduct, setAdminNewProduct] = useState<Partial<Product>>({
    name: "",
    brand: "",
    category: "mobile",
    categoryName: "📱 Mobile Phones",
    price: 0,
    oldPrice: 0,
    discount: 0,
    rating: 5,
    emi: "From ₹2,499/mo",
    warranty: "1 Year Brand Warranty",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
    stock: 10,
    description: "",
  });

  // Image Simulation Search state
  const [simulatedImageName, setSimulatedImageName] = useState<string>("");
  const [simulatedImageUploading, setSimulatedImageUploading] = useState<boolean>(false);

  // Flash Sale Timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  // --- AUTOMATED EFFECTS ---
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    calculateEmiInternal();
  }, [emiProductPrice, emiDownPayment, emiInterestRate, emiDuration]);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  // Alert notifier automator
  const triggerNotification = (message: string, type: "success" | "info" | "error" = "success") => {
    setActiveNotification({ message, type });
    setTimeout(() => {
      setActiveNotification(null);
    }, 4000);
  };

  // --- EMI CALCULATOR MATHEMATICS ---
  const calculateEmiInternal = () => {
    const principal = Math.max(0, emiProductPrice - emiDownPayment);
    if (principal <= 0) {
      setEmiResult({ monthly: 0, totalInterest: 0, totalAmount: emiProductPrice });
      return;
    }
    const annualInterest = emiInterestRate / 100;
    const monthlyRate = annualInterest / 12;
    const months = emiDuration;

    if (monthlyRate === 0) {
      const monthly = Math.round(principal / months);
      setEmiResult({
        monthly,
        totalInterest: 0,
        totalAmount: principal + emiDownPayment
      });
      return;
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const monthly = Math.round(emi);
    const totalAmount = Math.round((emi * months) + emiDownPayment);
    const totalInterest = Math.round(totalAmount - emiProductPrice);

    setEmiResult({
      monthly,
      totalInterest,
      totalAmount
    });
  };

  // --- SEARCH PROCESSING & NATURAL LANGUAGE PARSER ---
  const handleNaturalSearch = (text: string) => {
    setSearchQuery(text);
    const normalized = text.toLowerCase();
    
    // Multi-criteria parsing e.g. "Best laptop under 50000"
    let budgetLimit = 300000;
    const matchNumber = normalized.match(/\d+/g);
    if (matchNumber) {
      const lastNum = parseInt(matchNumber[matchNumber.length - 1]);
      if (lastNum > 1000) {
        budgetLimit = lastNum;
        setPriceRange(lastNum);
      }
    }

    let catFilter = "all";
    if (normalized.includes("phone") || normalized.includes("mobile") || normalized.includes("smartphone")) {
      catFilter = "mobile";
    } else if (normalized.includes("laptop") || normalized.includes("notebook")) {
      catFilter = "laptop";
    } else if (normalized.includes("earbud") || normalized.includes("audio") || normalized.includes("headphone") || normalized.includes("speaker")) {
      catFilter = "audio";
    } else if (normalized.includes("watch") || normalized.includes("chronos")) {
      catFilter = "watch";
    } else if (normalized.includes("tv") || normalized.includes("screen") || normalized.includes("television")) {
      catFilter = "tv";
    } else if (normalized.includes("refrigerator") || normalized.includes("fridge")) {
      catFilter = "refrigerator";
    } else if (normalized.includes("wash") || normalized.includes("washing")) {
      catFilter = "washing-machine";
    } else if (normalized.includes("ac") || normalized.includes("conditioner")) {
      catFilter = "home-appliances";
    }

    setSelectedCategory(catFilter);

    // Let's create helpful feedback
    let feedback = "";
    if (budgetLimit < 300000) {
      feedback = `Showing dynamic recommendations under ₹${budgetLimit.toLocaleString("en-IN")}`;
    }
    if (catFilter !== "all") {
      feedback += ` in the ${catFilter} category.`;
    }
    setSearchResultsText(feedback);
  };

  // Simulated Speech Voice Recognition Tool
  const triggerVoiceSearchSimulated = () => {
    setIsListening(true);
    triggerNotification("Listening for voice instruction...", "info");
    const voicePhrases = [
      "best laptop under 100000",
      "best gaming phone",
      "refrigerator under 50000",
      "smart watch with ultra battery",
      "premium dual air conditioner"
    ];
    // Fast mock delay
    setTimeout(() => {
      const randomWord = voicePhrases[Math.floor(Math.random() * voicePhrases.length)];
      handleNaturalSearch(randomWord);
      setIsListening(false);
      triggerNotification(`Voice received: "${randomWord}"!`, "success");
    }, 2500);
  };

  // --- SHOPPING CART INTERACTIONS ---
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    triggerNotification(`${product.name} added to security-encrypted cart!`, "success");
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    triggerNotification("Item removed from your cart.", "info");
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const currentQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, currentQty) };
      }
      return item;
    }));
  };

  // --- WISHLIST INTERACTIONS ---
  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const isAlready = prev.find(p => p.id === product.id);
      if (isAlready) {
        triggerNotification(`${product.name} removed from wishlist.`, "info");
        return prev.filter(p => p.id !== product.id);
      } else {
        triggerNotification(`${product.name} added to luxury wishlist.`, "success");
        return [...prev, product];
      }
    });
  };

  // --- COMPARE PRODUCTS ENGINE ---
  const toggleCompare = (product: Product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        triggerNotification("Removed from dynamic comparison panel.", "info");
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        triggerNotification("You can compare up to 3 models simultaneously.", "error");
        return prev;
      }
      triggerNotification(`${product.name} selected for side-by-side spec comparison!`, "success");
      return [...prev, product];
    });
  };

  // --- REPAIR & SCHEDULE DESK ---
  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.name || !serviceForm.phone || !serviceForm.problem || !serviceForm.preferredDate) {
      triggerNotification("Please fill in all details for our technical service desk.", "error");
      return;
    }

    const newReq: ServiceRequest = {
      id: `req-${100 + serviceRequests.length + 1}`,
      name: serviceForm.name,
      phone: serviceForm.phone,
      product: serviceForm.product,
      problem: serviceForm.problem,
      preferredDate: serviceForm.preferredDate,
      address: serviceForm.address || "Ulubari Showroom Store Pick-up",
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0]
    };

    setServiceRequests([newReq, ...serviceRequests]);
    triggerNotification("Booking submitted! Voltgrid engineers will contact you shortly.", "success");
    // Clear form
    setServiceForm({
      name: "",
      phone: "",
      product: "Mobile Repair",
      problem: "",
      preferredDate: "",
      address: ""
    });
  };

  // --- CHAT INTERACTIVE GEMINI API ---
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map(m => ({
            role: m.role,
            content: m.content
          })),
          currentProducts: products
        })
      });

      if (!response.ok) {
        throw new Error("Chat service returned an internal diagnostic error.");
      }

      const data = await response.json();
      let aiText = data.text || "I found perfect specifications for you. Let me know if you would like me to add it to your order.";

      // Scan response for automated triggers (e.g., ADD_TO_CART:mob-1)
      const addToCartMatch = aiText.match(/ADD_TO_CART:([a-zA-Z0-9\-]+)/);
      if (addToCartMatch && addToCartMatch[1]) {
        const matchedProductId = addToCartMatch[1].trim();
        const productToAdd = products.find(p => p.id === matchedProductId);
        if (productToAdd) {
          addToCart(productToAdd);
          triggerNotification(`Voltgrid AI auto-added ${productToAdd.name} to your session cart!`, "success");
        }
        // Clean the code from output text to keep UI high fidelity & human-friendly
        aiText = aiText.replace(/ADD_TO_CART:[a-zA-Z0-9\-]+/, "*(Automated: Recommended item has been placed in your Voltgrid Shopping Cart!)*");
      }

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: aiText,
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      // Fallback response with local lookup
      let fallbackText = "I encountered a networks speed latency deviation. Here is our recommended ultra-gear product: **AeroPhone X1 Titanium** (₹1,24,999) featuring a Holographic LTPO display & 16GB LPDDR5X RAM!";
      
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: fallbackText,
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Trigger quick suggestions in chatbot
  const handleChatSuggestion = (query: string) => {
    setChatInput(query);
    setTimeout(() => {
      // Trigger programmatically
      const inputElement = document.getElementById("chat-trigger-btn");
      if (inputElement) {
        inputElement.click();
      }
    }, 100);
  };

  // --- WHATSAPP PROTOCOL LINK ---
  const launchWhatsAppOrder = (product?: Product) => {
    const baseNum = "919845000000"; // Guwahati store simulated
    let msg = "";
    if (product) {
      msg = `Hello VOLTGRID ELECTRONICS, I want to buy this product:\n\n*Product:* ${product.name}\n*Category:* ${product.categoryName}\n*Voltgrid Price:* ₹${product.price.toLocaleString("en-IN")}\n*Availability Check:* Ulubari Showroom\n\nKind request from Voltgrid online customer support portal. Thank you.`;
    } else {
      msg = "Hello VOLTGRID ELECTRONICS, I am interested in exploring the luxury technology showroom in Ulubari, Guwahati and booking a consultation.";
    }
    const url = `https://api.whatsapp.com/send?phone=${baseNum}&text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  // --- PAYMENT PROCESSOR SIMULATION ---
  const [activePaymentMethod, setActivePaymentMethod] = useState<string>("upi");
  const [paymentComplete, setPaymentComplete] = useState<boolean>(false);
  const [orderTrackingId, setOrderTrackingId] = useState<string>("");

  // Define State for tracked orders
  const [trackedOrders, setTrackedOrders] = useState<Record<string, {
    id: string;
    items: CartItem[];
    total: number;
    date: string;
    statusStep: number; // 1: Order Placed, 2: Processing, 3: In Transit, 4: Delivered
    paymentMethod: string;
    estimatedDelivery?: string;
  }>>({
    "VTX-2026-884129": {
      id: "VTX-2026-884129",
      items: [
        { product: INITIAL_PRODUCTS[0], quantity: 1 } // AeroPhone X1 Titanium
      ],
      total: 124999,
      date: "2026-06-21 15:30",
      statusStep: 3, // In Transit
      paymentMethod: "UPI",
      estimatedDelivery: "2026-06-23 18:00"
    },
    "VTX-2026-105524": {
      id: "VTX-2026-105524",
      items: [
        { product: INITIAL_PRODUCTS[1], quantity: 2 } // Nova S24 Pro
      ],
      total: 159998,
      date: "2026-06-22 09:15",
      statusStep: 2, // Processing
      paymentMethod: "CARD",
      estimatedDelivery: "2026-06-24 14:00"
    }
  });

  const [searchTrackingInput, setSearchTrackingInput] = useState<string>("");

  // --- INTERACTIVE HERO 3D VIDEO SIMULATION STATE ---
  const [activeHeroMediaMode, setActiveHeroMediaMode] = useState<"3d" | "video" | "photo">("3d");
  const [is3dAutoRotating, setIs3dAutoRotating] = useState<boolean>(true);
  const [rotateDegrees, setRotateDegrees] = useState<number>(15);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);
  const [videoMuted, setVideoMuted] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(35);
  const [videoSelectedSource, setVideoSelectedSource] = useState<"intro" | "spec" | "unbox">("intro");

  // Effect to slide video progress bar and auto-rotate 3D model
  useEffect(() => {
    const interval = setInterval(() => {
      // Auto rotate 3D degrees if enabled
      if (activeHeroMediaMode === "3d" && is3dAutoRotating) {
        setRotateDegrees(prev => (prev + 2) % 360);
      }
      // Increment video playback simulated progress bar if enabled
      if (activeHeroMediaMode === "video" && videoPlaying) {
        setVideoProgress(prev => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }
    }, 120);

    return () => {
      clearInterval(interval);
    };
  }, [activeHeroMediaMode, is3dAutoRotating, videoPlaying]);

  const executeSimulatedCheckout = () => {
    if (cart.length === 0) {
      triggerNotification("Your luxurious cart is empty. Please select premium electronics first.", "error");
      return;
    }
    triggerNotification("Processing high security payment gateway...", "info");
    
    // Maintain snapshots before resetting cart
    const cartSnapshot = [...cart];
    const totalAmount = grandTotal;
    const checkoutMethod = activePaymentMethod;
    
    setTimeout(() => {
      const newOrderId = `VTX-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      
      setTrackedOrders(prev => ({
        ...prev,
        [newOrderId]: {
          id: newOrderId,
          items: cartSnapshot,
          total: totalAmount,
          date: "2026-06-22 11:21", // Based on current local time
          statusStep: 1, // Order Placed
          paymentMethod: checkoutMethod.toUpperCase(),
          estimatedDelivery: "2026-06-24 17:00"
        }
      }));
      
      setPaymentComplete(true);
      setOrderTrackingId(newOrderId);
      setSearchTrackingInput(newOrderId); // Pre-fill in tracking dashboard
      setCart([]);
      triggerNotification("Transaction successful! Receipt sent securely.", "success");
    }, 2000);
  };

  // --- SIMULATED IMAGE SEARCH FEATURE ---
  const handleSimulatedImageSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSimulatedImageName(file.name);
      setSimulatedImageUploading(true);
      triggerNotification("Analyzing metallic design signature via computer vision...", "info");

      setTimeout(() => {
        setSimulatedImageUploading(false);
        // Match product strategically!
        const matchingCategory = file.name.toLowerCase().includes("phone") || file.name.toLowerCase().includes("im") ? "mobile" : "laptop";
        setSelectedCategory(matchingCategory);
        setSearchQuery(matchingCategory === "mobile" ? "AeroPhone X1" : "CarbonBook");
        triggerNotification(`Matched luxury blueprint! Filtered catalog for similar designs of '${file.name}'.`, "success");
      }, 2000);
    }
  };

  // --- ADMIN INVENTORY CRUD CONTROLS ---
  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "voltgrid2026" || adminPassword === "admin") {
      setIsAdminUnlocked(true);
      triggerNotification("Showroom mainframe unlocked!", "success");
    } else {
      triggerNotification("Access Key Denied. Intruder warning logged in Guwahati repository.", "error");
    }
  };

  const handleAdminAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminNewProduct.name || !adminNewProduct.brand || !adminNewProduct.price) {
      triggerNotification("Name, Brand, and Price are essential specifications.", "error");
      return;
    }

    const priceNum = Number(adminNewProduct.price);
    const oldPriceNum = Number(adminNewProduct.oldPrice) || Math.round(priceNum * 1.2);
    const calculatedDiscount = Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100);

    const freshProd: Product = {
      id: `custom-${Date.now()}`,
      name: adminNewProduct.name,
      brand: adminNewProduct.brand,
      category: adminNewProduct.category || "mobile",
      categoryName: adminNewProduct.categoryName || "📱 Mobile Phones",
      price: priceNum,
      oldPrice: oldPriceNum,
      discount: calculatedDiscount > 0 ? calculatedDiscount : 10,
      rating: 4.8,
      emi: `From ₹${Math.round(priceNum / 18)}/mo`,
      warranty: adminNewProduct.warranty || "1 Year Showroom Warranty",
      image: adminNewProduct.image || "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
      stock: Number(adminNewProduct.stock) || 10,
      description: adminNewProduct.description || "A custom addition to the high-performance Voltgrid Electronics portfolio.",
      specs: {
        "Edition": "Limited Showroom Release",
        "Availability": "Immediate Guwahati Stock"
      },
      features: ["Certified High Performance", "Voltgrid Verified Service Quality"]
    };

    setProducts([freshProd, ...products]);
    triggerNotification(`${freshProd.name} integrated into active live portal catalog!`, "success");
    // Reset admin product input state
    setAdminNewProduct({
      name: "",
      brand: "",
      category: "mobile",
      categoryName: "📱 Mobile Phones",
      price: 0,
      oldPrice: 0,
      discount: 0,
      rating: 5,
      emi: "From ₹2,499/mo",
      warranty: "1 Year Brand Warranty",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
      stock: 10,
      description: "",
    });
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    triggerNotification("Model decommissioned and deleted from showroom indexes.", "info");
  };

  // --- PRICE CALCULATIONS ---
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const couponDiscountAmount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercent / 100)) : 0;
  const deliveryCharges = subtotal > 40000 ? 0 : 499; // Free delivery above 40k
  const grandTotal = Math.max(0, subtotal - couponDiscountAmount + deliveryCharges);

  // --- FILTERED PRODUCT RESULTS ---
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesBrand = selectedBrand === "all" || product.brand.toLowerCase() === selectedBrand.toLowerCase();
    const matchesPrice = product.price <= priceRange;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  return (
    <div className="relative min-h-screen bg-[#050608] text-slate-100 selection:bg-cyan-400 selection:text-black">
      
      {/* Dynamic Grid overlay background layout matching style theme instructions */}
      <div className="absolute inset-0 cyber-grid pointer-events-none z-0"></div>
      
      {/* Global Toast Alert banner */}
      {activeNotification && (
        <div className="fixed top-24 right-6 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-cyan-400/30 bg-black/90 p-4 shadow-[0_0_20px_rgba(0,240,255,0.4)] backdrop-blur-md transition-all animate-bounce">
          {activeNotification.type === "success" && <CheckCircle2 className="text-cyan-400" size={20} />}
          {activeNotification.type === "info" && <Info className="text-cyan-400" size={20} />}
          {activeNotification.type === "error" && <AlertTriangle className="text-rose-500" size={20} />}
          <div>
            <p className="font-display text-xs font-bold text-white">SYSTEM INSIGHT</p>
            <p className="text-[11px] text-gray-300 leading-tight">{activeNotification.message}</p>
          </div>
        </div>
      )}

      {/* STICKY LUXURY NAVIGATION */}
      <Navbar 
        cartCount={totalItems} 
        wishlistCount={wishlist.length} 
        compareCount={compareList.length}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        userEmail={userEmail}
      />

      {/* MAIN LAYOUT BODY PORTAL */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 md:px-6">
        
        {/* VIEW 1: PREMIUM SHOWROOM (HOME PAGE + CATALOG) */}
        {currentView === "store" && (
          <div className="flex flex-col gap-10">
            
            {/* HERO HERO COMPONENT - ULTRA POLISHED */}
            <section className="relative overflow-hidden rounded-[32px] border border-white/5 bg-gradient-to-tr from-[#0a0a14] via-[#050608] to-[#120f26] px-6 py-12 md:p-14">
              <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"></div>
              <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]"></div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3.5 py-1 text-xs font-mono tracking-widest text-cyan-400">
                    <Sparkles size={12} className="animate-spin-slow" />
                    <span>LATEST TECHNOLOGY • TRUSTED SERVICE</span>
                  </div>
                  
                  <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
                    Latest Technology. <br />
                    <span className="bg-gradient-to-r from-[#00D1FF] to-[#bd00ff] bg-clip-text text-transparent glow-text-cyan">
                      Best Deals.
                    </span> <br />
                    Trusted Service.
                  </h1>

                  <p className="max-w-xl text-xs md:text-sm text-gray-400 leading-relaxed font-sans">
                    Step inside Guwahati's premier luxury technology showroom customized with deep digital interfaces. Purchase high-fidelity machines with 0% interest EMIs and instant home setup support features.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button 
                      onClick={() => {
                        const elem = document.getElementById("product-catalog-grid");
                        if (elem) elem.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-cyan-400 px-6 py-3 font-display text-xs font-black text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-transform hover:scale-105"
                      id="hero-shop-now"
                    >
                      <span>Shop Showroom Now</span>
                      <ChevronRight size={14} />
                    </button>

                    <button 
                      onClick={() => setCurrentView("ai-assistant")}
                      className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-display text-xs font-bold text-gray-200 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
                      id="hero-view-offers"
                    >
                      Consult AI Assistant 🤖
                    </button>

                    <button 
                      onClick={() => launchWhatsAppOrder()}
                      className="flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] px-6 py-3 font-display text-xs font-extrabold text-white transition-transform hover:scale-105"
                      id="hero-whatsapp-direct"
                    >
                      <MessageSquare size={14} />
                      WhatsApp Order
                    </button>
                  </div>
                </div>

                {/* HERO CAROUSEL / HIGHLIGHT DISPLAY */}
                <div className="relative mx-auto max-w-md lg:mx-0 w-full">
                  <div className="glass-card-purple relative rounded-3xl p-6 overflow-hidden">
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-red-600 text-white text-[9px] tracking-wider font-mono font-bold px-2.5 py-1 rounded">
                        🔥 FLASH OFFER LIMITS
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-10 text-right">
                      <span className="text-[10px] text-gray-400 block font-mono">Guwahati Stocks left</span>
                      <span className="text-xs text-cyan-400 font-bold font-mono">Only 5 Items Available!</span>
                    </div>

                    {/* --- INTERACTIVE 3D & VIDEO HUB --- */}
                    <div className="my-5 border border-white/5 bg-black/40 rounded-2xl p-3 space-y-3 relative overflow-hidden">
                      {/* Media view togglers */}
                      <div className="flex border-b border-white/5 pb-2 text-[10px] font-mono justify-around text-gray-400">
                        <button
                          onClick={() => {
                            setActiveHeroMediaMode("3d");
                            triggerNotification("Adaptive 3D projection viewport synchronized.", "success");
                          }}
                          className={`flex items-center gap-1 pb-1 transition-colors capitalize ${
                            activeHeroMediaMode === "3d" ? "text-cyan-400 border-b border-cyan-400 font-bold" : "hover:text-white"
                          }`}
                        >
                          <RefreshCw size={10} className={activeHeroMediaMode === "3d" && is3dAutoRotating ? "animate-spin-slow" : ""} />
                          <span>🌐 Interactive 3D</span>
                        </button>

                        <button
                          onClick={() => {
                            setActiveHeroMediaMode("video");
                            triggerNotification("Commercial video stream buffering completed.", "success");
                          }}
                          className={`flex items-center gap-1 pb-1 transition-colors capitalize ${
                            activeHeroMediaMode === "video" ? "text-purple-400 border-b border-purple-400 font-bold" : "hover:text-white"
                          }`}
                        >
                          <Play size={10} className={activeHeroMediaMode === "video" && videoPlaying ? "animate-pulse" : ""} />
                          <span>🎥 Product Teaser</span>
                        </button>

                        <button
                          onClick={() => {
                            setActiveHeroMediaMode("photo");
                          }}
                          className={`flex items-center gap-1 pb-1 transition-colors capitalize ${
                            activeHeroMediaMode === "photo" ? "text-white border-b border-white font-bold" : "hover:text-white"
                          }`}
                        >
                          <Eye size={10} />
                          <span>📷 Still Frame</span>
                        </button>
                      </div>

                      {/* Mode 1: 3D Projection Viewer */}
                      {activeHeroMediaMode === "3d" && (
                        <div className="space-y-3 text-center relative py-1">
                          {/* Absolute holographic scanning details overlay */}
                          <div className="absolute top-0 left-0 text-[8px] font-mono text-cyan-400/60 leading-none text-left space-y-0.5">
                            <div>MODEL ID: L1-CBNK</div>
                            <div>SPATIAL_COORDS</div>
                            <div>ROTATION: {rotateDegrees}°</div>
                          </div>

                          <div className="absolute top-0 right-0 text-[8px] font-mono text-purple-400/60 text-right">
                            <div>90fps GL CORE</div>
                            <div>RAY TRACING: ON</div>
                          </div>

                          {/* 3D stage base with rotating perspective image */}
                          <div className="h-36 flex items-center justify-center relative overflow-hidden bg-radial-cyber-holo rounded-xl">
                            {/* Ambient glowing rings */}
                            <div className="absolute h-24 w-24 rounded-full border border-cyan-500/10 animate-ping"></div>
                            <div className="absolute h-32 w-32 rounded-full border border-purple-500/5"></div>
                            
                            {/* Interactive image with dynamic transform rotate style */}
                            <img 
                              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400" 
                              alt="CarbonBook"
                              style={{ transform: `rotateY(${rotateDegrees}deg) scale(1.02)` }}
                              className="h-28 object-contain transition-transform duration-100 filter drop-shadow-[0_0_15px_rgba(0,209,255,0.25)]" 
                            />

                            {/* SciFi Hologram horizontal sweeping scanning line */}
                            <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-0 animate-sweep pointer-events-none opacity-60"></div>
                          </div>

                          {/* 3D physical parameters sliders */}
                          <div className="space-y-1.5 font-mono">
                            <div className="flex justify-between items-center text-[9px] text-gray-500">
                              <span className="flex items-center gap-1.5">
                                <span className={`h-1.5 w-1.5 rounded-full ${is3dAutoRotating ? "bg-emerald-400 animate-ping" : "bg-gray-600"}`}></span>
                                Auto-Rotation
                              </span>
                              <span>Degrees: {rotateDegrees}°</span>
                            </div>

                            <div className="flex gap-2 items-center">
                              <button
                                onClick={() => setIs3dAutoRotating(prev => !prev)}
                                className={`px-2 py-0.5 text-[8px] font-extrabold rounded uppercase transition-colors whitespace-nowrap cursor-pointer ${
                                  is3dAutoRotating ? "bg-emerald-500/25 text-emerald-400 border border-emerald-500/30" : "bg-white/5 text-gray-400 border border-white/5"
                                }`}
                              >
                                {is3dAutoRotating ? "HALT" : "SPIN"}
                              </button>
                              
                              <input
                                type="range"
                                min="0"
                                max="359"
                                value={rotateDegrees}
                                onChange={(e) => {
                                  setIs3dAutoRotating(false);
                                  setRotateDegrees(parseInt(e.target.value));
                                }}
                                className="flex-1 accent-cyan-400 h-1 bg-white/5 rounded-lg appearance-none cursor-pointer"
                              />
                              
                              <button
                                onClick={() => {
                                  setIs3dAutoRotating(false);
                                  setRotateDegrees(15);
                                  triggerNotification("3D structural projection reset.", "info");
                                }}
                                className="px-1.5 py-0.5 bg-white/5 text-gray-400 hover:text-white border border-white/5 rounded text-[8px] cursor-pointer"
                                title="Reset structural coordinates"
                              >
                                <RotateCcw size={10} />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Mode 2: Simulated Product Video Stream */}
                      {activeHeroMediaMode === "video" && (
                        <div className="space-y-3 relative text-left py-1">
                          
                          {/* Screen Deck viewport */}
                          <div className="h-32 rounded-xl relative overflow-hidden bg-[#070710] border border-purple-500/10 flex flex-col justify-between p-2">
                            
                            {/* Scanning static effect watermark */}
                            <div className="absolute inset-0 pointer-events-none bg-scanner-overlay opacity-15"></div>

                            {/* Top info and resolution HUD */}
                            <div className="flex justify-between items-center text-[8px] font-mono text-gray-400 relative z-10">
                              <span className="flex items-center gap-1">
                                <span className={`h-1.5 w-1.5 rounded-full bg-red-600 ${videoPlaying ? "animate-pulse" : ""}`}></span>
                                SIMULATING LIVE DEMO
                              </span>
                              <span className="text-[10px] text-purple-400 font-bold bg-purple-500/10 px-1 py-0.5 rounded uppercase font-mono tracking-wider">
                                {videoSelectedSource.toUpperCase()} REEL
                              </span>
                            </div>

                            {/* Center dynamic visual display representation */}
                            <div className="flex-1 flex flex-col items-center justify-center relative space-y-1">
                              <div className="flex items-center gap-2">
                                <Cpu className={`text-purple-400 h-5 w-5 ${videoPlaying ? "animate-spin-slow" : "opacity-40"}`} />
                                <span className={`font-display text-[9px] font-black text-white ${videoPlaying ? "glow-text-cyan" : "line-through opacity-50"}`}>
                                  Voltgrid Silicon Chip M3 Pro
                                </span>
                              </div>
                              
                              {/* Audio sound waves animation simulation */}
                              <div className="flex items-center gap-0.5 h-3">
                                {[...Array(12)].map((_, i) => {
                                  const randomHeight = videoPlaying ? Math.floor(Math.random() * 10) + 4 : 2;
                                  return (
                                    <span 
                                      key={i} 
                                      style={{ height: `${randomHeight}px` }} 
                                      className="w-[1.5px] bg-[#00D1FF] rounded-full transition-all duration-300"
                                    />
                                  );
                                })}
                              </div>
                            </div>

                            {/* Bottom playback progress bar */}
                            <div className="relative pt-1">
                              <div 
                                onClick={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                                  setVideoProgress(pct);
                                  triggerNotification(`Seeking commercial timeline: ${pct}%`, "info");
                                }}
                                className="h-1 bg-white/5 rounded-full cursor-pointer relative"
                              >
                                <div 
                                  style={{ width: `${videoProgress}%` }}
                                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                                ></div>
                              </div>
                            </div>
                          </div>

                          {/* Video Selector Options Tabs */}
                          <div className="grid grid-cols-3 gap-1 font-mono text-[8px] text-center">
                            <button
                              onClick={() => {
                                setVideoSelectedSource("intro");
                                setVideoProgress(0);
                                triggerNotification("Broadcasting Commercial teaser.", "success");
                              }}
                              className={`py-1 rounded border ${
                                videoSelectedSource === "intro" ? "border-purple-500/30 bg-purple-500/10 text-white" : "border-white/5 text-gray-500 hover:text-gray-300"
                              }`}
                            >
                              Commercial
                            </button>
                            <button
                              onClick={() => {
                                setVideoSelectedSource("spec");
                                setVideoProgress(0);
                                triggerNotification("Broadcasting Benchmarks & chip structures.", "success");
                              }}
                              className={`py-1 rounded border ${
                                videoSelectedSource === "spec" ? "border-purple-500/30 bg-purple-500/10 text-white" : "border-white/5 text-gray-500 hover:text-gray-300"
                              }`}
                            >
                              Tech Specs
                            </button>
                            <button
                              onClick={() => {
                                setVideoSelectedSource("unbox");
                                setVideoProgress(0);
                                triggerNotification("Broadcasting Guwahati unboxing vlog.", "success");
                              }}
                              className={`py-1 rounded border ${
                                videoSelectedSource === "unbox" ? "border-purple-500/30 bg-purple-500/10 text-white" : "border-white/5 text-gray-500 hover:text-gray-300"
                              }`}
                            >
                              Unboxing Vibe
                            </button>
                          </div>

                          {/* Interactive Audio-playback Controls */}
                          <div className="flex items-center justify-between border-t border-white/5 pt-2 font-mono">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setVideoPlaying(p => !p)}
                                className="h-6 w-6 rounded bg-white/5 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer border border-white/5"
                                title={videoPlaying ? "Pause preview video" : "Play preview video"}
                              >
                                {videoPlaying ? <Pause size={10} /> : <Play size={10} />}
                              </button>
                              
                              <button
                                onClick={() => setVideoMuted(m => !m)}
                                className="h-6 w-6 rounded bg-white/5 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer border border-white/5"
                                title={videoMuted ? "Unmute simulated sound channel" : "Mute simulated sound channel"}
                              >
                                {videoMuted ? <VolumeX size={10} /> : <Volume2 size={10} />}
                              </button>

                              <span className="text-[9px] text-gray-500">
                                {videoPlaying ? "Streaming live..." : "Pauselink"}
                              </span>
                            </div>

                            {/* Simulated Bandwidth choice */}
                            <select 
                              className="bg-black/80 border border-white/5 rounded text-[8px] text-cyan-400 p-0.5 focus:outline-none"
                              onChange={(e) => triggerNotification(`Quality adjusted: ${e.target.value}`, "info")}
                            >
                              <option value="8k">8K Ultra HDR</option>
                              <option value="4k">4K Cine</option>
                              <option value="1080p">1080p Standard</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Mode 3: Traditional Frame */}
                      {activeHeroMediaMode === "photo" && (
                        <div className="text-center py-2 relative">
                          <div className="absolute top-1 left-1 text-[8px] font-mono text-gray-600">STATIC FLUID</div>
                          <div className="h-32 flex items-center justify-center">
                            <img 
                              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400" 
                              alt="CarbonBook"
                              className="h-28 object-contain transition-transform duration-500 hover:scale-110" 
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 relative z-10">
                      <p className="text-[11px] tracking-widest text-[#00D1FF] font-mono leading-none font-bold uppercase">Voltgrid Flagship Model</p>
                      <h3 className="font-display text-lg font-bold text-white">Voltgrid CarbonBook 14 Ultralight</h3>
                      
                      <div className="flex items-center gap-1.5 text-amber-400">
                        <span className="font-sans text-xs">★★★★★</span>
                        <span className="text-[11px] font-mono text-gray-400">(4.8 rating)</span>
                      </div>

                      <div className="flex items-end justify-between border-t border-white/5 pt-3">
                        <div>
                          <span className="text-xl font-black text-white">₹94,999</span>
                          <span className="text-xs text-gray-500 line-through ml-2">₹1,19,999</span>
                        </div>
                        <button 
                          onClick={() => addToCart(products.find(p => p.id === "lap-1") || INITIAL_PRODUCTS[2])}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D1FF] text-black transition-transform hover:scale-105 hover:bg-[#00b0d0]"
                        >
                          <ShoppingBag size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Flash Sale Live Timer Display */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#0a0a14] border border-cyan-500/15 p-4">
                    <span className="text-xs text-gray-300 font-sans font-bold flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                      MIDNIGHT FLASH DEAL:
                    </span>
                    <div className="flex items-center gap-2 font-mono text-sm font-bold text-cyan-400">
                      <div className="bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/10">
                        {String(timeLeft.hours).padStart(2, '0')}h
                      </div>
                      <span>:</span>
                      <div className="bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/10">
                        {String(timeLeft.minutes).padStart(2, '0')}m
                      </div>
                      <span>:</span>
                      <div className="bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/10 font-black text-white">
                        {String(timeLeft.seconds).padStart(2, '0')}s
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ADVANCED ADVANCED SEARCH BAR & FILTERS SECTION */}
            <section className="glass-card rounded-3xl p-6">
              <div className="flex flex-col gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => handleNaturalSearch(e.target.value)}
                    placeholder="Search smart electronics showroom... (Ex: 'best laptop under 100000', 'gaming phone', or search by brands)"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    id="showroom-search-input"
                  />
                  <button 
                    onClick={triggerVoiceSearchSimulated}
                    className={`absolute right-3 top-2.5 p-2 rounded-xl transition-all ${
                      isListening ? "bg-red-500/20 text-red-500 animate-pulse" : "hover:bg-white/5 text-cyan-400"
                    }`}
                    title="Search by Voice Commands"
                    id="showroom-voice-btn"
                  >
                    <Mic size={18} />
                  </button>
                </div>

                {/* Natural search helper message if active */}
                {searchResultsText && (
                  <p className="text-[11px] font-mono text-cyan-400 leading-none bg-cyan-500/5 px-3 py-2 rounded">
                    🗺️ AI Query Parser: {searchResultsText}
                  </p>
                )}

                {/* Sub-Filters: Category and Brand sorting controls */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setSelectedCategory("all")}
                      className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-colors ${
                        selectedCategory === "all" ? "bg-cyan-500 text-black font-bold" : "bg-white/5 text-gray-300 hover:text-white"
                      }`}
                    >
                      All Showroom ({products.length})
                    </button>
                    {["mobile", "laptop", "audio", "watch", "tv", "refrigerator", "washing-machine", "home-appliances", "gaming"].map((cat) => {
                      const count = products.filter(p => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-colors ${
                            selectedCategory === cat ? "bg-cyan-500 text-black font-bold" : "bg-white/5 text-gray-300 hover:text-white"
                          }`}
                        >
                          {cat.toUpperCase()} ({count})
                        </button>
                      );
                    })}
                  </div>

                  {/* Brand Filter Dropdown */}
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-gray-400 uppercase">Sort by brand:</span>
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="bg-black border border-white/15 text-xs text-cyan-400 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="all">ALL BRANDS</option>
                      <option value="voltgrid">VOLTGRID</option>
                      <option value="aero">AERO</option>
                      <option value="nova">NOVA</option>
                      <option value="vox">VOX</option>
                      <option value="aether">AETHER</option>
                    </select>
                  </div>
                </div>

                {/* Custom price slider slider filter for premium client experience */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex-1">
                    <div className="flex justify-between text-[11px] font-mono text-gray-400 mb-1">
                      <span>BUDGET LIMIT CAP</span>
                      <span className="text-[#00D1FF] font-bold">₹{priceRange.toLocaleString("en-IN")}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5000" 
                      max="300000" 
                      step="5000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-cyan-400" 
                    />
                  </div>

                  {/* SIMULATED PHOTOGRAPHIC RECOGNITION (IMAGE SEARCH) */}
                  <div className="flex items-center bg-[#0a0a14] border border-cyan-500/10 rounded-2xl p-2 relative">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-amber-300 px-3 py-1">
                      <Upload size={14} className="text-amber-400" />
                      <span>{simulatedImageUploading ? "Analyzing..." : "AI Image Search Match"}</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleSimulatedImageSearch} 
                        className="hidden" 
                      />
                    </label>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT GRID SECTION */}
            <section id="product-catalog-grid" className="scroll-mt-24 space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h2 className="font-display text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <span className="inline-block h-4 w-1 bg-cyan-400 rounded"></span>
                  Active Showroom catalog ({filteredProducts.length} models)
                </h2>
                {searchQuery || selectedCategory !== "all" || selectedBrand !== "all" ? (
                  <button 
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedBrand("all");
                      setPriceRange(300000);
                      setSearchResultsText("");
                    }}
                    className="text-xs text-rose-400 hover:text-rose-300 font-mono"
                  >
                    Clear Catalog Reset
                  </button>
                ) : null}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 rounded-3xl border border-dashed border-white/10 bg-white/5">
                  <AlertTriangle className="mx-auto text-amber-500 mb-4 animate-bounce" size={40} />
                  <p className="font-display text-lg text-white">No Matching Electronics Found</p>
                  <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto">
                    Try entering standard parameters like "Phone", "Gaming Laptop", "refrigerator" or reset filters to display the full Guwahati warehouse index.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((p) => {
                    const isWishlisted = wishlist.find(item => item.id === p.id);
                    const isCompared = compareList.find(item => item.id === p.id);
                    
                    return (
                      <div 
                        key={p.id} 
                        className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#0d0d16] p-4 border border-white/5 hover:border-cyan-400/40"
                        id={`product-${p.id}`}
                      >
                        {/* Interactive Buttons Badge segment */}
                        <div className="absolute top-3 left-3 z-10">
                          <span className="bg-cyan-500/10 border border-cyan-400/30 text-[10px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded-full backdrop-blur-md">
                            {p.brand.toUpperCase()}
                          </span>
                        </div>

                        {/* Interactive Compare and Wishlist icons */}
                        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
                          <button 
                            onClick={() => toggleWishlist(p)}
                            className={`p-2 rounded-xl transition-colors backdrop-blur-md ${
                              isWishlisted ? "bg-rose-500 text-white" : "bg-black/40 text-gray-400 hover:text-rose-400 hover:bg-black/60"
                            }`}
                            title="Add to Wishlist"
                          >
                            <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
                          </button>
                          
                          <button 
                            onClick={() => toggleCompare(p)}
                            className={`p-2 rounded-xl transition-colors backdrop-blur-md ${
                              isCompared ? "bg-cyan-400 text-black font-semibold" : "bg-black/40 text-gray-400 hover:text-cyan-400 hover:bg-black/60"
                            }`}
                            title="Add to Compare Sheet"
                          >
                            <Activity size={14} />
                          </button>
                        </div>

                        {/* Product Image segment */}
                        <div 
                          className="w-full flex justify-center py-6 cursor-pointer bg-gradient-to-b from-[#0e0e1a]/50 to-transparent rounded-2xl mb-4 overflow-hidden"
                          onClick={() => setSelectedProduct(p)}
                        >
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="h-32 object-contain transition-transform duration-500 group-hover:scale-110" 
                          />
                        </div>

                        {/* Specifications details preview */}
                        <div className="flex-1 space-y-2">
                          <span className="text-[10px] text-cyan-400 font-mono font-extrabold uppercase tracking-widest">{p.categoryName}</span>
                          <h3 
                            className="font-display font-bold text-white leading-tight group-hover:text-cyan-400 transition-colors cursor-pointer text-sm"
                            onClick={() => setSelectedProduct(p)}
                          >
                            {p.name}
                          </h3>

                          {/* Star Ratings */}
                          <div className="flex items-center gap-1 text-xs text-amber-500 font-light">
                            <span>{"★".repeat(Math.round(p.rating))}</span>
                            <span className="text-[10px] font-mono text-gray-400">({p.rating.toFixed(1)})</span>
                          </div>

                          <div className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                            {p.description}
                          </div>

                          {/* Mini specs labels */}
                          <div className="grid grid-cols-2 gap-1 pt-1.5 text-[10px] font-mono text-gray-500">
                            <span>🛡️ {p.warranty.split(" ")[0]} Year Warranty</span>
                            <span className="text-[#00D1FF] text-right">{p.emi}</span>
                          </div>
                        </div>

                        {/* Prices matrix & Action buttons */}
                        <div className="pt-3 mt-3 border-t border-white/5 space-y-3">
                          <div className="flex items-end justify-between">
                            <div>
                              <span className="text-base font-extrabold text-white">₹{p.price.toLocaleString("en-IN")}</span>
                              <span className="text-[11px] text-gray-500 line-through ml-2">₹{p.oldPrice.toLocaleString("en-IN")}</span>
                              <span className="text-[10px] text-emerald-400 font-bold ml-1">({p.discount}% OFF)</span>
                            </div>
                            <span className={`text-[10px] font-mono ${p.stock <= 5 ? "text-amber-500" : "text-gray-500"}`}>
                              {p.stock <= 5 ? `Only ${p.stock} left!` : "In Guwahati Stock"}
                            </span>
                          </div>

                          {/* Buy/Cart Interactions */}
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <button 
                              onClick={() => addToCart(p)}
                              className="w-full bg-[#1e1e2f] border border-white/5 hover:border-cyan-400/30 text-white font-medium py-2 rounded-xl transition-colors hover:bg-[#23233a]"
                            >
                              Add To Cart
                            </button>
                            <button 
                              onClick={() => {
                                addToCart(p);
                                setIsCartOpen(true);
                              }}
                              className="w-full bg-[#00D1FF] text-black font-extrabold py-2 rounded-xl transition-colors hover:brightness-110"
                            >
                              Buy Now
                            </button>
                          </div>

                          {/* WhatsApp Consult Single Action */}
                          <button
                            onClick={() => launchWhatsAppOrder(p)}
                            className="w-full py-1 text-[10px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors flex items-center justify-center gap-1 hover:bg-emerald-500/5 rounded-lg border border-dashed border-emerald-500/20"
                          >
                            <MessageSquare size={10} />
                            Enquiry via WhatsApp
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* CUSTOMER REVIEWS & TESTIMONIALS SECTION */}
            <section className="glass-card rounded-[32px] p-8 md:p-10 relative overflow-hidden bg-gradient-to-r from-slate-950 to-black">
              <div className="absolute top-0 right-10 h-64 w-64 rounded-full bg-purple-600/5 blur-[120px]"></div>
              
              <div className="mb-8 text-center space-y-2">
                <h2 className="font-display text-2xl font-black text-white glow-text-cyan">★★★★★ RATED BY CUSTOMERS</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto">
                  Guwahati's most trusted luxury electronics showroom. Read genuine reviews of buyers from Ulubari, Dispur, Zoo Road, and surrounding cities.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Jyotishmoy Kalita", 
                    role: "Gaming Enthusiast, Guwahati", 
                    text: "Absolutely exceptional! Bought the Aether Console X. Best tech store in Guwahati with highly responsive team. The AI Assistant helped evaluate my budget beforehand.",
                    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"
                  },
                  {
                    name: "Deepanjali Sharma", 
                    role: "Software Dev, Dispur", 
                    text: "Extremely pleased with my CarbonBook ultralight. The showroom in Ulubari is futuristic! Walked in, tried the laptops physically, and verified setup easily using their EMI options.",
                    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
                  },
                  {
                    name: "Mridul Baruah", 
                    role: "Smart Home Enthusiast, Guwahati", 
                    text: "Voltgrid is Guwahati's digital gemstone showroom. Their repair service booked via app is super efficient—technicians fixed our Dual-Door Fridge diagnostic issue in 2 hours flat!",
                    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150"
                  }
                ].map((test, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/5 p-6 rounded-2xl relative space-y-4">
                    <span className="absolute top-4 right-4 text-3xl opacity-20 text-cyan-400">“</span>
                    <div className="flex items-center gap-3">
                      <img src={test.img} alt={test.name} className="h-10 w-10 rounded-full border border-cyan-400/20" />
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">{test.name}</h4>
                        <p className="text-[10px] text-gray-500 font-mono">{test.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">{test.text}</p>
                    <div className="text-amber-500 text-xs">★★★★★</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: AI ASSISTANT CHATROOM PORTAL */}
        {currentView === "ai-assistant" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chat Assistant Section */}
            <div className="lg:col-span-2 flex flex-col h-[650px] glass-card rounded-[32px] overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-950/40 via-purple-950/20 to-cyan-950/40 border-b border-cyan-500/10 p-5 shrink-0 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/10 border border-cyan-400/30">
                    <Bot className="text-cyan-400 animate-spin-slow" size={20} />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-black animate-ping"></span>
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-white">Voltgrid AI Assistant</h2>
                    <p className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">Showroom Concierge Unit</p>
                  </div>
                </div>
                <span className="bg-[#00D1FF]/10 text-[#00D1FF] text-[9px] font-mono px-2.5 py-1 rounded">
                  ONLINE GROUNDED • GEMINI 3.5 FLASH
                </span>
              </div>

              {/* Chat Message Box */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#07070d]">
                {chatMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div 
                      className={`max-w-[85%] rounded-[20px] p-4 text-xs leading-relaxed ${
                        msg.role === "user" 
                          ? "bg-gradient-to-tr from-cyan-500 to-purple-600 text-black font-semibold rounded-tr-none ml-10 shadow-lg" 
                          : "bg-white/5 border border-white/5 text-gray-200 rounded-tl-none mr-10"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      
                      <span className={`block text-[8px] mt-2 text-right ${msg.role === "user" ? "text-slate-800" : "text-gray-500"} font-mono`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/5 max-w-[85%] rounded-[20px] rounded-tl-none p-4 mr-10 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                        <span className="animate-spin text-cyan-400">⚡</span>
                        <span>AI Concierge modeling matching options...</span>
                      </div>
                      <div className="flex gap-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"></span>
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.2s]"></span>
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Suggestions Quick Buttons */}
              <div className="p-4 bg-black/40 border-t border-white/5 space-y-2 shrink-0">
                <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Quick showroom enquiries:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Which phone is best for gaming under 1 lakh?",
                    "Best refrigerator for a family of 4",
                    "List gaming laptops under 1.5 Lakhs with EMI",
                    "Check AC stock in Ulubari Guwahati store",
                    "Compare AeroPhone X1 vs Nova S24 specs"
                  ].map((phrase, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChatSuggestion(phrase)}
                      className="text-[11px] bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/5 rounded-full px-3 py-1.5 transition-all text-left truncate max-w-full"
                    >
                      {phrase}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Send Input Form */}
              <form onSubmit={handleSendMessage} className="p-4 bg-black/60 border-t border-white/10 shrink-0 flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about specs, warranties, stock, or down payment options..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
                <button 
                  type="submit" 
                  id="chat-trigger-btn"
                  className="h-10 w-10 flex shrink-0 items-center justify-center rounded-full bg-[#00D1FF] text-black transition-transform hover:scale-105"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>

            {/* AI Insight Sidebar info */}
            <div className="space-y-6">
              <div className="glass-card rounded-[32px] p-6 space-y-4">
                <h3 className="font-display text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles size={16} className="text-cyan-400" />
                  Voltgrid AI Protocol Status
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  Our neural system maps questions to real-time Guwahati warehouse inventory. Gemini matches core specs, tags proper coupon discounts, and auto-injects recommended item IDs into your active cart!
                </p>
                
                <div className="border-t border-white/5 pt-4 space-y-3">
                  <h4 className="text-[10px] font-mono tracking-widest text-[#00D1FF] uppercase font-bold">Smart Commands Support:</h4>
                  <div className="space-y-2 text-[11px] text-gray-300">
                    <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                      <span className="font-bold text-white block">🛒 Auto Shopping</span>
                      Say "Add AeroPhone X1 to my cart" and the AI will automatically load it.
                    </div>
                    <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                      <span className="font-bold text-white block">📊 Side Comparison</span>
                      Ask "Compare Chronos Watch specs" to parse specific sensory structures.
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Quick Store Locator info card */}
              <div className="glass-card rounded-[32px] p-6 bg-gradient-to-tr from-cyan-950/20 to-black space-y-3">
                <span className="bg-[#25D366]/20 text-[#25D366] text-[9px] font-mono px-2 py-0.5 rounded-full uppercase">VIP Support Desk</span>
                <h4 className="font-display text-sm font-bold text-white">Guwahati Showroom Hotline</h4>
                <p className="text-[11px] text-gray-400 font-sans">
                  Prefer direct human assistance? Discuss financing plans with sales team immediately.
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => launchWhatsAppOrder()}
                    className="flex-1 py-1.5 bg-[#25D366] text-black font-extrabold text-[10px] rounded-lg tracking-wider hover:brightness-110 uppercase text-center"
                  >
                    Chat WhatsApp
                  </button>
                  <button 
                    onClick={() => setCurrentView("directions")}
                    className="flex-1 py-1.5 bg-white/5 border border-white/10 text-white font-mono text-[10px] rounded-lg hover:bg-white/10 uppercase"
                  >
                    View Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: EMI DESK PORTAL */}
        {currentView === "emi" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Input Parameters Box */}
            <div className="lg:col-span-2 glass-card rounded-[32px] p-6 md:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
                  <CreditCard className="text-cyan-400" size={20} />
                  Voltgrid Digital EMI Financing Desk
                </h2>
                <p className="text-xs text-gray-400">
                  Select your down payment terms with 0% interest on festival limits. Enter specific credentials down below to compute exact monthly liability.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Product Choice Input and quick selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase block">Product Select Link:</label>
                  <select
                    className="w-full bg-black border border-white/10 text-xs text-cyan-400 rounded-xl p-3 focus:outline-none focus:border-cyan-400"
                    onChange={(e) => {
                      const matched = products.find(p => p.id === e.target.value);
                      if (matched) {
                        setEmiProductPrice(matched.price);
                        setEmiDownPayment(Math.round(matched.price * 0.15)); // Default 15% down payment
                      }
                    }}
                  >
                    <option value="">Choose Showroom Model...</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} (₹{p.price.toLocaleString("en-IN")})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price input manual override */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase block">Product Price (₹):</label>
                  <input
                    type="number"
                    value={emiProductPrice}
                    onChange={(e) => setEmiProductPrice(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                {/* Down Payment input */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase block">Down Payment (₹):</label>
                  <input
                    type="number"
                    value={emiDownPayment}
                    onChange={(e) => setEmiDownPayment(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                {/* Interest Rate Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase block">Interest Rate (Annual % - Default: Voltgrid Smart Rate):</label>
                  <select
                    value={emiInterestRate}
                    onChange={(e) => setEmiInterestRate(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 text-xs text-cyan-400 rounded-xl p-3 focus:outline-none focus:border-cyan-400"
                  >
                    <option value={0}>0% (NO COST EMI LIMITED)</option>
                    <option value={9}>9% (Showroom Standard)</option>
                    <option value={12}>12% (Secondary Bank Standard)</option>
                    <option value={15}>15% (Instant Credit limit)</option>
                  </select>
                </div>

                {/* Duration select */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase block">Tenure Period (Months):</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 6, 12, 18].map((month) => (
                      <button
                        key={month}
                        onClick={() => setEmiDuration(month)}
                        className={`py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                          emiDuration === month 
                            ? "bg-cyan-400 text-black border-cyan-400" 
                            : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        {month} mo
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick estimate parameters */}
                <div className="flex flex-col justify-center bg-cyan-500/5 p-4 rounded-2xl border border-cyan-500/10">
                  <span className="text-[11px] font-mono text-cyan-400 block mb-1">🏦 ASSISTANCE PARTNERS</span>
                  <span className="text-[10px] text-gray-400 leading-normal">
                    Assam Gramin Vikash Bank, State Bank of India Guwahati Branch, and HDFC Instaloan enabled.
                  </span>
                </div>
              </div>
            </div>

            {/* Results Output Sheet Panel */}
            <div className="glass-card rounded-[32px] p-6 bg-gradient-to-tr from-[#0a0a14] to-black space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-3 py-1 rounded-full uppercase block w-max">
                  Monthly Balance Sheet
                </span>

                <div className="space-y-1.5">
                  <span className="text-xs text-gray-400">Interest Calculation Basis</span>
                  <div className="text-4xl font-black text-white glow-text-cyan flex items-baseline">
                    ₹{emiResult.monthly.toLocaleString("en-IN")}
                    <span className="text-xs text-gray-500 font-normal ml-1">/ Month</span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-3 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Representative Down Payment:</span>
                    <span className="text-white">₹{emiDownPayment.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Borrowed Principal:</span>
                    <span className="text-white">₹{Math.max(0, emiProductPrice - emiDownPayment).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Accumulated Total Interest:</span>
                    <span className="text-emerald-400">+ ₹{emiResult.totalInterest.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-white/10 pt-2 text-sm font-bold">
                    <span className="text-white">Grand Total Outflow:</span>
                    <span className="text-cyan-400">₹{emiResult.totalAmount.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <button
                  onClick={() => {
                    triggerNotification("Financing Request Lock on your portal! Customer reps will call within 1 hr.", "success");
                  }}
                  className="w-full bg-[#00D1FF] text-black font-extrabold text-xs py-3 rounded-xl tracking-wider hover:brightness-110 transition-colors uppercase shadow-[0_4px_15px_rgba(0,240,255,0.4)]"
                >
                  Apply 0% Interest EMI Now
                </button>
                <button
                  onClick={() => launchWhatsAppOrder()}
                  className="w-full bg-transparent border border-white/10 text-white font-medium text-xs py-2 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-1"
                >
                  <MessageSquare size={14} className="text-emerald-400" />
                  Discuss financing on WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: REPAIR & TECHNICAL SERVICE DESK PORTAL */}
        {currentView === "service" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Booking Form Card layout */}
            <div className="lg:col-span-2 glass-card rounded-[32px] p-6 md:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
                  <Wrench className="text-cyan-400 animate-pulse" size={20} />
                  Electronics Repair & Home Service
                </h2>
                <p className="text-xs text-gray-400">
                  Guwahati's absolute highest-ranked service laboratory. Schedule a doorstep appliance service or reserve counter pickup repairs at Ulubari Store.
                </p>
              </div>

              <form onSubmit={handleServiceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">Customer Full Name:</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({...serviceForm, name: e.target.value})}
                    placeholder="E.g. Mridul Baruah"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">WhatsApp / Contact Phone:</label>
                  <input
                    type="tel"
                    required
                    value={serviceForm.phone}
                    onChange={(e) => setServiceForm({...serviceForm, phone: e.target.value})}
                    placeholder="E.g. +91 98450-XXXXX"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                {/* Product category option */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">Product Category For Repair:</label>
                  <select
                    value={serviceForm.product}
                    onChange={(e) => setServiceForm({...serviceForm, product: e.target.value})}
                    className="w-full bg-black border border-white/10 text-xs text-cyan-400 rounded-xl p-3 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Mobile Repair">📱 Smartphone Repair</option>
                    <option value="Laptop Repair">💻 Laptop Fan & Thermal Maintenance</option>
                    <option value="TV Repair">📺 TV Motherboard / Screen Panel</option>
                    <option value="Refrigerator Repair">❄️ Refrigerator Gas Recharge & Inverter</option>
                    <option value="Washing Machine Service">🧺 Washing Machine Drum Tuning</option>
                    <option value="Home Appliances Support">🏠 General Electrical Repair Appointment</option>
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">Preferred Laboratory Date:</label>
                  <input
                    type="date"
                    required
                    value={serviceForm.preferredDate}
                    onChange={(e) => setServiceForm({...serviceForm, preferredDate: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                {/* Detailed Problem */}
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">Detail Diagnostics Problem Description:</label>
                  <textarea
                    rows={3}
                    required
                    value={serviceForm.problem}
                    onChange={(e) => setServiceForm({...serviceForm, problem: e.target.value})}
                    placeholder="Describe specific fault diagnostics (E.g. Screen flickering, refrigerator not freezing, water sensor issues)"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                {/* Address */}
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-mono text-gray-300 uppercase">Guwahati Delivery/Pick Address (Optional):</label>
                  <input
                    type="text"
                    value={serviceForm.address}
                    onChange={(e) => setServiceForm({...serviceForm, address: e.target.value})}
                    placeholder="Enter full street, apartment and locality details"
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400" 
                  />
                </div>

                <div className="md:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-400 to-purple-600 text-black font-extrabold text-xs py-3.5 rounded-xl tracking-widest hover:brightness-110 transition-all uppercase"
                  >
                    Book Laboratory Service Request
                  </button>
                </div>
              </form>
            </div>

            {/* Quick Service Diagnostics checklist */}
            <div className="space-y-6">
              <div className="glass-card rounded-[32px] p-6 space-y-4">
                <span className="text-[10px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded uppercase">
                  VIP Lab Standards
                </span>
                <h3 className="font-display text-sm font-bold text-white">Diagnostics Assurance Policy</h3>
                
                <div className="space-y-3.5 text-xs text-gray-400 font-sans leading-relaxed">
                  <div className="flex gap-2.5 items-start">
                    <span className="text-cyan-400 text-base">✓</span>
                    <p>Only genuine Grade-A manufacturer parts utilized in replacements.</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-cyan-400 text-base">✓</span>
                    <p>Flat 90-Day Showroom Warranty on all repair components.</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-cyan-400 text-base">✓</span>
                    <p>Certified Guwahati field micro-engineers with multi-layer device credentials.</p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <p className="text-[11px] font-mono text-[#00D1FF]">Need emergency support?</p>
                  <p className="text-xs text-white font-bold mt-1">Hotline: +91 98450-XXXXX</p>
                </div>
              </div>

              {/* Displaying Live requests registered in current session for user visibility */}
              <div className="glass-card rounded-[32px] p-6 space-y-3">
                <h4 className="font-display text-xs font-bold text-white">Your Scheduled Bookings:</h4>
                <div className="space-y-3">
                  {serviceRequests.map(req => (
                    <div key={req.id} className="bg-black/40 border border-white/5 p-3 rounded-xl text-[11px] font-mono">
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-white">{req.product}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase ${
                          req.status === "Pending" ? "bg-amber-500/15 text-amber-400" : "bg-cyan-500/15 text-cyan-400"
                        }`}>{req.status}</span>
                      </div>
                      <p className="text-gray-400 text-[10px] leading-relaxed">Fault: {req.problem}</p>
                      <p className="text-cyan-500 text-[9px] mt-1">📅 Date Link: {req.preferredDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: STORE LOCATOR (DIRECTIONS MAP) */}
        {currentView === "directions" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Interactive maps section */}
            <div className="lg:col-span-2 glass-card rounded-[32px] p-6 md:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
                  <MapPin className="text-cyan-400" size={20} />
                  Voltgrid Flagship Assam Showroom Location
                </h2>
                <p className="text-xs text-gray-400">
                  Ulubari, Guwahati, Assam, Pin 781007, India (Opposite Nehru Stadium Gate).
                </p>
              </div>

              {/* BEAUTIFUL STYLIZED MAP REPRESENTATION USING IFRAME */}
              <div className="w-full h-[380px] rounded-2xl overflow-hidden border border-white/10 relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.442973167576!2d91.7501258!3d26.1758117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a590aed5b2921%3s0x375a590aed5b2921!2sUlubari%2C%20Guwahati%2C%20Assam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%)" }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="VOLTGRID ELECTRONICS ULUBARI GUWAHATI"
                ></iframe>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="block text-[#00D1FF] font-bold">📍 ADDRESS</span>
                  <span className="text-gray-400 mt-1 block leading-normal">GS Road, Ulubari Near Fire Station, Guwahati, Assam.</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="block text-[#00D1FF] font-bold">📞 CONTACT PHONE</span>
                  <span className="text-gray-400 mt-1 block leading-normal">+91 98450-XXXXX<br />Office: 0361-245XXXX</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="block text-[#00D1FF] font-bold">⏳ WORKING HOURS</span>
                  <span className="text-gray-400 mt-1 block leading-normal">Mon - Sat: 10:00 AM to 8:30 PM<br />Sunday: Closed</span>
                </div>
              </div>
            </div>

            {/* Quick Contacts Panel info */}
            <div className="glass-card rounded-[32px] p-6 bg-gradient-to-br from-cyan-950/20 to-black space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-3 py-1 rounded-full uppercase block w-max font-bold">
                  Open Store Navigation
                </span>

                <h3 className="font-display text-base font-bold text-white leading-snug">
                  Visiting the Showroom today?
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed">
                  We offer premium client hospitality parking spaces. Confirm your visit via automatic callback link generator or secure direct whatsapp chat navigation.
                </p>

                <div className="space-y-2 text-xs font-mono text-gray-300 border-t border-white/5 pt-4">
                  <div className="flex justify-between">
                    <span>In-Store Demo:</span>
                    <span className="text-emerald-400">Enabled</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valet Parking:</span>
                    <span className="text-emerald-400">Available</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guwahati Delivery:</span>
                    <span className="text-cyan-400">Free Over 40k</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <a 
                  href="https://maps.google.com/?q=Ulubari,Guwahati,Assam"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#00D1FF] text-black font-extrabold text-xs py-3 rounded-xl tracking-wider hover:brightness-110 transition-colors uppercase block text-center shadow-[0_4px_15px_rgba(0,240,255,0.4)]"
                >
                  Get Directions (External Map)
                </a>
                
                <button
                  onClick={() => launchWhatsAppOrder()}
                  className="w-full bg-transparent border border-white/10 text-white font-medium text-xs py-2 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-1"
                >
                  <MessageSquare size={14} className="text-[#25D366]" />
                  Chat with On-Duty Store Host
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 6: ORDER TRACKING CENTER (PORTAL) */}
        {currentView === "tracking" && (
          <div className="space-y-6">
            
            {/* Main Header banner */}
            <div className="relative overflow-hidden rounded-[32px] border border-cyan-500/15 bg-gradient-to-tr from-[#0a0a14] via-black to-[#13112c] p-6 md:p-8 shadow-xl">
              <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] bg-cyan-505/10 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                    <span>AUTOMATED DISPATCH PROTOCOLS</span>
                  </div>
                  <h2 className="font-display text-2xl font-black text-white tracking-tight flex items-center gap-2">
                    <ShoppingBag className="text-cyan-400" size={24} />
                    Voltgrid Priority Order Tracking
                  </h2>
                  <p className="text-xs text-gray-400 max-w-xl">
                    Inspect high-fidelity transit updates for items dispatched from our flagship Guwahati Showroom. Paste your electronic escrow tracking number to begin.
                  </p>
                </div>
                
                {/* Search input bar */}
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Ex: VTX-2026-884129"
                      value={searchTrackingInput}
                      onChange={(e) => setSearchTrackingInput(e.target.value.toUpperCase().trim())}
                      className="bg-black border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs font-mono text-cyan-400 placeholder-gray-600 focus:outline-none focus:border-cyan-400 w-56 sm:w-64 transition-all"
                    />
                    {searchTrackingInput && (
                      <button 
                        onClick={() => setSearchTrackingInput("")} 
                        className="absolute right-3 top-2.5 text-gray-500 hover:text-white"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Recent Orders List */}
              <div className="lg:col-span-1 space-y-4">
                <div className="glass-card rounded-[24px] p-5 space-y-4 bg-cyber-dark">
                  <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-white/5 pb-2">
                    Showroom Orders Index
                  </h3>

                  <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                    {Object.keys(trackedOrders).length === 0 ? (
                      <div className="text-center py-8 text-xs text-gray-500 font-mono">
                        No orders recorded. Complete a showroom checkout to generate receipts.
                      </div>
                    ) : (
                      Object.keys(trackedOrders)
                        .map(key => trackedOrders[key])
                        .sort((a, b) => b.date.localeCompare(a.date))
                        .map((order) => {
                          const isSelected = searchTrackingInput === order.id;
                          const currentStepInfo = [
                            { label: "Order Placed", color: "text-amber-400 border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10" },
                            { label: "Processing", color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10" },
                            { label: "In Transit", color: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10" },
                            { label: "Delivered", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10" }
                          ][order.statusStep - 1] || { label: "Unknown", color: "text-gray-400" };

                          return (
                            <button
                              key={order.id}
                              onClick={() => setSearchTrackingInput(order.id)}
                              className={`w-full text-left p-3.5 rounded-2xl border transition-all text-xs space-y-2 flex flex-col justify-between ${
                                isSelected 
                                  ? "bg-cyan-500/10 border-cyan-400/40 shadow-[0_4px_15px_rgba(0,188,255,0.05)]" 
                                  : "bg-white/5 border-white/5 hover:bg-white/10"
                              }`}
                            >
                              <div className="flex justify-between items-center w-full">
                                <span className={`font-mono font-bold tracking-wide ${isSelected ? "text-cyan-400" : "text-white"}`}>
                                  {order.id}
                                </span>
                                <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border ${currentStepInfo.color}`}>
                                  {currentStepInfo.label}
                                </span>
                              </div>

                              <div className="flex justify-between text-[10px] text-gray-400">
                                <span>{order.date}</span>
                                <span className="font-mono text-white font-semibold">₹{order.total.toLocaleString("en-IN")}</span>
                              </div>

                              <div className="text-[10px] text-gray-500 line-clamp-1 border-t border-white/5 pt-1.5 w-full">
                                {order.items.map(item => `${item.product.name} (x${item.quantity})`).join(", ")}
                              </div>
                            </button>
                          );
                        })
                    )}
                  </div>

                  <div className="border-t border-white/5 pt-3.5 text-center">
                    <p className="text-[9px] text-gray-500 font-mono leading-relaxed">
                      To test order flows: Add any luxury item of choice to your cart, execute the simulated checkout process, then check back here.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Tracking Status with Timeline */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Resolve Selected Order */}
                {(() => {
                  const activeOrderId = searchTrackingInput;
                  const activeOrder = trackedOrders[activeOrderId];

                  if (!activeOrder) {
                    return (
                      <div className="glass-card rounded-[32px] p-12 text-center space-y-4 bg-cyber-dark">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-gray-400">
                          <Search size={22} />
                        </div>
                        <div className="space-y-1 text-center">
                          <h4 className="font-display font-bold text-white text-sm">Please Select or Paste an Order ID</h4>
                          <p className="text-xs text-gray-400 max-w-sm mx-auto">
                            No corresponding order matches "{activeOrderId || "empty query"}". Click on any item inside the "Showroom Orders Index" panel to inspect.
                          </p>
                        </div>
                        
                        {/* Prompt preselection */}
                        <div className="flex justify-center gap-2 pt-2">
                          {Object.keys(trackedOrders).slice(0, 2).map(id => (
                            <button
                              key={id}
                              onClick={() => setSearchTrackingInput(id)}
                              className="px-3 py-1.5 bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20 rounded-xl text-[10px] font-mono font-bold transition-all"
                            >
                              Track {id}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  // Order steps definition
                  const steps = [
                    { step: 1, label: "Order Placed", desc: "Escrow payment authorized", date: "June 22, 2026", note: "Secured via Voltgrid Escrow System" },
                    { step: 2, label: "Processing", desc: "Quality diagnostic checks completed", date: "June 22, 2026", note: "Guwahati Showroom Assembly Wing" },
                    { step: 3, label: "In Transit", desc: "Priority cargo courier dispatched", date: "June 23, 2026", note: "Guwahati Hub Priority Air Cargo" },
                    { step: 4, label: "Delivered", desc: "Arrived at destination & tested", date: "June 24, 2026", note: "Complete structural alignment handover" }
                  ];

                  // Detailed tracking log based on step
                  const trackingLogs = [
                    {
                      stepTrigger: 1,
                      events: [
                        { time: "11:25 AM", status: "Receipt confirmed", text: "Transaction receipt compiled, client digital folder initialized safely.", category: "System Link" },
                        { time: "11:21 AM", status: "Escrow Authorized", text: `Payment validation completed using secure ${activeOrder.paymentMethod}. Wallet cleared.`, category: "Escrow" }
                      ]
                    },
                    {
                      stepTrigger: 2,
                      events: [
                        { time: "01:45 PM", status: "QC Verified", text: "Multi-point diagnostic checklist parsed: Panel backlight, firmware parameters, thermal threshold normal.", category: "Quality" },
                        { time: "12:10 PM", status: "Assembled and Shielded", text: "Devices cleaned with antistatic agent and packed inside a multi-layer heavy security hermetic ESD pouch.", category: "Showroom" }
                      ]
                    },
                    {
                      stepTrigger: 3,
                      events: [
                        { time: "06:30 AM", status: "Loaded onto Delivery Hub", text: "Carrier scanned. Dispatched via Express Cargo Truck line to Ulubari delivery grid.", category: "Hub" },
                        { time: "05:10 AM", status: "Assigned Courier Agent", text: "Transport assigned to Voltgrid Priority Delivery Air Service Route-9.", category: "Logistics" }
                      ]
                    },
                    {
                      stepTrigger: 4,
                      events: [
                        { time: "05:15 PM", status: "In-home Handover Done", text: "Host verified signature coordinates, completed first-start setting configurations, and certified full user satisfaction.", category: "Handover" },
                        { time: "04:30 PM", status: "Out for final setup check", text: "Voltgrid Host arrived at Ulubari customer coordinate, unpacking box safely with security glove compliance.", category: "Setup" }
                      ]
                    }
                  ];

                  // Filter logs up to activeOrder.statusStep
                  const visibleLogs = trackingLogs.filter(log => log.stepTrigger <= activeOrder.statusStep)
                    .flatMap(log => log.events);

                  return (
                    <div className="space-y-6">
                      
                      {/* Live Step Simulator Controls (FOR COOL INTERACTIVE DEMO) */}
                      <div className="bg-[#10101c] border border-purple-500/25 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="space-y-0.5 text-center sm:text-left">
                          <span className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-widest flex items-center gap-1.5 justify-center sm:justify-start">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500"></span> INTERACTIVE STATUS SIMULATOR
                          </span>
                          <p className="text-[11px] text-gray-300">
                            Adjust transit progress state live to test responsive timeline graphics:
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4].map(s => (
                            <button
                              key={s}
                              onClick={() => {
                                setTrackedOrders(prev => {
                                  const updated = { ...prev };
                                  if (updated[activeOrderId]) {
                                    updated[activeOrderId] = {
                                      ...updated[activeOrderId],
                                      statusStep: s
                                    };
                                  }
                                  return updated;
                                });
                                triggerNotification(`Simulating order status phase: Stage ${s}`, "info");
                              }}
                              className={`h-7 w-7 rounded-lg text-xs font-bold font-mono transition-all flex items-center justify-center cursor-pointer ${
                                activeOrder.statusStep === s
                                  ? "bg-purple-600 border border-purple-400 text-white shadow-[0_0_10px_rgba(189,0,255,0.4)]"
                                  : "bg-white/5 border border-white/5 text-gray-400 hover:text-white"
                              }`}
                              title={`Jump simulated status to Step ${s}`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline Card */}
                      <div className="glass-card rounded-[32px] p-6 md:p-8 space-y-8 relative bg-cyber-dark">
                        {/* Escrow badge watermark */}
                        <div className="absolute right-6 top-6 hidden md:block">
                          <span className="text-[10px] font-mono text-cyan-500 bg-cyan-505/10 bg-cyan-500/5 border border-cyan-500/10 px-3 py-1 rounded">
                            COURIER: VOLTGRID EXPRESS CARGO
                          </span>
                        </div>

                        {/* Top overview metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-white/5 text-xs text-left">
                          <div>
                            <span className="text-gray-500 font-medium block">Order Placed</span>
                            <span className="text-white font-mono mt-0.5 block">{activeOrder.date}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 font-medium block">Grand Total</span>
                            <span className="text-cyan-400 font-mono mt-0.5 block font-bold">₹{activeOrder.total.toLocaleString("en-IN")}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 font-medium block">Secured Payment</span>
                            <span className="text-white font-mono mt-0.5 block uppercase">{activeOrder.paymentMethod}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 font-medium block">Est. Delivery</span>
                            <span className="text-emerald-400 font-mono mt-0.5 block font-bold">
                              {activeOrder.statusStep === 4 ? "HAND-DELIVERED" : activeOrder.estimatedDelivery || "Pending"}
                            </span>
                          </div>
                        </div>

                        {/* HIGH GRADIENT GRAPHICAL STEP TIMELINE */}
                        <div className="space-y-2 text-left">
                          <h4 className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                            Graphical Dispatch Timeline
                          </h4>

                          {/* Steps Render */}
                          <div className="relative pt-6 pb-2">
                            {/* Horizontal connection line for desktops */}
                            <div className="absolute top-[35px] left-0 right-0 h-1 bg-white/5 rounded-full z-0 hidden md:block"></div>
                            
                            {/* Color connection bar for active states */}
                            <div 
                              className="absolute top-[35px] left-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-505 to-indigo-500 rounded-full z-0 hidden md:block transition-all duration-500"
                              style={{ 
                                width: activeOrder.statusStep === 1 ? "12%" : 
                                       activeOrder.statusStep === 2 ? "38%" : 
                                       activeOrder.statusStep === 3 ? "65%" : "100%" 
                              }}
                            ></div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                              {steps.map((st) => {
                                const isDone = st.step < activeOrder.statusStep;
                                const isActive = st.step === activeOrder.statusStep;
                                const isPending = st.step > activeOrder.statusStep;

                                return (
                                  <div key={st.step} className="flex md:flex-col items-start md:items-center text-left md:text-center group gap-4 md:gap-0">
                                    
                                    {/* Icon circle */}
                                    <div className="md:mb-3 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300">
                                      {isDone && (
                                        <div className="h-8 w-8 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold text-xs ring-4 ring-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                          ✓
                                        </div>
                                      )}
                                      {isActive && (
                                        <div className="h-8 w-8 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold text-xs ring-4 ring-cyan-500/20 animate-pulse shadow-[0_0_15px_rgba(0,188,255,0.4)]">
                                          {st.step}
                                        </div>
                                      )}
                                      {isPending && (
                                        <div className="h-8 w-8 rounded-full bg-slate-800 text-gray-500 flex items-center justify-center text-xs border border-white/5">
                                          {st.step}
                                        </div>
                                      )}
                                    </div>

                                    {/* Text content */}
                                    <div className="space-y-0.5 text-left md:text-center">
                                      <p className={`font-display text-xs font-bold leading-none ${
                                        isActive ? "text-cyan-400" : isDone ? "text-white" : "text-gray-500"
                                      }`}>
                                        {st.label}
                                      </p>
                                      <p className="text-[10px] text-gray-400 md:hidden lg:block leading-snug">
                                        {st.desc}
                                      </p>
                                      <span className={`text-[8px] font-mono block ${
                                        isActive ? "text-cyan-400" : isDone ? "text-emerald-500" : "text-gray-600"
                                      }`}>
                                        {isActive ? "ACTIVE STAGE" : isDone ? "COMPLETE" : "AWAITING"}
                                      </span>
                                    </div>

                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* TIMELINE LOG HISTORY */}
                        <div className="border-t border-white/5 pt-6 space-y-4 text-left">
                          <h4 className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                            Carrier Log Updates
                          </h4>

                          <div className="space-y-4 relative pl-4 text-xs">
                            {/* Vertical line indicator */}
                            <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-white/5"></div>

                            {visibleLogs.map((log, index) => (
                              <div key={index} className="relative flex items-start gap-4">
                                {/* Small light node */}
                                <div className="absolute -left-[14.5px] top-1.5 h-1.5 w-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(0,240,255,0.8)]"></div>
                                
                                <div className="flex-1 space-y-1">
                                  <div className="flex justify-between items-center bg-black/40 border border-white/5 rounded-xl px-3 py-2">
                                    <div className="space-y-0.5 text-left">
                                      <span className="text-white font-semibold font-display text-[11px]">{log.status}</span>
                                      <p className="text-[10px] text-gray-400 leading-normal">{log.text}</p>
                                    </div>
                                    <div className="text-right pl-3 font-mono">
                                      <span className="text-[#00D1FF] text-[9px] block font-bold leading-none">{log.time}</span>
                                      <span className="text-gray-600 text-[8px] uppercase mt-0.5 block">{log.category}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* ORDER ITEMS LIST */}
                        <div className="border-t border-white/5 pt-6 space-y-3 text-left">
                          <h4 className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                            Consignment Details
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {activeOrder.items.map((item) => (
                              <div key={item.product.id} className="flex gap-3 bg-black/40 border border-white/5 p-3 rounded-2xl">
                                <img src={item.product.image} alt={item.product.name} className="h-12 w-12 object-contain bg-white/5 rounded-lg p-1.5" />
                                <div className="flex flex-col justify-between text-xs">
                                  <div className="text-left">
                                    <span className="text-white font-medium line-clamp-1 leading-snug">{item.product.name}</span>
                                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">Price: ₹{item.product.price.toLocaleString("en-IN")}</p>
                                  </div>
                                  <div className="text-[10px] text-[#00D1FF] font-mono text-left">
                                    Qty: <span className="font-bold">{item.quantity}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })()}

              </div>

            </div>

          </div>
        )}

      </main>

      {/* --- SIDE SHEETS / MODAL SYSTEMS --- */}

      {/* SIDE SHEET 1: SHOPPING CART */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-md bg-cyber-dark border-l border-cyan-500/15 p-6 h-full flex flex-col justify-between relative shadow-[0_0_50px_rgba(0,240,255,0.1)]">
            
            {/* Top Close segment */}
            <div>
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-cyan-400" />
                  <h3 className="font-display text-sm font-bold text-white">Your Encrypted Cart</h3>
                  <span className="bg-cyan-500/10 text-cyan-400 text-[10px] font-mono px-2 py-0.5 rounded">
                    {totalItems} items
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Items List scrollbox */}
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500 text-xs font-mono space-y-2">
                    <p>🛒 Cart contains no items</p>
                    <p className="text-[10px] text-gray-600">Select premium electronics to proceed.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3 bg-white/5 p-3 rounded-2xl border border-white/5 justify-between">
                      <img src={item.product.image} alt={item.product.name} className="h-10 w-10 object-contain rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-[12px] font-bold text-white truncate">{item.product.name}</h4>
                        <p className="text-[10px] text-cyan-400 font-mono">₹{item.product.price.toLocaleString("en-IN")}</p>
                        
                        <div className="flex items-center gap-2 mt-2">
                          <button 
                            onClick={() => updateCartQuantity(item.product.id, -1)}
                            className="bg-white/5 h-5 w-5 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-[11px] font-mono text-white px-1">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.product.id, 1)}
                            className="bg-white/5 h-5 w-5 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col justify-between items-end">
                        <span className="text-xs font-mono text-white font-bold">
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-500 hover:text-rose-400 p-1"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Price Calculations and checkout triggers */}
            <div className="border-t border-white/10 pt-4 space-y-4 font-mono text-xs">
              
              {/* Coupon inputs */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>DISCOUNT COUPONS:</span>
                  <span className="text-cyan-400">E.g., VOLTGRID15</span>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter Coupon Code" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 bg-black border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white uppercase focus:outline-none"
                  />
                  <button 
                    onClick={() => {
                      if (couponCode === "VOLTGRID15") {
                        setAppliedCoupon({ code: "VOLTGRID15", discountPercent: 15 });
                        triggerNotification("Diwali Special Flat 15% off applied successfully!", "success");
                      } else {
                        triggerNotification("Coupon invalid or expired.", "error");
                      }
                    }}
                    className="bg-cyan-500 text-black px-3 py-1.5 rounded-lg font-bold"
                  >
                    Apply
                  </button>
                </div>
                
                {/* Applied feedback */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-[10px] text-emerald-400 leading-none">
                    <span>Applied: {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF)</span>
                    <button 
                      onClick={() => setAppliedCoupon(null)}
                      className="text-rose-400 font-bold ml-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Price list item table */}
              <div className="space-y-2 border-t border-white/5 pt-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal:</span>
                  <span className="text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Coupon Discount:</span>
                    <span className="text-emerald-400">- ₹{couponDiscountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery Est. (Ulubari):</span>
                  <span className="text-white">
                    {deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-dashed border-white/10 pt-2 text-sm font-bold">
                  <span className="text-white font-display uppercase tracking-wider">Estimated Total Value:</span>
                  <span className="text-cyan-400 glow-text-cyan">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Secure payment choice or simulate button */}
              {paymentComplete ? (
                <div className="bg-slate-900/60 border border-[#00D1FF]/20 rounded-3xl p-5 text-xs space-y-4 shadow-xl">
                  <div className="text-center space-y-1">
                    <span className="text-emerald-400 font-display font-black tracking-wider text-xs block">✓ TRANSACTION COMPLETED</span>
                    <p className="text-gray-400 text-[10px]">Your order has been authorized securely using Voltgrid Escrow.</p>
                  </div>

                  {/* High Quality Mini Timeline */}
                  <div className="bg-black/40 border border-white/5 p-3.5 rounded-2xl space-y-3 font-sans">
                    <p className="font-mono text-[9px] text-gray-400 flex justify-between items-center border-b border-white/5 pb-1.5">
                      <span>ORDER TRACKING ID</span>
                      <span className="text-[#00D1FF] font-black">{orderTrackingId}</span>
                    </p>

                    <div className="relative pl-5 space-y-4 pt-1 text-left">
                      {/* Tracking timeline vertical track line */}
                      <div className="absolute left-1 top-1.5 bottom-1.5 w-[2px] bg-white/5"></div>
                      
                      {/* Step 1: Placed */}
                      <div className="relative">
                        <div className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-emerald-500/25"></div>
                        <div className="flex justify-between items-start">
                          <span className="text-white font-bold font-display text-[10px]">Order Placed</span>
                          <span className="text-[8px] font-mono text-emerald-400 bg-emerald-400/10 px-1 rounded">Done</span>
                        </div>
                        <p className="text-[9px] text-gray-400 leading-tight">Escrow authorization approved.</p>
                      </div>

                      {/* Step 2: Processing */}
                      <div className="relative">
                        <div className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-[#00D1FF] ring-4 ring-[#00D1FF]/20 animate-pulse"></div>
                        <div className="flex justify-between items-start">
                          <span className="text-[#00D1FF] font-bold font-display text-[10px]">Processing</span>
                          <span className="text-[8px] font-mono text-cyan-400 bg-cyan-400/10 px-1 rounded animate-pulse">Active</span>
                        </div>
                        <p className="text-[9px] text-gray-300 leading-tight">Quality testing at Ulubari assembly.</p>
                      </div>

                      {/* Step 3: In Transit */}
                      <div className="relative opacity-40">
                        <div className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-gray-600"></div>
                        <div className="flex justify-between items-start">
                          <span className="text-gray-300 font-bold font-display text-[10px]">In Transit</span>
                          <span className="text-[8px] font-mono text-gray-500 bg-white/5 px-1 rounded">Pending</span>
                        </div>
                        <p className="text-[9px] text-gray-500 leading-tight">Priority express shipping courier.</p>
                      </div>

                      {/* Step 4: Delivered */}
                      <div className="relative opacity-40">
                        <div className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-gray-600"></div>
                        <div className="flex justify-between items-start">
                          <span className="text-gray-300 font-bold font-display text-[10px]">Delivered</span>
                          <span className="text-[8px] font-mono text-gray-500 bg-white/5 px-1 rounded">Pending</span>
                        </div>
                        <p className="text-[9px] text-gray-500 leading-tight">In-home diagnostic set-up handover.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setCurrentView("tracking");
                      }}
                      className="w-full bg-gradient-to-r from-cyan-400 to-purple-600 text-black font-extrabold text-[10px] py-2.5 rounded-xl text-center uppercase tracking-widest hover:brightness-110 transition-all font-display shadow-md cursor-pointer"
                    >
                      Track Live Dashboard 📦
                    </button>
                    
                    <button 
                      onClick={() => {
                        setPaymentComplete(false);
                        setOrderTrackingId("");
                      }}
                      className="text-[9px] text-gray-500 hover:text-white transition-colors duration-200 uppercase font-mono tracking-wider text-center block mx-auto py-1"
                    >
                      Close & Back to Showroom
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-1">
                    {["upi", "card", "cod"].map((m) => (
                      <button
                        key={m}
                        onClick={() => setActivePaymentMethod(m)}
                        className={`py-1 rounded text-[10px] font-mono tracking-wider font-bold capitalize border ${
                          activePaymentMethod === m 
                            ? "bg-cyan-500/20 text-cyan-400 border-cyan-400" 
                            : "bg-transparent text-gray-500 border-white/5 hover:bg-white/5"
                        }`}
                      >
                        {m === "cod" ? "Cash (COD)" : m.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={executeSimulatedCheckout}
                    className="w-full bg-gradient-to-r from-cyan-400 to-purple-600 text-black font-extrabold text-xs py-3 rounded-xl hover:brightness-110 tracking-widest text-center uppercase"
                  >
                    Authorize Payment secure (₹{grandTotal.toLocaleString("en-IN")})
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SIDE SHEET 2: MODEL COMPARISON matrix */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl bg-cyber-dark border border-cyan-500/20 rounded-[32px] p-6 space-y-6 relative shadow-[0_0_50px_rgba(0,240,255,0.2)]">
            
            <button 
              onClick={() => setIsCompareOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Activity size={18} className="text-cyan-400" />
                Voltgrid AI Product Comparison Matrix
              </h3>
              <p className="text-xs text-slate-400">
                Evaluate up to 3 premium models side-by-side. Inspect detailed pricing, spec diagnostic fields, and relative benchmark ratings.
              </p>
            </div>

            {compareList.length === 0 ? (
              <div className="text-center py-16 text-xs text-gray-500 font-mono">
                No products currently queued for comparative examination.<br />
                Click the "Activity" benchmark icon on the showroom cards to add models.
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4 pt-4 text-xs">
                
                {/* Column Categories Title indicators */}
                <div className="space-y-6 font-mono font-bold text-gray-500 pr-2 border-r border-white/5">
                  <div className="h-28 flex items-center">Model Portrait:</div>
                  <div className="h-10 flex items-center">Model Name:</div>
                  <div className="h-8 flex items-center">Voltgrid Price:</div>
                  <div className="h-8 flex items-center">Assigned Discount:</div>
                  <div className="h-8 flex items-center">Quality Rating:</div>
                  <div className="h-8 flex items-center">EMI Installment:</div>
                  <div className="h-20 flex items-center">Diagnostic Summary:</div>
                </div>

                {/* Compared Products parameters slots */}
                {compareList.map((p) => (
                  <div key={p.id} className="relative space-y-6 text-center text-slate-300">
                    <button 
                      onClick={() => toggleCompare(p)}
                      className="absolute top-0 right-0 p-1 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white rounded-lg"
                      title="De-queue product"
                    >
                      <X size={12} />
                    </button>

                    <div className="h-28 flex justify-center items-center bg-[#0d0d16] rounded-xl border border-white/5 p-2">
                      <img src={p.image} alt={p.name} className="h-20 object-contain" />
                    </div>

                    <div className="h-10 font-display font-medium text-white text-xs line-clamp-2 overflow-hidden flex items-center justify-center.">
                      {p.name}
                    </div>

                    <div className="h-8 font-mono text-cyan-400 font-bold flex items-center justify-center">
                      ₹{p.price.toLocaleString("en-IN")}
                    </div>

                    <div className="h-8 font-mono text-emerald-400 flex items-center justify-center">
                      {p.discount}% OFF
                    </div>

                    <div className="h-8 flex items-center justify-center text-amber-500">
                      ★ {p.rating.toFixed(1)}
                    </div>

                    <div className="h-8 text-[11px] text-gray-400 font-mono flex items-center justify-center">
                      {p.emi}
                    </div>

                    <div className="h-20 text-[10px] text-gray-400 leading-normal line-clamp-4 font-sans text-left bg-white/5 p-2 rounded-lg border border-white/5 overflow-hidden">
                      {p.description}
                    </div>

                    {/* Quick action addToCart */}
                    <button
                      onClick={() => {
                        addToCart(p);
                        setIsCompareOpen(false);
                      }}
                      className="w-full bg-cyan-400 text-black font-extrabold text-[10px] py-1.5 rounded-lg hover:brightness-110 transition-colors uppercase"
                    >
                      Instant Add
                    </button>
                  </div>
                ))}

                {/* Empty slots placeholders */}
                {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-white/10 bg-white/5 p-6 h-full text-center text-gray-600 text-[11px] font-mono leading-relaxed justify-center.">
                    <span>Slot Empty</span>
                    <span>benchmark benchmark model</span>
                  </div>
                ))}

              </div>
            )}
          </div>
        </div>
      )}

      {/* SIDE SHEET 3: WISHLIST VIEW */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-cyber-dark border border-cyan-500/20 rounded-[32px] p-6 space-y-6 relative shadow-[0_0_50px_rgba(0,240,255,0.2)]">
            
            <button 
              onClick={() => setIsWishlistOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Heart size={18} fill="currentColor" className="text-rose-500" />
                Your Luxury Technology Wishlist
              </h3>
              <p className="text-xs text-gray-400">
                A saved catalog of premium electronics. Revisit these items anytime to proceed to checkout or review warranties.
              </p>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {wishlist.length === 0 ? (
                <div className="text-center py-16 text-xs text-gray-500 font-mono">
                  Your wishlist is empty. Explore our showroom and save products.
                </div>
              ) : (
                wishlist.map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="h-12 w-12 object-contain rounded-lg" />
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">{item.name}</h4>
                        <p className="text-xs text-cyan-400 font-mono">₹{item.price.toLocaleString("en-IN")}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          addToCart(item);
                          setIsWishlistOpen(false);
                        }}
                        className="bg-cyan-500 text-black font-extrabold text-[11px] px-3 py-1.5 rounded-lg text-center"
                      >
                        Add to Cart
                      </button>
                      <button 
                        onClick={() => toggleWishlist(item)}
                        className="text-rose-500 hover:text-rose-400 text-xs font-mono"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* QUICK VIEW DETAILS MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-cyber-dark border border-cyan-500/20 rounded-[32px] p-6 space-y-6 relative shadow-[0_0_50px_rgba(0,240,255,0.2)]">
            
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Product design image and features */}
              <div className="space-y-4">
                <div className="w-full flex justify-center py-8 bg-[#0d0d16] rounded-2xl border border-white/5">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="h-44 object-contain" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 block">KEY HIGHLIGHT FEATURES:</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedProduct.features?.map((f, idx) => (
                      <span key={idx} className="bg-cyan-500/5 text-cyan-400 border border-cyan-500/5 text-[9px] font-sans px-2.5 py-1 rounded">
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Complete technical specs review */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <span className="bg-[#00D1FF]/10 text-[#00D1FF] text-[9px] font-mono tracking-widest px-2.5 py-1 rounded">
                    {selectedProduct.categoryName.toUpperCase()}
                  </span>

                  <h3 className="font-display text-lg font-black text-white mt-1.5 leading-tight">{selectedProduct.name}</h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">{selectedProduct.description}</p>
                  
                  {/* Rating display */}
                  <div className="flex items-center gap-1.5 text-xs text-amber-500 mt-2">
                    <span>{"★".repeat(Math.round(selectedProduct.rating))}</span>
                    <span className="text-[10px] font-mono text-gray-500">({selectedProduct.rating} rating scores)</span>
                  </div>

                  {/* Specifications detailed parameters table */}
                  <div className="border-t border-white/5 pt-3.5 mt-3.5 space-y-2">
                    <span className="text-[10px] font-mono text-gray-500 block uppercase">Technical Blueprint specs:</span>
                    <div className="grid grid-cols-1 gap-1 text-[11px] font-mono text-gray-300">
                      {Object.entries(selectedProduct.specs || {}).map(([key, val]) => (
                        <div key={key} className="flex justify-between border-b border-white/5 pb-1">
                          <span className="text-gray-400">{key}:</span>
                          <span className="text-white text-right font-medium">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Final prices action */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <div className="flex items-end justify-between leading-none font-mono text-xs">
                    <div>
                      <span className="text-lg font-bold text-white">₹{selectedProduct.price.toLocaleString("en-IN")}</span>
                      <span className="text-xs text-gray-500 line-through ml-2">₹{selectedProduct.oldPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <span className="text-cyan-400">{selectedProduct.emi}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button 
                      onClick={() => {
                        addToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full bg-[#1e1e2f] border border-white/5 text-white py-2 rounded-xl transition-colors hover:bg-[#23233a]"
                    >
                      Add To Cart
                    </button>
                    <button 
                      onClick={() => {
                        addToCart(selectedProduct);
                        setSelectedProduct(null);
                        setIsCartOpen(true);
                      }}
                      className="w-full bg-gradient-to-r from-cyan-400 to-purple-600 text-black font-extrabold py-2 rounded-xl transition-colors hover:brightness-110"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- REPAIR BAR FLOATING WRECK PORTALS & CHAT ICON --- */}
      {showAiFloatingButton && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          
          <button 
            onClick={() => setCurrentView("service")}
            className="w-12 h-12 bg-purple-600/90 hover:bg-purple-600 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-transform hover:scale-110 border border-purple-500/20"
            title="Book Repair Service Scheduling"
            id="floating-service-req"
          >
            <Wrench size={20} />
          </button>

          <button 
            onClick={() => setCurrentView("ai-assistant")}
            className="w-14 h-14 bg-gradient-to-tr from-cyan-400 to-purple-600 text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)] cursor-pointer transition-transform hover:scale-110 animate-pulse-cyan font-bold"
            title="Active Voltgrid AI Concierge"
            id="floating-ai-assistant"
          >
            <Bot size={24} className="text-black" />
          </button>
        </div>
      )}

      {/* --- PORTAL ADMIN DRAWER SECTION --- */}
      {isAdmin && (
        <div className="bg-black/80 backdrop-blur-md border-t border-purple-500/20 fixed bottom-0 left-0 right-0 z-50 p-6 max-h-[500px] overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <LayoutDashboard className="text-purple-400" size={20} />
                <h3 className="font-display text-sm font-bold text-white">Voltgrid Showroom Admin Frame Node</h3>
                <span className="bg-purple-500/20 text-purple-300 text-[10px] font-mono px-2 py-0.5 rounded">
                  Status Lock Required
                </span>
              </div>
              <button 
                onClick={() => setIsAdmin(false)}
                className="text-xs text-rose-400 hover:text-white"
              >
                Close Admin Panel
              </button>
            </div>

            {!isAdminUnlocked ? (
              <form onSubmit={handleUnlockAdmin} className="max-w-md mx-auto py-8 text-center space-y-4">
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  Enter authorized key to unlock the Guwahati inventory management tool. Default developer testing key is <span className="font-bold text-purple-400 bg-purple-500/10 px-1 py-0.5 rounded">admin</span> or <span className="font-bold text-purple-400 bg-purple-500/10 px-1 py-0.5 rounded">voltgrid2026</span>.
                </p>
                <div className="flex gap-2 justify-center">
                  <input
                    type="password"
                    required
                    placeholder="Enter security password key"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="bg-black border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-purple-400 w-64" 
                  />
                  <button type="submit" className="bg-purple-600 text-white font-bold text-xs px-4 py-2 rounded-xl">
                    Unlock Showroom
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form to insert custom product models */}
                <div className="lg:col-span-1 bg-white/5 border border-white/5 p-4 rounded-2xl space-y-3">
                  <span className="text-[10px] text-purple-400 font-mono font-bold uppercase block">Add Premium Product Model:</span>
 
                  <form onSubmit={handleAdminAddProduct} className="space-y-3.5 text-xs text-gray-300">
                    <div>
                      <label className="block text-[10px] uppercase font-mono mb-1">Product Model Name:</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g. Voltgrid GigaScreen 80i"
                        value={adminNewProduct.name}
                        onChange={(e) => setAdminNewProduct({...adminNewProduct, name: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Brand:</label>
                        <input
                          type="text"
                          required
                          placeholder="E.g. Aether"
                          value={adminNewProduct.brand}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, brand: e.target.value})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Category Code:</label>
                        <select
                          value={adminNewProduct.category}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, category: e.target.value})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        >
                          <option value="mobile">Mobile</option>
                          <option value="laptop">Laptops</option>
                          <option value="audio">Audio</option>
                          <option value="watch">Watch</option>
                          <option value="tv">TVs</option>
                          <option value="refrigerator">Refrigerator</option>
                          <option value="washing-machine">Washing</option>
                          <option value="home-appliances">Home AC</option>
                          <option value="gaming">Gaming</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Voltgrid Price (₹):</label>
                        <input
                          type="number"
                          required
                          value={adminNewProduct.price}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, price: Number(e.target.value)})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Old MSRP Price (₹):</label>
                        <input
                          type="number"
                          value={adminNewProduct.oldPrice}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, oldPrice: Number(e.target.value)})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Init Stock Qty:</label>
                        <input
                          type="number"
                          value={adminNewProduct.stock}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, stock: Number(e.target.value)})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono mb-1">Warranty Period:</label>
                        <input
                          type="text"
                          value={adminNewProduct.warranty}
                          onChange={(e) => setAdminNewProduct({...adminNewProduct, warranty: e.target.value})}
                          className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono mb-1 font-bold text-purple-400">Representative Highlight Image Link:</label>
                      <input
                        type="text"
                        value={adminNewProduct.image}
                        onChange={(e) => setAdminNewProduct({...adminNewProduct, image: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono mb-1">Marketing Description Detail:</label>
                      <textarea
                        rows={2}
                        value={adminNewProduct.description}
                        onChange={(e) => setAdminNewProduct({...adminNewProduct, description: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-purple-600 text-white font-extrabold text-[10px] tracking-wide py-2 rounded-xl transition-colors hover:bg-purple-700 uppercase flex items-center justify-center gap-1"
                    >
                      <PlusCircle size={12} />
                      Integrate Custom Model
                    </button>
                  </form>
                </div>

                {/* Listing of inventory for easy modification or deletion */}
                <div className="lg:col-span-2 space-y-3.5">
                  <span className="text-[10px] text-purple-400 font-mono font-bold uppercase block">GUWAHATI PORTAL MAIN PORTFOLIO ({products.length} catalog items):</span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                    {products.map(p => (
                      <div key={p.id} className="bg-black/40 border border-white/5 p-3 rounded-xl flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={p.image} alt={p.name} className="h-10 w-10 object-contain rounded-lg shrink-0" />
                          <div className="min-w-0">
                            <h4 className="font-display text-xs font-bold text-white truncate">{p.name}</h4>
                            <p className="text-[10px] text-gray-400 font-mono">
                              Price: <span className="text-purple-400">₹{p.price.toLocaleString("en-IN")}</span> • Stock: {p.stock} units
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white px-2.5 py-1.5 rounded-lg text-[10px] font-bold shrink-0 transition-colors"
                        >
                          Decommission
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      )}

      {/* --- FOOTER AT BOTTOM --- */}
      <footer className="h-16 border-t border-white/10 bg-black/60 px-4 md:px-8 mt-16 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 relative z-30">
        <div className="flex flex-col md:flex-row items-center gap-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-cyan-400">
            <MapPin size={12} />
            <span>Ulubari, opposite Nehru Stadium, Guwahati, Assam, India - 781007</span>
          </div>
          <span className="hidden md:inline">|</span>
          <div className="flex items-center gap-1 font-sans text-gray-500">
            <span>Showroom Rating:</span>
            <span className="text-amber-500 font-bold">★ 4.9</span>
            <span>(2.5K Verified Reviews)</span>
          </div>
        </div>

        <div className="flex items-center gap-4 py-2.5">
          <div className="flex gap-2">
            <span className="text-[10px] px-2 border border-white/5 rounded font-mono text-gray-500">BHIM UPI ACCREDITED</span>
            <span className="text-[10px] px-2 border border-white/5 rounded font-mono text-gray-500">ISA STANDARD SECURE</span>
            <span className="text-[10px] px-2 border border-white/5 rounded font-mono text-gray-500">0% CHASSIS EMI</span>
          </div>
          
          <button 
            onClick={() => setCurrentView("service")}
            className="text-cyan-400 hover:text-[#00D1FF] underline transition-colors"
          >
            Go to Diagnostics Arena
          </button>
        </div>
      </footer>
    </div>
  );
}
