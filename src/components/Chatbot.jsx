import React, { useState, useRef, useEffect } from 'react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hi there! 👋 Welcome . How can we help you elevate your brand today?', sender: 'bot' },
    ]);
    const [step, setStep] = useState(0);
    const [userData, setUserData] = useState({ service: '', mobile: '', email: '' });
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const services = [
        'Digital Strategy', 'Social Media', 'SEO & Content', 'Paid Ads', 'Web Dev', 'Brand Identity'
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    useEffect(() => {
        if (isOpen && step === 0 && messages.length === 1) {
            setTimeout(() => {
                const botMessage = {
                    id: Date.now(),
                    text: "Please select a service you are interested in:",
                    sender: 'bot',
                    isOptions: true,
                    options: services
                };
                setMessages((prev) => [...prev, botMessage]);
                setStep(1);
            }, 1500);
        }
    }, [isOpen, step, messages]);

    const handleOptionClick = (service) => {
        const userMessage = { id: Date.now(), text: service, sender: 'user' };
        setMessages((prev) => [...prev, userMessage]);
        setUserData({ ...userData, service });
        setStep(2);

        setTimeout(() => {
            setMessages((prev) => [...prev, {
                id: Date.now(),
                text: "Great choice! Could you please share your mobile number?",
                sender: 'bot'
            }]);
        }, 1000);
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages((prev) => [...prev, userMessage]);
        setInputValue('');

        if (step === 2) {
            setUserData({ ...userData, mobile: inputValue });
            setStep(3);
            setTimeout(() => {
                setMessages((prev) => [...prev, {
                    id: Date.now(),
                    text: "Thanks! Finally, what is your email address?",
                    sender: 'bot'
                }]);
            }, 1000);
        } else if (step === 3) {
            const finalData = { ...userData, email: inputValue };
            setUserData(finalData);
            setStep(4);

            console.log('Lead captured:', finalData);

            setTimeout(() => {
                setMessages((prev) => [...prev, {
                    id: Date.now(),
                    text: "Perfect! I've sent your details to our team. An team will contact you shortly...😊",
                    sender: 'bot'
                }]);
            }, 1000);
        }
    };

    return (
        <>
            <button
                className={`chat-toggle ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? '✕' : '💬'}
            </button>

            <div className={`chat-window ${isOpen ? 'open' : ''}`}>
                <div className="chat-header">
                    <div className="chat-title">
                        <span className="status-dot"></span>
                        Nebula Assistant
                    </div>
                    <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                <div className="chat-messages">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
                            <div className={`message ${msg.sender}`}>
                                <div className="message-content">{msg.text}</div>
                            </div>
                            {msg.isOptions && (
                                <div className="options-grid">
                                    {msg.options.map(option => (
                                        <button
                                            key={option}
                                            className="option-btn"
                                            onClick={() => handleOptionClick(option)}
                                            disabled={step !== 1}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <form className="chat-input-area" onSubmit={handleSend}>
                    <input
                        type="text"
                        placeholder={step === 2 ? "Enter mobile..." : step === 3 ? "Enter email..." : "Type a message..."}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        disabled={step === 1 || step === 4}
                    />
                    <button type="submit" disabled={!inputValue.trim() || step === 1 || step === 4}>
                        ➤
                    </button>
                </form>
            </div>

            <style>{`
        .chat-toggle {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--gradient-main);
          color: white;
          font-size: 1.5rem;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
          z-index: 1001;
          transition: transform 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .chat-toggle:hover {
          transform: scale(1.1);
        }
        .chat-toggle.open {
          transform: rotate(90deg);
        }
        .chat-window {
          position: fixed;
          bottom: 7rem;
          right: 2rem;
          width: 350px;
          height: 500px;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1rem;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          z-index: 1000;
          opacity: 0;
          transform: translateY(20px) scale(0.95);
          pointer-events: none;
          transition: all 0.3s;
        }
        .chat-window.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: all;
        }
        .chat-header {
          padding: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .chat-title {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .status-dot {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
        }
        .close-btn {
          color: var(--text-secondary);
        }
        .chat-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .message-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .message-wrapper.bot {
          align-items: flex-start;
        }
        .message-wrapper.user {
          align-items: flex-end;
        }
        .message {
          max-width: 80%;
        }
        .message-content {
          padding: 0.8rem 1rem;
          border-radius: 1rem;
          font-size: 0.9rem;
        }
        .bot .message-content {
          background: rgba(255, 255, 255, 0.05);
        }
        .user .message-content {
          background: var(--gradient-main);
          color: white;
        }
        .options-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          width: 100%;
        }
        .option-btn {
          padding: 0.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.5rem;
          color: var(--accent-blue);
          font-size: 0.8rem;
          transition: all 0.2s;
        }
        .option-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.1);
        }
        .option-btn:disabled {
          opacity: 0.5;
        }
        .chat-input-area {
          padding: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          gap: 0.5rem;
        }
        .chat-input-area input {
          flex: 1;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.8rem;
          border-radius: 0.5rem;
          color: white;
          outline: none;
        }
        .chat-input-area button {
          background: var(--accent-purple);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .chat-input-area button:disabled {
          opacity: 0.5;
        }
      `}</style>
        </>
    );
};

export default Chatbot;
