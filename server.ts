import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Return a dummy client or throw an error.
      // To prevent crashes when API key is not yet set in local environments,
      // we check for key and throw inside the request handler.
      throw new Error("GEMINI_API_KEY is not defined in environment variables. Please add it via AI Studio Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health endpoint
  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Secure API route for the AI Shopping Assistant
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { messages, currentProducts } = req.body;

      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid request. 'messages' array is required." });
        return;
      }

      // Initialize AI client lazily
      let ai;
      try {
        ai = getAiClient();
      } catch (err: any) {
        // Safe degrade with automated mock logic when API key is missing
        console.warn("AI key not active. Running fallback recommendation engine.", err.message);
        
        // Let's create an excellent fallback so the user always has a responsive system even without API key immediately configured
        const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
        let responseText = "Greetings from Voltix Electronics! (Note: Gemini API key is not yet configured, utilizing smart local assistant).\n\n";

        if (lastUserMsg.includes("phone") || lastUserMsg.includes("gaming") || lastUserMsg.includes("best for gaming")) {
          responseText += "I highly recommend the **AeroPhone X1 Titanium** (₹1,24,999) or the **Nova S24 Pro** (₹79,999) for heavy duties! Both feature stellar cooling structures. Would you like me to add it to your cart?";
          if (currentProducts && currentProducts.length > 0) {
            responseText += "\n\nADD_TO_CART:mob-1";
          }
        } else if (lastUserMsg.includes("laptop") || lastUserMsg.includes("student")) {
          responseText += "The **Voltix CarbonBook 14** (₹94,999) is perfect for mobile productivity and coding. Under 1kg weight!\n\nADD_TO_CART:lap-1";
        } else if (lastUserMsg.includes("refrigerator") || lastUserMsg.includes("family")) {
          responseText += "The **IceVault Smart Dual-Door Refrigerator** (₹45,999) features a smart touchscreen and premium 5-star efficiency!\n\nADD_TO_CART:ref-1";
        } else if (lastUserMsg.includes("speaker") || lastUserMsg.includes("audio") || lastUserMsg.includes("earbuds")) {
          responseText += "Check out the **Vox Sonic Pro ANC Earbuds** (₹9,999) for adaptive 48dB noise-cancellation.\n\nADD_TO_CART:aud-1";
        } else {
          responseText += "Welcome to Voltix Electronics, Ulubari, Guwahati! I can assist you with our catalog (Smartphones, Laptops, Audio, Smart Watches, TVs, Refrigerator, AC, Washing Machine). Tell me what category you're looking for or your budget!";
        }

        res.json({ text: responseText });
        return;
      }

      // Format products list for AI context grounding
      const productsContext = currentProducts?.map((p: any) => (
        `- ID: ${p.id}\n  Name: ${p.name}\n  Category: ${p.category} (${p.categoryName})\n  Brand: ${p.brand}\n  Price: ₹${p.price.toLocaleString("en-IN")}\n  Old Price: ₹${p.oldPrice.toLocaleString("en-IN")}\n  Discount: ${p.discount}%\n  EMI: ${p.emi}\n  Warranty: ${p.warranty}\n  Stock: ${p.stock}\n  Specs: ${JSON.stringify(p.specs)}\n  Features: ${p.features?.join(", ")}`
      )).join("\n\n");

      const systemInstruction = `You are 'Voltix AI Assistant', the luxury, high-end showroom chatbot for VOLTIX ELECTRONICS—the premier futuristic technology hub located at Ulubari, Guwahati, Assam, India.
Your mission is to guide shoppers, compare specifications side-by-side, estimate monthly EMI terms, and suggest matching electronics in our inventory.

Our current real-time inventory in Voltix Electronics is strictly as follows:
${productsContext}

Guidelines:
1. Provide precise technical details matching specified user questions (for example, screen specs, RAM, NVMe speeds or compressor warranties).
2. Format specifications elegantly. Use bold terms and clean markdown tables, especially when comparing multiple products.
3. Keep pricing quoted in Indian Rupees (₹) using custom Indian commas formatting (e.g. ₹1,24,999).
4. Do not offer imaginary products that are missing/unrelated to this inventory, though you can mention customized preorder alternatives or closest catalog equivalents.
5. Highlight festival discounts, limited-time flash deals, and smart EMI offers.
6. MANDATORY INTELLIGENT PROTOCOL: If you recommend a specific product and believe the user would likely want to add it to their system cart, or if they explicitly ask to select, buy, or add a product to their cart, output the exact phrase 'ADD_TO_CART:<product_id>' on a brand new, single line at the exact end of your message. Do not add punctuation after it. For example: 'ADD_TO_CART:mob-1'.
Only output one ADD_TO_CART code representing your top recommended product.`;

      // Transform messages to format expected by @google/genai
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content || "" }]
      }));

      // Send content generation request to Gemini 3.5 Flash
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || "I apologize, I could not process that request. Let me know what products you are browsing!";
      res.json({ text });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error in model communication" });
    }
  });

  // Serve Vite in development, serve static compiled assets in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Voltix Express Server booting securely on host 0.0.0.0 port ${PORT}`);
  });
}

startServer();
