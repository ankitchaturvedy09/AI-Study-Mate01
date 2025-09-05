const express = require("express");
const router = express.Router();
const { callHuggingFace } = require("../utils/huggingFaceClient");

// Summarize Endpoint
router.post("/summarize", async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ ok: false, error: "text required" });

        const response = await callHuggingFace("facebook/bart-large-cnn", { inputs: text });

        res.json({ ok: true, summary: response[0].summary_text });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// Ask Question Endpoint
router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;
        if (!question) return res.status(400).json({ ok: false, error: "question required" });

        const response = await callHuggingFace("deepset/roberta-base-squad2", {
            inputs: {
                question,
                context: "Binary search is a method to find an element in a sorted array..."
            },
        });

        res.json({ ok: true, answer: response.answer });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

module.exports = router;
