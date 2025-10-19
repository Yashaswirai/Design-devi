const { Server } = require("socket.io");
const { AIresponseService } = require("../services/ai.service");
const chatModel = require("../models/chat.model");

const connectSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("chatMessage", async (msg) => {
      const message = String(msg || "").trim();
      // Save user message to database
      await chatModel.create({
        sender: "user",
        content: message,
      });
      
      // short term memory
      const chatHistory = await chatModel.find();
      const prompt = chatHistory.map(m => `${m.sender}: ${m.content}`).join('\n');
      // Get AI response
      const response = await AIresponseService(prompt);
      socket.emit("ai-response", { message: response });
      // Save AI response to database
      await chatModel.create({
        sender: "system",
        content: response,
      });
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  return io;
};

module.exports = { connectSocketServer };
