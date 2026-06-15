import { useState } from 'react';
import axios from 'axios';

function AddPrompt({ fetchPrompts }) {
    const [formData, setFormData] = useState({ title: '', promptText: '', category: 'Graphics / AI Art', price: 'Free', creator: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/prompts', formData);
        fetchPrompts();
        setFormData({ title: '', promptText: '', category: 'Graphics / AI Art', price: 'Free', creator: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Sell / Share a New AI Prompt</h3>
            <input type="text" name="title" placeholder="Prompt Title (e.g., Realistic Cyberpunk Portrait)" value={formData.title} onChange={handleChange} required />
            <textarea name="promptText" placeholder="Paste your AI Prompt here..." value={formData.promptText} onChange={handleChange} required rows="4" style={{padding: '10px', borderRadius: '4px', border: '1px solid #ddd'}} />
            <input type="text" name="category" placeholder="Category (e.g., ChatGPT, Midjourney, Coding)" value={formData.category} onChange={handleChange} required />
            <input type="text" name="creator" placeholder="Your Name" value={formData.creator} onChange={handleChange} required />
            <button type="submit">Publish Prompt</button>
        </form>
    );
}

export default AddPrompt;