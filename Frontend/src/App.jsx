import React, { useState } from "react";
import Chat from "./components/Chat";
import { askAI } from "./api";

function App() {
    const [question, setQuestion] = useState("");
    const [chats, setChats] = useState([]);

    const handleAsk = async () => {
        if (!question) return;
        const response = await askAI(question);
        setChats([...chats, { question, answer: response.answer }]);
        setQuestion("");
    };

    return (
        <div className="max-w-2xl mx-auto p-4">
            <h1 className="text-3xl font-bold text-center mb-6">AI Study Mate</h1>

            <div className="mb-4 flex gap-2">
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="flex-1 border rounded-lg p-2"
                    placeholder="Ask a question..."
                />
                <button
                    onClick={handleAsk}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    Ask
                </button>
            </div>

            <div>
                {chats.map((c, idx) => (
                    <Chat key={idx} question={c.question} answer={c.answer} />
                ))}
            </div>
        </div>
    );
}

export default App;
