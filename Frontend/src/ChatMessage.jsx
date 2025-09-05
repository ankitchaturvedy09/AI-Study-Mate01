export default function ChatMessage({ sender, text }) {
    const isUser = sender === "user";

    return (
        <div
            className={`flex ${isUser ? "justify-end" : "justify-start"} items-start`}
        >
            <div
                className={`p-3 max-w-[70%] rounded-2xl shadow-md ${isUser
                        ? "bg-indigo-500 text-white rounded-br-none"
                        : "bg-gray-200 text-gray-800 rounded-bl-none"
                    }`}
            >
                {text}
            </div>
        </div>
    );
}
