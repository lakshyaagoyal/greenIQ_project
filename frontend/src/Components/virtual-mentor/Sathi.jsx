import React, { useState } from "react";
import { AskSathiChatBot } from "../../api/virtual-mentor";
import SendIcon from "@mui/icons-material/Send";
import { IoMdSchool } from "react-icons/io";
function Sathi() {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (inputMessage.trim() === "") return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: inputMessage },
    ];

    setMessages(updatedMessages);
    setInputMessage("");

    const response = await AskSathiChatBot(inputMessage);
    const updatedMessagesWithChatbot = [
      ...updatedMessages,
      { role: "chatbot", content: response.data.content },
    ];
    setMessages(updatedMessagesWithChatbot);
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="base-container py-[5vh] flex flex-col justify-center items-center dark:text-dark-text transition-colors duration-200">
      <h1 className="text-5xl font-merri text-theme">Sathi Chatbot</h1>
      <p className="my-5 font-comf dark:text-dark-muted">Welcome to sathi, your personalized chatbot. Ask any question and get the instant reply</p>
        
      <div className="flex-grow flex flex-col items-center justify-center my-10 w-full max-w-[900px]">
        <div className="border dark:border-dark-border p-4 rounded-lg shadow-lg dark:shadow-gray-900/30 w-full h-full dark:bg-dark-card transition-colors">
          <div className="border dark:border-dark-border p-2 h-[50vh] overflow-y-auto" style={{ maxHeight: "400px" }}>
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 dark:text-dark-muted">
                <IoMdSchool className="text-6xl text-green-300 dark:text-green-400 mb-4" />
                <p className="text-lg">Start a conversation with Sathi!</p>
              </div>
            )}
            {messages.map((message, index) => (
              <div key={index} className={`mb-2 ${message.role === "user" ? "text-right" : ""}`}>
                <div className={`p-2 rounded-lg inline-block ${
                  message.role === "user"
                    ? "bg-blue-200 dark:bg-blue-900/50 text-gray-800 dark:text-dark-text"
                    : "bg-green-200 dark:bg-green-900/50 text-gray-800 dark:text-dark-text"
                }`}>
                  {message.role === "chatbot" ? (
                    <div className="flex items-center">
                      <img
                        style={{ width: "40px", height: "40px" }}
                        src="https://www.iconarchive.com/download/i143625/iconarchive/robot-avatar/Blue-1-Robot-Avatar.1024.png"
                        alt="Chatbot Avatar"
                      />
                      <span className="ml-2">{message.content}</span>
                    </div>
                  ) : (
                    message.content
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex">
            <input type="text" className="flex-grow border dark:border-dark-border rounded p-2 mr-2 outline-none dark:bg-dark-bg dark:text-dark-text transition-colors"
              placeholder="Type a message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyUp={handleKeyPress} />
            <SendIcon size={20} style={{ marginTop: "10px", color: "green" }}
              color="green"
              onClick={sendMessage} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sathi;
