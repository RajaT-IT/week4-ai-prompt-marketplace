import React from 'react';
import PromptCard from './PromptCard';

function PromptList({ prompts, deletePrompt }) {
    return (
        <div className="list-container">
            {prompts && prompts.map((prompt) => (
                <PromptCard key={prompt._id} prompt={prompt} deletePrompt={deletePrompt} />
            ))}
        </div>
    );
}

export default PromptList;