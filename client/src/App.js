import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import AddPrompt from './components/AddPrompt';
import PromptList from './components/PromptList';
import './App.css';

function App() {
    const [prompts, setPrompts] = useState([]);

    const fetchPrompts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/prompts');
            setPrompts(response.data);
        } catch (error) {
            console.error("Error fetching prompts:", error);
        }
    };

    useEffect(() => {
        fetchPrompts();
    }, []);

    const deletePrompt = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/prompts/${id}`);
            fetchPrompts();
        } catch (error) {
            console.error("Error deleting prompt:", error);
        }
    };

    return (
        <div className="container">
            <Navbar />
            <AddPrompt fetchPrompts={fetchPrompts} />
            <PromptList prompts={prompts} deletePrompt={deletePrompt} />
        </div>
    );
}

export default App;