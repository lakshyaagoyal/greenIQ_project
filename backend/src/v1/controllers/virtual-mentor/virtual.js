import { customResponse } from "../../../utils/Response";

let openai = null;

function getOpenAI() {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      // Dynamically import to avoid crash at startup
      const OpenAI = require("openai").default || require("openai");
      openai = new OpenAI({ apiKey });
    }
  }
  return openai;
}

const virtualMentor = {
  async openAianswer(req, res, next) {
    try {
      const { prompt } = req.body;

      if (!prompt) {
        return res.status(400).json({
          success: false,
          message: "Prompt is required.",
        });
      }

      const client = getOpenAI();
      if (!client) {
        return res.status(503).json({
          success: false,
          message: "AI assistant is not configured. Please set OPENAI_API_KEY.",
        });
      }

      const chatCompletion = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
      });

      const answer = chatCompletion.choices[0].message;

      res.json(customResponse(200, { answer }));
    } catch (error) {
      console.error("OpenAI error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to get response from OpenAI.",
      });
    }
  },
};
export default virtualMentor;
