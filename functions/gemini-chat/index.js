const catalyst = require('zcatalyst-sdk-node');
const { GoogleGenAI } = require('@google/genai');

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

module.exports = async (req, res) => {
  try {
    // Parse request body (Catalyst may pass it as string or buffer)
    let body;
    if (typeof req.body === 'string') {
      body = JSON.parse(req.body);
    } else if (Buffer.isBuffer(req.body)) {
      body = JSON.parse(req.body.toString());
    } else {
      body = req.body || {};
    }
    
    const { messages, language } = body;
    
    if (!messages || !Array.isArray(messages)) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.write(JSON.stringify({ error: 'Messages are required and must be an array.' }));
      return res.end();
    }

    const ai = getGeminiClient();

    if (!ai) {
      console.warn('GEMINI_API_KEY not set. Using local mock chatbot answer.');
      const lastMsg = messages[messages.length - 1]?.content || '';
      const isArabic = language === 'ar';
      let reply = '';
      if (isArabic) {
        reply = `[مستشار التحقيق الآلي]: لقد قمت بتحليل استفسارك بشأن "${lastMsg}". بناءً على السجلات الحالية، فإن المشتبه به مرتبط بـ ٣ خطوط اتصال مدفوعة مسبقاً وحسابين في جزر الكايمان. نوصي بمراجعة سجل الحوالات في التبويب المالي والتحقق من لوحات ANPR فوراً.`;
      } else {
        reply = `[Tactical Co-Pilot]: I have processed your query regarding "${lastMsg}". Based on the dossier repository, the key threat indicator is the swift withdrawal patterns. We highly recommend activating the ANPR camera hotlist triggers and cross-referencing cellular base-station tower IDs.`;
      }
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.write(JSON.stringify({ reply }));
      return res.end();
    }

    // Standard system prompt for the forensic chatbot
    const systemPrompt = `You are NETRA AI Co-Pilot, an advanced military-grade forensic intelligence analyst and tactical co-pilot.
Your expertise covers digital forensics, cell-detail records (CDR) telemetry, anti-money laundering (AML), Automatic Number Plate Recognition (ANPR), and cross-border criminal network links.
Always respond in a concise, authoritative, professional, and investigative tone. Avoid introductory pleasantries. Highlight critical actionable suggestions.
If the investigator asks in Arabic, respond in Arabic. If English, respond in English.`;

    const chatMessages = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    // Inject system instruction in model configuration
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: chatMessages,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2,
      }
    });

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify({ reply: response.text }));
    res.end();
    
  } catch (err) {
    console.error('Error in Gemini chatbot:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify({ error: err?.message || 'Gemini Chat failed to respond.' }));
    res.end();
  }
};
