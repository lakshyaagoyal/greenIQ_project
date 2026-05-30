import OpenAI from "openai";
import { customResponse } from "../../../utils/Response";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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

      const chatCompletion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo-0301",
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
