import { useState, useRef, useEffect } from 'react';
import { chatWithAI } from './AI';
import { useLanguage } from '../../contexts/languageContext';

const ChatWidget = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const { language } = useLanguage(); // EN or AR

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  // Close chat on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const updatedMessages = [...chatHistory, { role: "user", content: userInput }];
    setChatHistory(updatedMessages);
    setUserInput("");
    setLoading(true);

    try {
      const aiReply = await chatWithAI(updatedMessages);
      setChatHistory([...updatedMessages, { role: "assistant", content: aiReply }]);
    } catch (err) {
      console.error("Chat error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  // Translations
  const isArabic = language === "AR";
  const translations = {
    openChat: isArabic ? "الدردشة مع الذكاء الاصطناعي" : "Chat with AI",
    closeChat: isArabic ? "إغلاق الدردشة" : "Close Chat",
    placeholder: isArabic ? "اكتب شيئًا..." : "Say something...",
    typing: isArabic ? "جارٍ الرد..." : "Typing...",
  };

  return (
    <div className={`fixed bottom-4 right-4 w-80 max-w-full z-50 ${isArabic ? "text-right" : "text-left"}`}>
      <div className="bg-white shadow-lg rounded-lg overflow-hidden border">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-2 bg-blue-500 text-white font-bold"
        >
          {isOpen ? translations.closeChat : translations.openChat}
        </button>

        {isOpen && (
          <div className="flex flex-col max-h-[70vh] min-h-[24rem] p-2">
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={msg.role === "user" ? "text-right" : "text-left"}>
                  <div className={`inline-block p-2 rounded-md max-w-full break-words ${
                    msg.role === "user" ? "bg-blue-200" : "bg-gray-200"
                  }`}>
                    <span>{msg.content}</span>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="text-left">
                  <div className="inline-block p-2 rounded-md bg-gray-200 animate-pulse">
                    <span>{translations.typing}</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="mt-2 flex">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 border px-2 py-1 rounded-l-md"
                placeholder={translations.placeholder}
                dir={isArabic ? "rtl" : "ltr"}
              />
              <button
                onClick={handleSend}
                className="bg-blue-500 text-white px-4 rounded-r-md"
              >
                {isArabic ? "إرسال" : "Send"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatWidget;
