import React, { useState, useRef, useEffect } from 'react';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'Hi there! I noticed you are setting up your local environment. Need help with the `.env` variables?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);
        setTimeout(() => {
            let responseText = "I'm not sure about that context yet. Try asking about the VPN or Figma setup.";
            const lowerInput = userMsg.text.toLowerCase();
            if (lowerInput.includes('vpn')) responseText = "For the VPN, just install Tailscale and login with your Okta SSO. The configs are auto-applied.";
            else if (lowerInput.includes('figma')) responseText = "I've pinned the 'Design System V2' file to your dashboard. Avoid the 'V1 Legacy' folder—it's from 2024.";
            else if (lowerInput.includes('who')) responseText = "For design questions, Sarah (your mentor) is the best contact.";
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: responseText }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
            {isOpen && (
                <div
                    className="w-96 h-[500px] mb-4 flex flex-col overflow-hidden rounded-2xl shadow-2xl"
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-accent)' }}
                >
                    {/* Header */}
                    <div className="p-4 flex justify-between items-center" style={{ background: 'var(--bg-sidebar)', borderBottom: '1px solid rgba(0,95,255,0.15)' }}>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }}></div>
                            <span className="font-semibold text-sm" style={{ color: 'var(--text-sidebar)' }}>Onboarding Companion</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>✕</button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className="max-w-[80%] p-3 text-sm"
                                    style={msg.sender === 'user'
                                        ? { background: 'var(--bg-sidebar)', color: 'var(--text-sidebar)', borderRadius: '1rem 1rem 2px 1rem' }
                                        : { background: 'var(--bg-card)', color: 'var(--text-primary)', borderRadius: '1rem 1rem 1rem 2px', border: '1px solid var(--border)' }
                                    }
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="p-3 text-sm" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: '1rem 1rem 1rem 2px' }}>
                                    <span className="animate-pulse">●</span> <span className="animate-pulse delay-75">●</span> <span className="animate-pulse delay-150">●</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-4" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-card)' }}>
                        <div className="relative">
                            <input
                                type="text"
                                className="w-full rounded-full px-4 py-2 text-sm focus:outline-none"
                                style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                                placeholder="Ask anything..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                                onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                            />
                            <button
                                onClick={handleSend}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                                style={{ color: 'var(--accent)' }}
                                disabled={!input.trim()}
                            >➝</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-xl hover:scale-105 transition-transform"
                style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}
            >
                {isOpen ? '✕' : '✦'}
            </button>
        </div>
    );
};

export default ChatWidget;
