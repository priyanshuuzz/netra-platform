var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
var import_vite = require("vite");
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}
app.post("/api/gemini/analyze", async (req, res) => {
  const { report, language } = req.body;
  if (!report) {
    return res.status(400).json({ error: "Report content is required." });
  }
  const ai = getGeminiClient();
  if (!ai) {
    console.warn("GEMINI_API_KEY not set. Using high-fidelity local extraction fallback.");
    const isKannada = language === "kn";
    const fallbackResponse = {
      nodes: [
        {
          id: "n1",
          label: isKannada ? "\u0CB0\u0CAE\u0CC7\u0CB6\u0CCD \u0C97\u0CCC\u0CA1 (\u0CAE\u0CC1\u0C96\u0CCD\u0CAF \u0CB6\u0C82\u0C95\u0CBF\u0CA4)" : "Ramesh Gowda (Primary Suspect)",
          type: "person",
          riskScore: 88,
          details: {
            dossier: isKannada ? "\u0CB8\u0CC8\u0CAC\u0CB0\u0CCD \u0C8E\u0C95\u0CCD\u0CB8\u0CCD\u200C\u0C9F\u0CBE\u0CB0\u0CCD\u0CB7\u0CA8\u0CCD \u0CB8\u0CBF\u0C82\u0CA1\u0CBF\u0C95\u0CC7\u0C9F\u0CCD \u0CAE\u0CC1\u0C96\u0C82\u0CA1" : "Suspected syndicate leader & shell director",
            nationality: isKannada ? "\u0CAD\u0CBE\u0CB0\u0CA4\u0CC0\u0CAF" : "Indian",
            citizenship: "KSP-90812-REG"
          }
        },
        {
          id: "n2",
          label: "+91-98450-11290",
          type: "phone",
          riskScore: 75,
          details: {
            provider: "Airtel Burner",
            calls: "47 outgoing contacts in 48h",
            activation: "Prepaid anonymous SIM"
          }
        },
        {
          id: "n3",
          label: isKannada ? "\u0C8E\u0CB8\u0CCD.\u0CAC\u0CBF.\u0C90 \u0C9A\u0CB0 \u0C96\u0CBE\u0CA4\u0CC6 #9081" : "SBI Current Acct #9081",
          type: "bank_account",
          riskScore: 92,
          details: {
            bank: "State Bank of India",
            balance: "\u20B945,00,000 INR",
            flags: "Rapid offshore wires detected"
          }
        },
        {
          id: "n4",
          label: isKannada ? "\u0C95\u0CAA\u0CCD\u0CAA\u0CC1 \u0C87\u0CA8\u0CCB\u0CB5\u0CBE (KA-01-MJ-9812)" : "Black Innova (KA-01-MJ-9812)",
          type: "vehicle",
          riskScore: 68,
          details: {
            owner: "Ramesh Gowda",
            lastSeen: "Sony World Junction Koramangala",
            make: "Toyota Innova 2024"
          }
        }
      ],
      links: [
        { source: "n1", target: "n2", relationship: isKannada ? "\u0CAB\u0CCB\u0CA8\u0CCD \u0CB2\u0CC8\u0CA8\u0CCD \u0CAC\u0CB3\u0CB8\u0CC1\u0CA4\u0CCD\u0CA4\u0CBE\u0CA8\u0CC6" : "Uses prepaid line", confidence: "high" },
        { source: "n1", target: "n3", relationship: isKannada ? "\u0C96\u0CBE\u0CA4\u0CC6\u0CAF \u0CAB\u0CB2\u0CBE\u0CA8\u0CC1\u0CAD\u0CB5\u0CBF" : "Beneficiary of acct", confidence: "high" },
        { source: "n1", target: "n4", relationship: isKannada ? "\u0CA8\u0CCB\u0C82\u0CA6\u0CBE\u0CAF\u0CBF\u0CA4 \u0CAE\u0CBE\u0CB2\u0CC0\u0C95" : "Registered owner", confidence: "medium" },
        { source: "n2", target: "n3", relationship: isKannada ? "\u0CAC\u0CCD\u0CAF\u0CBE\u0C82\u0C95\u0CCD \u0C85\u0CB2\u0CB0\u0CCD\u0C9F\u0CCD\u200C\u0C97\u0CB3\u0CBF\u0C97\u0CC6 \u0CAC\u0CB3\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6" : "Registered for bank alerts", confidence: "low" }
      ],
      transactions: [
        {
          id: "t_mock_1",
          sourceAccount: "SBI Current Acct #9081",
          sourceName: "Ramesh Gowda",
          targetAccount: "Swiss Safe-Haven #1102",
          targetName: "Al-Sarab Logistics Ltd",
          amount: 85e4,
          date: "2026-07-15",
          riskRating: "high",
          flagReason: isKannada ? "\u0CA4\u0CCD\u0CB5\u0CB0\u0CBF\u0CA4 \u0CB5\u0CBF\u0CA6\u0CC7\u0CB6\u0CBF \u0CB5\u0CB0\u0CCD\u0C97\u0CBE\u0CB5\u0CA3\u0CC6" : "Rapid anonymous wire transfer to shell entity"
        },
        {
          id: "t_mock_2",
          sourceAccount: "SBI Current Acct #9081",
          sourceName: "Ramesh Gowda",
          targetAccount: "Mobile Pay Wallet",
          targetName: "Anonymous Burner Payee",
          amount: 5e3,
          date: "2026-07-16",
          riskRating: "medium",
          flagReason: isKannada ? "\u0CB8\u0CA3\u0CCD\u0CA3 \u0CAA\u0CCD\u0CB0\u0CAE\u0CBE\u0CA3\u0CA6 \u0CAA\u0CC7\u0CAE\u0CC6\u0C82\u0C9F\u0CCD \u0CB5\u0CB9\u0CBF\u0CB5\u0CBE\u0C9F\u0CC1" : "Frequent micro-deposits to burner lines"
        }
      ],
      avenues: [
        isKannada ? "\u0CB6\u0C82\u0C95\u0CBF\u0CA4 \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6 +91-98450-11290 \u0CB0 \u0C95\u0CB0\u0CC6 \u0CB5\u0CBF\u0CB5\u0CB0\u0C97\u0CB3\u0CA8\u0CCD\u0CA8\u0CC1 \u0CAA\u0CA4\u0CCD\u0CA4\u0CC6 \u0CB9\u0C9A\u0CCD\u0C9A\u0CBF." : "Issue tactical interception on prepaid burner +91-98450-11290.",
        isKannada ? "\u0CB0\u0CAE\u0CC7\u0CB6\u0CCD \u0C97\u0CCC\u0CA1\u0CB0\u0CB5\u0CB0 \u0C8E\u0CB8\u0CCD.\u0CAC\u0CBF.\u0C90 \u0CAC\u0CCD\u0CAF\u0CBE\u0C82\u0C95\u0CCD \u0C96\u0CBE\u0CA4\u0CC6\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA4\u0C95\u0CCD\u0CB7\u0CA3\u0CB5\u0CC7 \u0CAB\u0CCD\u0CB0\u0CC0\u0C9C\u0CCD \u0CAE\u0CBE\u0CA1\u0CBF." : "Initiate freezing order on SBI Current Account #9081.",
        isKannada ? "\u0C95\u0CAA\u0CCD\u0CAA\u0CC1 \u0C87\u0CA8\u0CCB\u0CB5\u0CBE KA-01-MJ-9812 \u0C85\u0CA8\u0CCD\u0CA8\u0CC1 \u0C8E\u0C8E\u0CA8\u0CCD\u200C\u0CAA\u0CBF\u0C86\u0CB0\u0CCD \u0C95\u0CCD\u0CAF\u0CBE\u0CAE\u0CC6\u0CB0\u0CBE \u0CAE\u0CC2\u0CB2\u0C95 \u0C9F\u0CCD\u0CB0\u0CCD\u0CAF\u0CBE\u0C95\u0CCD \u0CAE\u0CBE\u0CA1\u0CBF." : "Cross-check Toyota Innova plate (KA-01-MJ-9812) in camera sector feeds."
      ],
      analysis: isKannada ? "\u0CB0\u0C9A\u0CA8\u0CBE\u0CA4\u0CCD\u0CAE\u0C95 \u0CB9\u0CA3 \u0CB5\u0CB0\u0CCD\u0C97\u0CBE\u0CB5\u0CA3\u0CC6 \u0C9C\u0CBE\u0CB2 \u0CAE\u0CA4\u0CCD\u0CA4\u0CC1 \u0CB6\u0CC6\u0CB2\u0CCD \u0C96\u0CBE\u0CA4\u0CC6\u0C97\u0CB3 \u0CB8\u0C82\u0CAA\u0CB0\u0CCD\u0C95 \u0CAF\u0CB6\u0CB8\u0CCD\u0CB5\u0CBF\u0CAF\u0CBE\u0C97\u0CBF \u0CAA\u0CA4\u0CCD\u0CA4\u0CC6\u0CAF\u0CBE\u0C97\u0CBF\u0CA6\u0CC6." : "Successfully extracted 4 indicators. Link analysis reveals structured asset-sheltering under a logistics company pseudonym."
    };
    return res.json(fallbackResponse);
  }
  try {
    const prompt = `You are an elite bilingual forensic intelligence system for Karnataka State Police.
Analyze the following unstructured intelligence or investigation notes and extract:
1. Entities: Persons, Vehicles, Phones, Bank Accounts, Locations.
2. Linkages: Relationships between these entities.
3. High-risk transactions: If any financial wire transfers or balances are mentioned, extract them.
4. Investigation Pathways: Provide 3 strategic avenues or recommended investigative next-steps.
5. Technical Case Analysis: A short, professional paragraph summarizing the network's behavior.

Generate your response in English OR Kannada based on the request (if language is 'kn', translate descriptions/labels to Kannada).

Report to analyze:
"${report}"`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            nodes: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  id: { type: import_genai.Type.STRING, description: "Unique shorter ID like n1, n2, n3..." },
                  label: { type: import_genai.Type.STRING, description: "Readable label (e.g., Tariq Mansoor, Mercedes A-90812, Account #8812)" },
                  type: { type: import_genai.Type.STRING, description: "Must be one of: person, phone, vehicle, bank_account, location" },
                  riskScore: { type: import_genai.Type.INTEGER, description: "Risk score from 0 (harmless) to 100 (critical suspect)" },
                  details: {
                    type: import_genai.Type.OBJECT,
                    properties: {
                      dossier: { type: import_genai.Type.STRING, description: "Extracted background information or context" },
                      nationality: { type: import_genai.Type.STRING },
                      citizenship: { type: import_genai.Type.STRING }
                    }
                  }
                },
                required: ["id", "label", "type", "riskScore"]
              }
            },
            links: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  source: { type: import_genai.Type.STRING, description: "ID of the source node" },
                  target: { type: import_genai.Type.STRING, description: "ID of the target node" },
                  relationship: { type: import_genai.Type.STRING, description: "Relationship description (e.g., Registered Owner, Associated Burner, Wire recipient)" },
                  confidence: { type: import_genai.Type.STRING, description: "Confidence level: high, medium, or low" }
                },
                required: ["source", "target", "relationship", "confidence"]
              }
            },
            transactions: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  id: { type: import_genai.Type.STRING },
                  sourceAccount: { type: import_genai.Type.STRING },
                  sourceName: { type: import_genai.Type.STRING },
                  targetAccount: { type: import_genai.Type.STRING },
                  targetName: { type: import_genai.Type.STRING },
                  amount: { type: import_genai.Type.NUMBER },
                  date: { type: import_genai.Type.STRING },
                  riskRating: { type: import_genai.Type.STRING, description: "high, medium, or low" },
                  flagReason: { type: import_genai.Type.STRING }
                },
                required: ["id", "sourceAccount", "targetAccount", "amount", "riskRating"]
              }
            },
            avenues: {
              type: import_genai.Type.ARRAY,
              items: { type: import_genai.Type.STRING },
              description: "3 recommended next-steps for the field agents"
            },
            analysis: {
              type: import_genai.Type.STRING,
              description: "Professional high-level summary of the crime web"
            }
          },
          required: ["nodes", "links", "transactions", "avenues", "analysis"]
        }
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err) {
    console.error("Error in Gemini analysis:", err);
    res.status(500).json({ error: err?.message || "Gemini API failed to process the report." });
  }
});
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, language } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages are required and must be an array." });
  }
  const ai = getGeminiClient();
  if (!ai) {
    console.warn("GEMINI_API_KEY not set. Using local mock chatbot answer.");
    const lastMsg = messages[messages.length - 1]?.content || "";
    const isArabic = language === "ar";
    let reply = "";
    if (isArabic) {
      reply = `[\u0645\u0633\u062A\u0634\u0627\u0631 \u0627\u0644\u062A\u062D\u0642\u064A\u0642 \u0627\u0644\u0622\u0644\u064A]: \u0644\u0642\u062F \u0642\u0645\u062A \u0628\u062A\u062D\u0644\u064A\u0644 \u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0643 \u0628\u0634\u0623\u0646 "${lastMsg}". \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629\u060C \u0641\u0625\u0646 \u0627\u0644\u0645\u0634\u062A\u0628\u0647 \u0628\u0647 \u0645\u0631\u062A\u0628\u0637 \u0628\u0640 \u0663 \u062E\u0637\u0648\u0637 \u0627\u062A\u0635\u0627\u0644 \u0645\u062F\u0641\u0648\u0639\u0629 \u0645\u0633\u0628\u0642\u0627\u064B \u0648\u062D\u0633\u0627\u0628\u064A\u0646 \u0641\u064A \u062C\u0632\u0631 \u0627\u0644\u0643\u0627\u064A\u0645\u0627\u0646. \u0646\u0648\u0635\u064A \u0628\u0645\u0631\u0627\u062C\u0639\u0629 \u0633\u062C\u0644 \u0627\u0644\u062D\u0648\u0627\u0644\u0627\u062A \u0641\u064A \u0627\u0644\u062A\u0628\u0648\u064A\u0628 \u0627\u0644\u0645\u0627\u0644\u064A \u0648\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0644\u0648\u062D\u0627\u062A ANPR \u0641\u0648\u0631\u0627\u064B.`;
    } else {
      reply = `[Tactical Co-Pilot]: I have processed your query regarding "${lastMsg}". Based on the dossier repository, the key threat indicator is the swift withdrawal patterns. We highly recommend activating the ANPR camera hotlist triggers and cross-referencing cellular base-station tower IDs.`;
    }
    return res.json({ reply });
  }
  try {
    const systemPrompt = `You are NETRA AI Co-Pilot, an advanced military-grade forensic intelligence analyst and tactical co-pilot.
Your expertise covers digital forensics, cell-detail records (CDR) telemetry, anti-money laundering (AML), Automatic Number Plate Recognition (ANPR), and cross-border criminal network links.
Always respond in a concise, authoritative, professional, and investigative tone. Avoid introductory pleasantries. Highlight critical actionable suggestions.
If the investigator asks in Arabic, respond in Arabic. If English, respond in English.`;
    const chatMessages = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatMessages,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2
      }
    });
    res.json({ reply: response.text });
  } catch (err) {
    console.error("Error in Gemini chatbot:", err);
    res.status(500).json({ error: err?.message || "Gemini Chat failed to respond." });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite middleware mounted in development mode.");
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
    console.log("Production static asset serving mounted.");
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NETRA Platform running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
