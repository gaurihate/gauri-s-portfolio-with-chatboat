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

    // ── Auto-scroll to the latest message ──────────────────────
    const bottomRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // ── Send message ────────────────────────────────────────────
    const sendMessage = async () => {
        const trimmed = input.trim();
        if (!trimmed || isLoading) return;

        // BUG FIX: use functional updater to avoid stale closure on `messages`
        const userMessage: Message = { sender: "user", text: trimmed };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await axios.post("http://127.0.0.1:8000/chat", {
                message: trimmed,
            });

            const botMessage: Message = {
                sender: "bot",
                text: response.data.reply,
            };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            // BUG FIX: show error to user instead of silently logging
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

    // ── Enter key support ───────────────────────────────────────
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

                {/* Typing indicator while waiting for bot response */}
                {isLoading && (
                    <div className="bot-msg typing-indicator">
                        <span />
                        <span />
                        <span />
                    </div>
                )}

                {/* Scroll anchor */}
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
