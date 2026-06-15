const express = require('express');
const router = express.Router();

// Local Storage array taaki bina database connection ke instant chale
let temporaryPrompts = [
    {
        _id: "1",
        title: "Midjourney Photorealistic Portrait",
        promptText: "A cinematic portrait of an astronaut walking through a neon cyberpunk market, highly detailed, 8k resolution, photorealistic style.",
        category: "Graphics / AI Art",
        price: "Free",
        creator: "Rajat Meshram"
    },
    {
        _id: "2",
        title: "ChatGPT Coding Assistant Prompt",
        promptText: "Act as an expert senior MERN stack developer. Review my code for potential bugs, security holes, and optimize it for better performance.",
        category: "Coding / Development",
        price: "Free",
        creator: "Sumit Kumar"
    }
];

// 1. Add New Prompt (POST)
router.post('/', (req, res) => {
    try {
        const newPrompt = {
            _id: Math.random().toString(36).substr(2, 9),
            ...req.body,
            createdAt: new Date()
        };
        temporaryPrompts.push(newPrompt);
        res.status(201).json(newPrompt);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Get All Prompts (GET)
router.get('/', (req, res) => {
    try {
        res.json(temporaryPrompts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Delete Prompt (DELETE)
router.delete('/:id', (req, res) => {
    try {
        temporaryPrompts = temporaryPrompts.filter(p => p._id !== req.params.id);
        res.json({ message: 'Prompt Deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;