// ChattingClient.jsx
import { useEffect, useState, useRef } from 'react'
import io from 'socket.io-client'
import Cookies from "js-cookie";
import axios from 'axios'
import { ChattingDoctors } from './index'
import { img1, img2, img3, img6, img7, img8, img4, img5, img9 } from '../assets/index'

export default function ChattingClient() {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const student_id = Cookies.get("id");
  const sender_role = Cookies.get("role");
  const username = Cookies.get("username");

  const messagesEndRef = useRef(null);
  const socket = io.connect('http://localhost:4000');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    const trimmedMessage = currentMessage.trim();
    if (trimmedMessage !== "" && selectedDoctor) {
      const room = 1;
      const now = new Date();

      const year = now.getFullYear();
      const month = (now.getMonth() + 1).toString().padStart(2, '0'); 
      const day = now.getDate().toString().padStart(2, '0');

      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');

      const time = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

      const messageData = {
        student_id,
        doctor_id: selectedDoctor.doctor_id,
        message: trimmedMessage,
        sender_role,
        room,
        author: username,
        time,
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
      if (!selectedDoctor) return;
      try {
        const res = await axios.get(`http://localhost:4000/university/getMessage2/${selectedDoctor.doctor_id}`);
        if (Array.isArray(res.data)) {
          setMessageList(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      }
    };

    fetchMessages();
  }, [selectedDoctor]);

  useEffect(() => {
    if (selectedDoctor) {
      socket.emit("join_room", 1);
      console.log("Now I'm in room 1")

      const handleReceiveMessage = (data) => {
        console.log(data)
        if (data.author !== username) {
          setMessageList((list) => [...list, data]);
        }
      };

      socket.on("receive_message", handleReceiveMessage);

      return () => {
        socket.off("receive_message", handleReceiveMessage);
      };
    }
  }, [messageList]);
  return (
    <div className='mx-8 my-8'>
      <div className="container mx-auto shadow-lg">
        <div className="px-5 py-5 flex rounded-2xl mb-2 justify-between items-center dark:text-white bg-white dark:bg-[#1F2937] border-primary border-b-2">
          <div className="font-semibold text-2xl">Chat Section</div>
        </div>

        <div className="flex rounded-2xl flex-row justify-between dark:text-white bg-white dark:bg-[#1F2937]">
          <div className="flex flex-col w-2/5 border-r-2 overflow-y-auto">
            <div className="border-b-2 py-4 px-2">
              <input type="text" placeholder="search chatting" className="py-2 px-2 border-2 border-gray-200 rounded-2xl w-full" />
            </div>
            <ChattingDoctors 
              selectedDoctor={selectedDoctor}
              setSelectedDoctor={setSelectedDoctor}
              setMessageList={setMessageList}
            />
          </div>

          <div className="w-full px-5 flex flex-col h-[100vh]">
            <div ref={messagesEndRef} />
            <div className="flex-1 overflow-y-auto mt-5 pr-5">
              {messageList.map((msg, index) => {
                const isDoctor = msg.sender_role === "doctor";
                const previousMsg = messageList[index - 1];
                const isSameSenderAsPrevious = previousMsg && previousMsg.sender_role === msg.sender_role;

                const timestamp = msg.sent_at
                  ? msg.sent_at.split(".")[0]
                  : msg.time;

                return (
                  <div key={index} className={`flex relative ${isDoctor ? "justify-end" : "justify-start"} mb-1`}>
                    {!isDoctor && !isSameSenderAsPrevious && (
                      <img src={img8} className="object-cover absolute h-8 w-8 rounded-full mt-3" alt="student" />
                    )}

                    <div className={`flex flex-col ${isDoctor ? "items-end" : "items-start"} ml-2 mr-2`}>
                      <div
                        className={`w-fit mt-1 py-2 px-4 text-white text-sm ${
                          isDoctor
                            ? `bg-blue-400 rounded-bl-3xl rounded-tl-3xl rounded-tr-xl mr-8`
                            : `bg-gray-400 rounded-br-3xl rounded-tr-3xl rounded-tl-xl ml-8`
                        }`}
                      >
                        {msg.message}
                        <div className="text-xs mt-1">
	                        <span>{timestamp}</span> 
	                      </div>
                      </div>
                    </div>

                    {isDoctor && !isSameSenderAsPrevious && (
                      <img src={img7} className="object-cover absolute h-8 w-8 rounded-full mt-3" alt="doctor" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="py-5">
              <div className="flex gap-2">
                <input 
                  className="flex-1 text-black bg-gray-300 py-3 px-3 rounded-xl" 
                  type="text" 
                  placeholder="type your message here..." 
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                />
                <input 
                  className="bg-third transition delay-400 hover:bg-primary text-white px-5 rounded-xl cursor-pointer" 
                  type="submit" 
                  value="Send"
                  onClick={sendMessage}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
