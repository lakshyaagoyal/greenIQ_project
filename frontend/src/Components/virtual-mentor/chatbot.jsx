import React, { useState } from "react";
import axios from "axios";
import { IoMdSchool } from "react-icons/io";
import { BiRightArrow } from "react-icons/bi";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    const userMessage = { role: "user", content: question };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await axios.post(
        "/find-complexity",
        { prompt: question },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const botMessage = { role: "bot", content: response.data?.data?.content || "No response received." };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.warn("Chatbot error:", error);
      const botMessage = { role: "bot", content: "Sorry, I couldn't process your request. Please try again later." };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <div className="base-container py-[5vh] max-w-4xl mx-auto dark:text-dark-text transition-colors duration-200">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-dark-text mb-4">
          <span className="text-theme">AI</span> Assistant
        </h1>
        <p className="text-gray-500 dark:text-dark-muted">
          Ask any question and get an instant response from our AI assistant.
        </p>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-100 dark:border-dark-border overflow-hidden transition-colors">
        {/* Chat Messages */}
        <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-dark-bg">
          {messages.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <IoMdSchool className="text-6xl text-green-300 dark:text-green-400 mb-4" />
              <p className="text-gray-400 dark:text-dark-muted text-lg">Ask me anything!</p>
              <p className="text-gray-400 dark:text-dark-muted text-sm mt-1">Type your question below to get started.</p>
            </div>
          )}
          
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                msg.role === "user"
                  ? "bg-theme text-white rounded-br-sm"
                  : "bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text border border-gray-100 dark:border-dark-border rounded-bl-sm"
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border px-4 py-3 rounded-2xl rounded-bl-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-100 dark:border-dark-border bg-white dark:bg-dark-card">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              placeholder="Ask a question..."
              aria-label="Ask a question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="flex-1 outline-none bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border text-gray-700 dark:text-dark-text placeholder-gray-400 dark:placeholder-dark-muted rounded-xl px-4 py-3 text-sm focus:border-theme focus:ring-1 focus:ring-theme/30 transition-all"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="bg-theme text-white px-5 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center"
            >
              <BiRightArrow className="text-lg" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
