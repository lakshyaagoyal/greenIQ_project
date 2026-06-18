import React, { useState, useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { useNavigate } from "react-router";

import primaryImage from "../../assets/primary-background.png";
import Demo from "../../assets/demo.jpg";
import Chatbot from "../../assets/chatbot.png";
import * as Links from "./Links";
import Container from "./Container";
import { GetUserQuery } from "../../api/user";
import { useTheme } from "../../context/ThemeContext";

import { BiRightArrow } from "react-icons/bi";
import { ImCross } from "react-icons/im";
import {
  FaGraduationCap, FaChalkboardTeacher, FaLaptopCode,
  FaVideo, FaClipboardCheck, FaRocket, FaUsers,
  FaBookOpen, FaChartLine, FaHandshake, FaMoon, FaSun,
  FaArrowRight, FaCheckCircle, FaStar
} from "react-icons/fa";
import { IoMdSchool } from "react-icons/io";

const MapCommunities = React.lazy(() => import("./Mapbox/MapCommunities"));

import { AskSathiChatBot } from "../../api/virtual-mentor";

const features = [
  { icon: <FaLaptopCode className="text-2xl" />, title: "Interactive Courses", desc: "Hands-on learning with real-time feedback and progress tracking", color: "from-emerald-500 to-green-600" },
  { icon: <FaChalkboardTeacher className="text-2xl" />, title: "Expert Mentors", desc: "1:1 mentorship from qualified educators in every subject", color: "from-blue-500 to-indigo-600" },
  { icon: <FaClipboardCheck className="text-2xl" />, title: "Smart Assessments", desc: "Adaptive tests that identify strengths and areas for improvement", color: "from-purple-500 to-pink-600" },
  { icon: <FaVideo className="text-2xl" />, title: "Live Classes", desc: "Interactive video sessions with real-time doubt resolution", color: "from-orange-500 to-red-600" },
  { icon: <FaChartLine className="text-2xl" />, title: "Progress Tracking", desc: "Detailed analytics to monitor academic growth over time", color: "from-cyan-500 to-teal-600" },
  { icon: <FaUsers className="text-2xl" />, title: "Peer Learning", desc: "Collaborate with fellow students in discussion forums", color: "from-rose-500 to-pink-600" },
];

const stats = [
  { icon: "🎓", value: "10,000+", label: "Active Students", color: "emerald" },
  { icon: "👨‍🏫", value: "500+", label: "Expert Mentors", color: "blue" },
  { icon: "📚", value: "1,000+", label: "Courses Available", color: "purple" },
  { icon: "🏆", value: "50+", label: "Awards Won", color: "amber" },
];

const partners = ["Education Ministry", "TechForGood", "RuralEd Foundation", "Skill India", "Digital Learning Hub"];

const Landing = () => {
  const [dropDown, setDropDown] = useState(false);
  const data = GetUserQuery();
  const [user, setuser] = useState();
  const [chatbot, setChatbot] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setChatLoading(true);
    try {
      const response = await AskSathiChatBot(question);
      setAnswer(response.data?.content || "No response received.");
    } catch (error) {
      console.warn(error);
      const fallbackAnswers = [
        "GreenIQ is an e-learning platform designed to bridge the educational gap in rural areas.",
        "Students can access curated learning materials, take assessments, and connect with expert mentors.",
        "You can register for free at GreenIQ and start learning immediately!",
        "We offer courses across multiple subjects including Mathematics, Science, and English.",
        "GreenIQ provides 1:1 mentorship, daily monitoring, and progress tracking.",
      ];
      const randomAnswer = fallbackAnswers[Math.floor(Math.random() * fallbackAnswers.length)];
      setAnswer(error.response?.status === 401
        ? "Please log in to use the AI assistant. In the meantime: " + randomAnswer
        : randomAnswer);
    } finally {
      setChatLoading(false);
    }
  };

  useEffect(() => {
    setuser(data?.data);
  }, [data.data]);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg transition-colors duration-200">
      {/* ===== Hero Section ===== */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-dark-bg dark:to-gray-900"
        style={{ backgroundImage: `url(${primaryImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <FaStar className="text-xs" />
              Empowering Rural Education Through Technology
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-500">
                <Typewriter
                  words={["Learn Concepts", "Find Resources", "Appear For Tests", "Track Progress", "1:1 Mentorship", "Resolve Doubts"]}
                  loop
                  cursor
                  cursorStyle="|"
                  typeSpeed={120}
                  deleteSpeed={80}
                  delaySpeed={1200}
                />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-dark-muted mb-10 max-w-xl mx-auto leading-relaxed">
              Bridging the educational gap with interactive courses, expert mentorship, and smart assessments — all under one roof.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={user ? (user.role === "student" ? "/user/courses" : "/mentor/classroom") : "/register"}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 dark:shadow-emerald-900/30 hover:shadow-xl transition-all duration-200 group"
              >
                Get Started Free
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white dark:bg-dark-card text-gray-700 dark:text-dark-text font-medium rounded-xl border border-gray-200 dark:border-dark-border hover:border-gray-300 dark:hover:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-200 dark:bg-emerald-800/20 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-green-200 dark:bg-green-800/20 rounded-full blur-3xl opacity-30" />
      </section>

      {/* ===== Features Grid ===== */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose <span className="text-emerald-600">GreenIQ</span>?
            </h2>
            <p className="text-gray-500 dark:text-dark-muted max-w-2xl mx-auto text-lg">
              Everything you need to excel in your academic journey, all in one platform.
            </p>
            <div className="mt-4 w-20 h-1 bg-emerald-500 rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="group relative bg-white dark:bg-dark-bg rounded-2xl border border-gray-100 dark:border-dark-border p-8 hover:shadow-xl hover:border-emerald-200 dark:hover:border-emerald-800 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} bg-opacity-10 flex items-center justify-center text-white mb-5 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-gray-500 dark:text-dark-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-green-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-emerald-100 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =CTA Section = */}
      <section className="py-20 md:py-28 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-dark-border">
                <img src={Demo} alt="GreenIQ demo" className="w-full h-auto object-cover" />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Your School at your Doorstep!
              </h2>
              <p className="text-gray-600 dark:text-dark-muted text-lg leading-relaxed mb-8">
                Inform your friends and join us on this journey of self-discovery. Learn, build, create and innovate all under one roof. GreenIQ is here for everyone.
              </p>
              <div className="space-y-3 mb-8">
                {["Access 1000+ courses across all subjects", "Learn from qualified educators and industry experts", "Track your progress with detailed analytics", "Connect with a community of fellow learners"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700 dark:text-dark-text">
                    <FaCheckCircle className="text-emerald-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 group"
              >
                Get Started Free
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Partners Section ===== */}
      <section className="py-16 bg-gray-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">
            Our Partners & Sponsors
          </h2>
          <p className="text-gray-500 dark:text-dark-muted text-center mb-10">
            Trusted by leading educational organizations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {partners.map((partner, i) => (
              <div key={i} className="bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl p-6 text-center hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-800 transition-all duration-300 group">
                <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl">🤝</span>
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-dark-text">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <IoMdSchool className="text-white text-lg" />
                </div>
                <span className="text-xl font-bold text-white">
                  Green<span className="text-emerald-400">IQ</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Bridging the educational gap in rural areas through technology. Learn, grow, and succeed with GreenIQ.
              </p>
            </div>
            <div className="md:col-span-2 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {Links.Footer_1_Links.map((obj, id) => (
                    <li key={id}>
                      <Link to={obj.path} className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                        {obj.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Policies</h4>
                <ul className="space-y-2">
                  {Links.Footer_2_Links.map((obj, id) => (
                    <li key={id}>
                      <Link to={obj.path} className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                        {obj.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex gap-4">
              {Links.SocialLinks.map((obj, id) => (
                <Link
                  key={id}
                  to=""
                  className="w-10 h-10 rounded-xl border border-gray-700 text-gray-400 hover:border-emerald-500 hover:text-emerald-400 hover:bg-emerald-900/20 flex items-center justify-center transition-all"
                >
                  {obj.icon}
                </Link>
              ))}
            </div>
            <p className="text-sm text-gray-500">© GreenIQ 2023 | All rights reserved</p>
          </div>
        </div>
      </footer>

      {/* ===== Chatbot ===== */}
      <section>
        <button
          aria-label="Open chatbot"
          className="w-14 h-14 rounded-2xl fixed bottom-6 right-6 z-50 shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer bg-emerald-600 flex items-center justify-center"
          onClick={() => setChatbot(true)}
        >
          <img className="w-10 h-10" src={Chatbot} alt="Chatbot" />
        </button>
        {chatbot && (
          <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-white dark:bg-dark-card rounded-2xl shadow-2xl border border-gray-100 dark:border-dark-border overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-dark-border bg-gradient-to-r from-emerald-600 to-green-600">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <IoMdSchool className="text-white text-sm" />
                </div>
                <span className="font-semibold text-white text-sm">Sathi AI Assistant</span>
              </div>
              <button type="button" onClick={() => { setChatbot(false); setAnswer(""); setQuestion(""); }} className="text-white/80 hover:text-white transition p-1">
                <ImCross className="text-xs" />
              </button>
            </div>
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-dark-bg">
              {!answer && !chatLoading && (
                <div className="text-center text-gray-400 text-sm mt-12">
                  <IoMdSchool className="text-4xl mx-auto mb-2 text-emerald-300" />
                  <p>Ask me anything about GreenIQ!</p>
                </div>
              )}
              {question && (
                <div className="flex justify-end">
                  <div className="bg-emerald-600 text-white text-sm px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[80%]">{question}</div>
                </div>
              )}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-dark-border text-gray-500 text-sm px-4 py-2.5 rounded-2xl rounded-bl-sm italic">
                    <span className="animate-pulse">Thinking...</span>
                  </div>
                </div>
              )}
              {answer && !chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-dark-border text-gray-700 dark:text-dark-text text-sm px-4 py-2.5 rounded-2xl rounded-bl-sm max-w-[80%]">{answer}</div>
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="p-3 border-t border-gray-100 dark:border-dark-border flex gap-2">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-1 outline-none bg-gray-100 dark:bg-dark-border text-gray-700 dark:text-dark-text placeholder-gray-400 rounded-xl px-4 py-2.5 text-sm"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button type="submit" disabled={chatLoading} className="bg-emerald-600 text-white px-4 rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition flex items-center justify-center">
                <BiRightArrow />
              </button>
            </form>
          </div>
        )}
      </section>
    </div>
  );
};

export default Landing;
