import React, { useState } from 'react';
import { DEMO_PACKAGES } from '../data/demoData';
import './Chatbot.css';

function getDemoReply(question) {
  const q = question.toLowerCase();

  if (q.includes('best place') || q.includes('where to visit') || q.includes('top')) {
    return "Top highlights in Sri Lanka include Sigiriya Lion Rock, Ella's Nine Arch Bridge, the sacred city of Kandy, whale watching in Mirissa, historic Galle Fort, and leopard safaris in Yala National Park. Check out our Packages page to see ready-made itineraries!";
  }
  if (q.includes('5 day') || q.includes('five day') || q.includes('itinerary') || q.includes('plan')) {
    return "Our 5-day 'Cultural Triangle & Sigiriya' package ($1,450) covers Sigiriya Lion Rock, Pidurangala sunrise, Dambulla Cave Temple, and Kandy's Temple of the Tooth with private transfers. Prefer something unique? Try our Custom Package Builder!";
  }
  if (q.includes('honeymoon') || q.includes('romantic') || q.includes('couple')) {
    return "For couples, we recommend pairing the misty tea estates of Ella with the golden coast of Mirissa and boutique stays inside Galle Fort. Our 'Southern Coast & Whale Escape' (3 days, $890) and 'Misty Highlands & Ella Retreat' (4 days, $1,180) are guest favorites.";
  }
  if (q.includes('budget') || q.includes('cheap') || q.includes('price') || q.includes('cost')) {
    const priced = [...DEMO_PACKAGES].sort((a, b) => a.price - b.price);
    const lowest = priced[0];
    return `Our showcase packages start from $${lowest.price} (${lowest.title}, ${lowest.days} days) up to $3,250 for the 10-day Grand Ceylon Island Odyssey. You can also estimate a tailored budget in our Custom Package Builder.`;
  }
  if (q.includes('adventure') || q.includes('hike') || q.includes('safari') || q.includes('wildlife')) {
    return "Adventure lovers will enjoy hiking Little Adam's Peak & Pidurangala, riding the hill-country train to Ella, whale watching in Mirissa, and spotting leopards in Yala National Park. Explore our 'Misty Highlands & Ella Retreat' or 'Grand Ceylon Island Odyssey'!";
  }
  if (q.includes('contact') || q.includes('book') || q.includes('inquiry')) {
    return "In this standalone demo showcase, you can explore all packages, estimate custom itineraries in the Custom Package Builder, and submit a sample inquiry via the Contact Us page (saved locally in your browser).";
  }

  return "I'm your Ceylon TravelMate demo assistant! Ask me about the best places in Sri Lanka, 5-day itineraries, honeymoon escapes, budget packages, or adventure trips — or browse our curated Packages and Custom Trip Builder.";
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendText = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const newMessages = [...messages, { text: trimmed, sender: 'user', timestamp: new Date() }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const botMessage = getDemoReply(trimmed);
      setMessages((prev) => [...prev, { text: botMessage, sender: 'bot', timestamp: new Date() }]);
      setIsLoading(false);
    }, 450);
  };

  const handleSend = () => {
    sendText(input);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleQuickSuggestion = (suggestion) => {
    sendText(suggestion);
  };

  const suggestions = [
    "Best places to visit in Sri Lanka",
    "Plan a 5 day trip",
    "Honeymoon destinations",
    "Budget travel packages",
    "Adventure trips",
  ];

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
      <div className="chat-icon" onClick={toggleChat}>
        <img src="/images/Ai.png" alt="AI Assist" className="icon-img" />
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <div className="header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L14.5 9L21 11.5L14.5 14L12 21L9.5 14L3 11.5L9.5 9L12 3Z" fill="#10B981" />
            </svg>
            <span>AI Assist (Demo)</span>
          </div>
          <button className="close-btn" onClick={toggleChat}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="chat-body">
          {messages.length === 0 ? (
            <div className="welcome-section">
              <div className="orb-container">
                <div className="orb-glow"></div>
                <img src="/images/Ai.png" alt="AI" className="ai-orb" />
              </div>
              <p className="welcome-text">What do you want to know about your Sri Lanka trip?</p>

              <div className="suggestions-list">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="messages-container" style={{ paddingTop: '20px' }}>
              {messages.map((msg, index) => (
                <div key={index} className={`chat-message ${msg.sender === 'user' ? 'user' : 'bot'}`}>
                  <div className="message-content">
                    <div className="message-text">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="chat-message bot">
                  <div className="message-content" style={{ padding: '12px 20px', background: '#f9fafb' }}>
                    <div className="typing-indicator" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="chat-footer">
          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
            />
            <div className="input-actions">
              <button className="topics-btn" onClick={() => setMessages([])} type="button">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3L14.5 9L21 11.5L14.5 14L12 21L9.5 14L3 11.5L9.5 9L12 3Z" fill="#10B981" />
                </svg>
                Topics
              </button>
              <button
                className={`send-btn ${input.trim() ? 'active' : ''}`}
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
