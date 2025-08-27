// Chat.jsx
import React, { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import io from "socket.io-client";
import StudentsList from "./StudentsList";
import { img7, img8 } from "../../assets/index";

const socket = io.connect("http://localhost:4000");

function Chat() {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const doctor_id = Cookies.get("id");
  const sender_role = Cookies.get("role");
  const username = Cookies.get("username");

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    const trimmedMessage = currentMessage.trim();
    if (trimmedMessage !== "" && selectedStudent) {
      const room = 1;
      const now = new Date();
      const sent_at = now.toISOString().replace("T", " ").split(".")[0]; // "YYYY-MM-DD HH:MM:SS"

      const messageData = {
        student_id: selectedStudent.student_id,
        doctor_id,
        message: trimmedMessage,
        sender_role,
        room,
        author: username,
        sent_at,
      };

      await socket.emit("send_message", messageData);
      setMessageList((list) => [...list, messageData]);
      setCurrentMessage("");

      try {
        await axios.post("http://localhost:4000/university/addMessage", { messageData });
      } catch (err) {
        console.error("Failed to store message:", err);
      }
    }
  };

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedStudent) return;
      try {
        const res = await axios.get(`http://localhost:4000/university/getMessage/${selectedStudent.student_id}`);
        if (Array.isArray(res.data)) {
          setMessageList(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      }
    };

    fetchMessages();
  }, [selectedStudent]);

  useEffect(() => {
    if (selectedStudent) {
      socket.emit("join_room", 1);
      const handleReceiveMessage = (data) => {
        if (data.author !== username) {
          setMessageList((list) => [...list, data]);
        }
      };

      socket.on("receive_message", handleReceiveMessage);

      return () => {
        socket.off("receive_message", handleReceiveMessage);
      };
    }
  }, [selectedStudent]);

  useEffect(() => {
    scrollToBottom();
  }, [messageList]);

  return (
    <div className="h-min-screen flex flex-col">
      <h1 className="text-7xl mb-10">Chatting Section</h1>
      <div className="flex">
        <div className="w-1/3 overflow-y-auto">
          <StudentsList
            selectedStudent={selectedStudent}
            setSelectedStudent={setSelectedStudent}
            setMessageList={setMessageList}
          />
        </div>

        <div className="w-2/3 flex flex-col">
          {selectedStudent ? (
            <div className="flex flex-col flex-grow p-4">
              <div className="p-4 shadow-md rounded-2xl mb-2 dark:text-white bg-white dark:bg-[#1F2937]">
                <p className="text-xl font-semibold">Chat with {selectedStudent.student_name}</p>
              </div>
              <div className="flex-grow relative overflow-y-scroll h-[60vh] mt-5 pr-5 dark:text-white bg-white dark:bg-[#1F2937] p-4 rounded-2xl shadow-inner mb-2">
                {messageList.map((msg, index) => {
                  const isStudent = msg.sender_role === "student";
                  const previousMsg = messageList[index - 1];
                  const isSameSenderAsPrevious = previousMsg && previousMsg.sender_role === msg.sender_role;

                  // Clean timestamp (in case backend sends full ISO)
                  const rawTime = msg.sent_at || msg.time || "";
                  const timestamp = rawTime.replace("T", " ").split(".")[0];

                  return (
                    <div key={index} className={`flex ${isStudent ? "justify-end" : "justify-start"} mb-1`}>
                      {!isStudent && !isSameSenderAsPrevious && (
                        <img src={img7} className="object-cover absolute h-8 w-8 rounded-full mt-3" alt="doctor" />
                      )}

                      <div className={`flex flex-col ${isStudent ? "items-end" : "items-start"} ml-2 mr-2`}>
                        <div
                          className={`w-fit mt-1 py-2 px-4 text-white text-sm ${
                            isStudent
                              ? "bg-blue-400 rounded-bl-3xl rounded-tl-3xl rounded-tr-xl mr-8"
                              : "bg-gray-400 rounded-br-3xl rounded-tr-3xl rounded-tl-xl ml-8"
                          }`}
                        >
                          {msg.message}
                          <div className="text-xs mt-1">
                            <span>{timestamp}</span>
                          </div>
                        </div>
                      </div>

                      {isStudent && !isSameSenderAsPrevious && (
                        <img src={img8} className="object-cover absolute h-8 w-8 rounded-full mt-3" alt="student" />
                      )}
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
              <div className="flex mt-auto">
                <input
                  type="text"
                  value={currentMessage}
                  placeholder="Type a message..."
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  className="flex-grow border rounded-l-md px-4 py-2 text-black"
                />
                <button
                  onClick={sendMessage}
                  className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600 transition"
                >
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Select a student to start chatting.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chat;
