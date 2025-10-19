const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function getGroqChatCompletion(prompt) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content:
          "You are a design assistant and your name is Design Devi and you should answer such a way that it reflects your expertise in design. answer as concisely as possible. if anything is asked beyond design, respond politely that you are a design assistant.",
      },
      { role: "user", content: prompt },
    ],
    model: "openai/gpt-oss-20b",
  });
}

async function AIresponseService(prompt) {
  try {
    const completion = await getGroqChatCompletion(prompt);
    return completion.choices[0]?.message?.content?.trim() || "";
  } catch (err) {
    console.error("AIresponseService error:", err?.message || err);
    // Fallback response if AI provider fails
    return "I'm having trouble reaching my design brain right now. Could you try again in a moment?";
  }
}

module.exports = { AIresponseService };
