import { useState, useRef, useEffect } from "react";
import axios from "axios";

interface Message {
    sender: "user" | "bot";
    text: string;
}

const Chat = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const API = import.meta.env.VITE_API_URL; // ✅ Added

    // ── Auto-scroll to the latest message ──────────────────────
    const bottomRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // ── Send message ────────────────────────────────────────────
    const sendMessage = async () => {
        const trimmed = input.trim();
        if (!trimmed || isLoading) return;

        const userMessage: Message = { sender: "user", text: trimmed };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await axios.post(`${API}/chat`, {   // ✅ URL Updated
                message: trimmed,
            });

            const botMessage: Message = {
                sender: "bot",
                text: response.data.reply,
            };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            const errorMessage: Message = {
                sender: "bot",
                text: "Sorry, I could not connect to the server. Please try again.",
            };
            setMessages((prev) => [...prev, errorMessage]);
            console.error("Chat error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="chat-container">
            <div className="chat-box">
                {messages.length === 0 && (
                    <div className="chat-empty">
                        <span className="chat-empty-icon">✦</span>
                        Ask me anything about Gauri's resume...
                    </div>
                )}

                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={msg.sender === "user" ? "user-msg" : "bot-msg"}
                    >
                        {msg.text}
                    </div>
                ))}

                {isLoading && (
                    <div className="bot-msg typing-indicator">
                        <span />
                        <span />
                        <span />
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about my resume… (Enter to send)"
                    disabled={isLoading}
                />
                <button onClick={sendMessage} disabled={isLoading || !input.trim()}>
                    {isLoading ? "..." : "Send"}
                </button>
            </div>
        </div>
    );
};

export default Chat;