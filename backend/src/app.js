const express = require('express');
const app = express();
const cors = require('cors');
const chatModel = require('./models/chat.model');

app.use(cors());

app.use(express.json());

app.delete('/api/chat/clear', async (req, res) => {
  try {
    await chatModel.deleteMany({});
    res.status(204).send();
  } catch (err) {
    console.error("Failed to clear chat history:", err);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = app;