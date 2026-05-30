import React, { useState } from "react";
import axios from "axios";

const Chatbot = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleQuestionChange = (e) => {
    setQuestion(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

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
      setAnswer(response.data?.data?.content || "No response received.");
    } catch (error) {
      console.error(error);
      setAnswer("Sorry, I couldn't process your request. Please try again later.");
    }
  };

  return (
    <div>
      <div className="chatbot">
        <div className="chat">
          {/* Display chat messages here */}
          {answer && (
            <div className="chat-message">
              <strong>User:</strong> {question}
            </div>
          )}
          {answer && (
            <div className="chat-message">
              <strong>Chatbot:</strong> {answer}
            </div>
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="chat-form">
        <input
          type="text"
          placeholder="Ask a question"
          aria-label="Ask a question"
          value={question}
          onChange={handleQuestionChange}
          className="chat-input"
        />
        <button type="submit" className="chat-button">
          Ask
        </button>
      </form>
    </div>
  );
};

export default Chatbot;
