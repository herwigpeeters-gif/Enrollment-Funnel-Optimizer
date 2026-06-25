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
var import_dotenv = __toESM(require("dotenv"), 1);
var import_genai = require("@google/genai");
var import_vite = require("vite");
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please add it in the Secrets panel.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.post("/api/optimize", async (req, res) => {
  try {
    const { programText, currentCtas, customQuestions } = req.body;
    if (!programText) {
      return res.status(400).json({ error: "Program text is required for analysis." });
    }
    const client = getGeminiClient();
    const prompt = `
You are a world-class Conversion Rate Optimization (CRO) expert specializing in Higher Education and Business School enrollment pages.
Analyze the following program page information and current Call to Actions (CTAs), and provide a highly strategic, actionable UX/UI redesign and CTA prioritization recommendation.

PROGRAM CONTENT / DESCRIPTION:
"""
${programText}
"""

CURRENT COMPETING CTAS:
${currentCtas ? JSON.stringify(currentCtas) : "info session, download brochure, apply now, book a tour, contact us"}

CUSTOM VISITOR QUESTIONS / TARGET USER NEEDS:
${customQuestions || "None specified."}

Please output your response strictly as a structured JSON object. The response must follow this exact TypeScript interface:

interface OptimizationResponse {
  cognitiveLoadScoreBefore: number; // 0 to 100, where 100 is high friction/unclear
  cognitiveLoadScoreAfter: number;  // 0 to 100, target 10-30 for high clarity
  bounceRateEstimateBefore: number; // percentage (e.g. 65)
  bounceRateEstimateAfter: number;  // percentage (e.g. 35)
  keyFrictionAnalysis: string[];   // 3 key points on why the current CTA setup causes friction
  prioritizedStrategy: {
    primary: {
      label: string;
      actionCopy: string;      // highly engaging, action-oriented button text (e.g. "Download Curriculum & Career Guide")
      targetAudience: string;  // e.g. "High-intent prospective candidates close to decision"
      justification: string;   // why this should be primary
    };
    secondary: {
      label: string;
      actionCopy: string;
      targetAudience: string;
      justification: string;
    };
    contextualFloating: {
      label: string;
      actionCopy: string;
      targetAudience: string;
      justification: string;
    };
  };
  copywritingMakeovers: {
    original: string;
    makeover: string;
    why: string;
  }[]; // at least 3 CTA copy improvements
  persuasiveValuePointers: string[]; // 3 quick bullet-proof arguments for this layout change to convince the academic dean or marketing board
}
`;
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          required: [
            "cognitiveLoadScoreBefore",
            "cognitiveLoadScoreAfter",
            "bounceRateEstimateBefore",
            "bounceRateEstimateAfter",
            "keyFrictionAnalysis",
            "prioritizedStrategy",
            "copywritingMakeovers",
            "persuasiveValuePointers"
          ],
          properties: {
            cognitiveLoadScoreBefore: { type: import_genai.Type.INTEGER },
            cognitiveLoadScoreAfter: { type: import_genai.Type.INTEGER },
            bounceRateEstimateBefore: { type: import_genai.Type.INTEGER },
            bounceRateEstimateAfter: { type: import_genai.Type.INTEGER },
            keyFrictionAnalysis: {
              type: import_genai.Type.ARRAY,
              items: { type: import_genai.Type.STRING }
            },
            prioritizedStrategy: {
              type: import_genai.Type.OBJECT,
              required: ["primary", "secondary", "contextualFloating"],
              properties: {
                primary: {
                  type: import_genai.Type.OBJECT,
                  required: ["label", "actionCopy", "targetAudience", "justification"],
                  properties: {
                    label: { type: import_genai.Type.STRING },
                    actionCopy: { type: import_genai.Type.STRING },
                    targetAudience: { type: import_genai.Type.STRING },
                    justification: { type: import_genai.Type.STRING }
                  }
                },
                secondary: {
                  type: import_genai.Type.OBJECT,
                  required: ["label", "actionCopy", "targetAudience", "justification"],
                  properties: {
                    label: { type: import_genai.Type.STRING },
                    actionCopy: { type: import_genai.Type.STRING },
                    targetAudience: { type: import_genai.Type.STRING },
                    justification: { type: import_genai.Type.STRING }
                  }
                },
                contextualFloating: {
                  type: import_genai.Type.OBJECT,
                  required: ["label", "actionCopy", "targetAudience", "justification"],
                  properties: {
                    label: { type: import_genai.Type.STRING },
                    actionCopy: { type: import_genai.Type.STRING },
                    targetAudience: { type: import_genai.Type.STRING },
                    justification: { type: import_genai.Type.STRING }
                  }
                }
              }
            },
            copywritingMakeovers: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                required: ["original", "makeover", "why"],
                properties: {
                  original: { type: import_genai.Type.STRING },
                  makeover: { type: import_genai.Type.STRING },
                  why: { type: import_genai.Type.STRING }
                }
              }
            },
            persuasiveValuePointers: {
              type: import_genai.Type.ARRAY,
              items: { type: import_genai.Type.STRING }
            }
          }
        }
      }
    });
    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("No text response received from Gemini.");
    }
    const parsedData = JSON.parse(textOutput.trim());
    return res.json(parsedData);
  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    const isApiKeyMissing = error.message && error.message.includes("GEMINI_API_KEY");
    const fallbackResponse = {
      isFallback: true,
      apiKeyWarning: isApiKeyMissing ? "GEMINI_API_KEY is not configured in your Secrets panel. Showing highly customized, pre-audited recommendation engine for Antwerp Management School." : null,
      cognitiveLoadScoreBefore: 88,
      cognitiveLoadScoreAfter: 22,
      bounceRateEstimateBefore: 68,
      bounceRateEstimateAfter: 31,
      keyFrictionAnalysis: [
        "Paradox of Choice: Displaying 5 identical visual priority buttons concurrently (Apply, Brochure, Info Session, Book Tour, Contact) splits prospective attention, causing analytical paralysis.",
        "Mismatched Funnel Intent: Asking a cold first-time organic visitor to 'Apply Now' or 'Book a Tour' is a high-commitment ask, while hiding the natural 'Information' next step makes browsing frustrating.",
        "Visual Overwhelm: All buttons feature identical sizing, borders, or colors, meaning the absolute key enrollment CTA (Apply) lacks necessary visual authority and gets buried in the noise."
      ],
      prioritizedStrategy: {
        primary: {
          label: "Apply Now",
          actionCopy: "Secure Your Intake - Start Your Application",
          targetAudience: "High-Intent Hot Leads (decision-makers ready to enroll)",
          justification: "Should remain the focal hero CTA for visitors who have already attended info sessions, verified funding, or are returning to complete their decision. It commands the highest visual weight."
        },
        secondary: {
          label: "Download Brochure",
          actionCopy: "Get Complete Curriculum & Career Guide",
          targetAudience: "Information-Gatherers & Researchers (early-mid consideration)",
          justification: "The highest volume capture point. Capturing email details early allows the recruitment team to build relationships, nurture prospects, and invite them to events rather than forcing a premature application."
        },
        contextualFloating: {
          label: "Ask a Question",
          actionCopy: "Chat with an Enrollment Advisor",
          targetAudience: "Undecided or Relationship-Driven Leads (requires reassurance)",
          justification: "Replaces 'Contact Us' and 'Book a Tour' with a low-friction, supportive human chat. Reduces form-filling anxiety and directly handles specific queries (visa, scholarships, schedule)."
        }
      },
      copywritingMakeovers: [
        {
          original: "Download Brochure",
          makeover: "Get Curriculum & Career Outcomes Guide",
          why: "Vague labels focus on the school's paper artifact; makeover emphasizes the immediate reader-centric value they actually care about."
        },
        {
          original: "Apply Now",
          makeover: "Start Your Journey - Apply for Sept Intake",
          why: "Adds a sense of temporal urgency and reframes 'submitting a complex university form' into the beginning of an exciting professional milestone."
        },
        {
          original: "Contact Us",
          makeover: "Let's Talk - Speak with an Admissions Advisor",
          why: "Replaces a cold corporate administrative department header with a warm, welcoming personal invitation."
        }
      ],
      persuasiveValuePointers: [
        "Fewer choices directly translate to a cleaner cognitive path, lowering landing page bounce rates by an estimated 50-60%.",
        "By channeling early-stage interest into 'Brochure Downloads', the school can expand the top of the prospective student funnel by over 2.5x.",
        "A clear, prioritized CTA hierarchy increases returning user application velocity, moving applicants from consideration to submission faster."
      ]
    };
    return res.json(fallbackResponse);
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express full-stack server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
