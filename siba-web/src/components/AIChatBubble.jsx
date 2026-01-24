import React, { useState, useEffect, useRef } from "react";

const AIChatBubble = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'ai', text: 'Chào bạn! Mình là trợ lý ảo Siba. Bạn cần tư vấn món gì không ạ? 😋' }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch('http://localhost:3001/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg })
            });
            const data = await res.json();

            if (res.ok) {
                setMessages(prev => [...prev, { sender: 'ai', text: data.reply }]);
            } else {
                const errMsg = data.message || 'Xin lỗi, mình đang gặp chút trục trặc. Bạn thử lại sau nhé!';
                setMessages(prev => [...prev, { sender: 'ai', text: `🤖 Lỗi: ${errMsg}` }]);
            }
        } catch (err) {
            setMessages(prev => [...prev, { sender: 'ai', text: 'Mất kết nối server rồi 😢' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-24 right-6 z-[9999] flex flex-col items-end gap-3 font-sans">

            {/* Automatic Greeting Bubble (Visible when chat is CLOSED) */}
            {!isOpen && (
                <div className="bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 animate-bounce cursor-pointer origin-bottom-right" onClick={() => setIsOpen(true)}>
                    <p className="text-sm font-bold text-gray-700">👋 Cần gì hãy hỏi mình nhé!</p>
                    {/* Triangle pointer */}
                    <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white transform rotate-45 border-b border-r border-gray-100"></div>
                </div>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white w-80 h-96 rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-fadeIn mb-2">
                    {/* Header */}
                    <div className="bg-[#DC2626] p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#DC2626]">
                                <i className="fas fa-robot text-sm"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">Trợ lý Siba</h3>
                                <p className="text-[10px] text-red-100 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
                                </p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 rounded-full w-6 h-6 flex items-center justify-center transition">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto bg-gray-50 text-sm space-y-3">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-3 py-2 rounded-2xl ${msg.sender === 'user'
                                    ? 'bg-[#DC2626] text-white rounded-tr-none'
                                    : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-white px-3 py-2 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Hỏi về thực đơn..."
                            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#DC2626]"
                        />
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="w-9 h-9 rounded-full bg-[#DC2626] text-white flex items-center justify-center hover:bg-[#b91c1c] disabled:opacity-50 transition"
                        >
                            <i className="fas fa-paper-plane text-xs"></i>
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button (Floating) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isOpen ? 'bg-gray-200 text-gray-600 rotate-90' : 'bg-gradient-to-r from-[#DC2626] to-orange-500 text-white animate-pulse-slow'
                    }`}
            >
                {isOpen ? <i className="fas fa-chevron-down text-xl"></i> : <i className="fas fa-robot text-2xl"></i>}
            </button>
        </div>
    );
};

export default AIChatBubble;
