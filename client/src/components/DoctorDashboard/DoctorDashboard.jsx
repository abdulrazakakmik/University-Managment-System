import React, { useEffect, useRef, useState } from "react";
import { Navbar } from '../index';
import gsap from "gsap";
import AddChapter from './AddChapter';
import MyMaterials from './MyMaterials';
import MyCourses from './MyCourses';
import AddHomework from './AddHomework';
import Chat from './Chat'
import './Chat.css'

import useFetch from '../../hooks/useFetch';

export default function Dashboard() {
  const sidebarButtonRefs = useRef([]);
  const [activeSection, setActiveSection] = useState("Add Chapter");

  
  useEffect(() => {
    sidebarButtonRefs.current.forEach((btn) => {
      if (!btn) return;
      const handleMouseEnter = () => {gsap.to(btn, { x: 10, backgroundColor: "#111827", duration: 0.3 });};
      const handleMouseLeave = () => {gsap.to(btn, { x: 0, backgroundColor: "transparent", duration: 0.3 });};
      btn.addEventListener("mouseenter", handleMouseEnter);
      btn.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        btn.removeEventListener("mouseenter", handleMouseEnter);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      };
    });
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-gray-900 pt-[80px]">
      <Navbar />
      <aside className="w-full md:w-1/5 bg-white dark:bg-gray-800 p-4 shadow-md">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Dashboard</h2>
        </div>
        <nav className="space-y-3">
          {["Add Chapter", "My Materials", "My Courses", "Add Homework", "Chat"].map((label, i) => (
            <button
              key={label}
              ref={(el) => sidebarButtonRefs.current[i] = el}
              onClick={() => setActiveSection(label)}
              className={`block text-left text-sm w-full py-2 px-2 rounded transition-all ${
                activeSection === label ? "bg-gray-200 dark:bg-gray-700 font-bold text-primary underline" : "text-gray-600 dark:text-gray-300"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 space-y-6 text-gray-800 dark:text-white">
        {activeSection === "Add Chapter"  && <AddChapter /> }
        {activeSection === "My Materials" && <MyMaterials />}
        {activeSection === "My Courses"   && <MyCourses />  }
        {activeSection === "Add Homework" && <AddHomework />}
        {activeSection === "Chat" && <Chat room={1}/>}
      </main>
    </div>
  );
}
