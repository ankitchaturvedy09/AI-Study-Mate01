import React from "react";

const Chat = ({ question, answer }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4 mb-4">
            <h3 className="font-bold mb-2 text-blue-600">Q: {question}</h3>
            <p className="text-gray-800">A: {answer}</p>
        </div>
    );
};

export default Chat;
