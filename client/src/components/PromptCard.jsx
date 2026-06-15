import React from 'react';

function PromptCard({ prompt, deletePrompt }) {
    return (
        <div className="card">
            <span className="category-tag">{prompt.category}</span>
            <h3>{prompt.title}</h3>
            <div className="prompt-box">
                <code>{prompt.promptText}</code>
            </div>
            <p><strong>Creator:</strong> {prompt.creator}</p>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px'}}>
                <span className="price-tag">{prompt.price}</span>
                <button onClick={() => deletePrompt(prompt._id)}>Remove</button>
            </div>
        </div>
    );
}

export default PromptCard;