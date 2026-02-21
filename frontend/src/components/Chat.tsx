import { useState } from "react";
import axios from "axios";

interface Message {
    sender: "user" | "bot";
    text: string;
}

const Chat = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { sender: "user", text: input };
        setMessages([...messages, userMessage]);

        try {
            const response = await axios.post("http://127.0.0.1:8000/chat", {
                message: input,
            });

            const botMessage: Message = {
                sender: "bot",
                text: response.data.reply,
            };

            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
        }

        setInput("");
    };

    return (
        <div className="chat-container">
            <div className="chat-box">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={msg.sender === "user" ? "user-msg" : "bot-msg"}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about my resume..."
                />
                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
};

export default Chat;