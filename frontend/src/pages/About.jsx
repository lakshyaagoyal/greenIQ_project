import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGraduationCap, FaChalkboardTeacher, FaLaptopCode,
  FaHandshake, FaAward, FaLightbulb, FaHeart, FaUsers,
  FaRocket, FaBookOpen, FaGlobeAmericas
} from "react-icons/fa";
import { IoMdSchool } from "react-icons/io";

const milestones = [
  { year: "2020", title: "The Beginning", desc: "GreenIQ was founded with a vision to democratize education in rural India." },
  { year: "2021", title: "First 100 Students", desc: "Reached 100 active students across 5 partner schools in underserved communities." },
  { year: "2022", title: "Mentorship Program", desc: "Launched 1:1 mentorship program connecting students with expert educators." },
  { year: "2023", title: "AI-Powered Learning", desc: "Introduced Sathi AI assistant and adaptive assessment engine." },
  { year: "2024", title: "500+ Students & Growing", desc: "Expanded to 500+ students, 50+ mentors, and 100+ courses across 7 departments." },
];

const values = [
  { icon: <FaLightbulb className="text-3xl" />, title: "Innovation", desc: "Leveraging technology to create engaging learning experiences." },
  { icon: <FaHeart className="text-3xl" />, title: "Inclusivity", desc: "Quality education accessible to every student, regardless of background." },
  { icon: <FaHandshake className="text-3xl" />, title: "Community", desc: "Building a supportive ecosystem of learners, mentors, and educators." },
  { icon: <FaAward className="text-3xl" />, title: "Excellence", desc: "High standards in curriculum design, teaching, and student outcomes." },
];

const About = () => {
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  const stats = [
    { label: "Students", value: "500+", icon: "🎓" },
    { label: "Mentors", value: "50+", icon: "👨‍🏫" },
    { label: "Courses", value: "100+", icon: "📚" },
    { label: "Tests Created", value: "200+", icon: "📝" },
    { label: "Partner Schools", value: "25+", icon: "🏫" },
    { label: "Cities Reached", value: "15+", icon: "🌍" },
  ];

  const team = [
    { name: "Dr. Priya Sharma", role: "Founder & CEO", image: "https://randomuser.me/api/portraits/women/44.jpg", bio: "15+ years in education technology. Ph.D. in Educational Psychology from Stanford." },
    { name: "Prof. Amit Verma", role: "Head of Education", image: "https://randomuser.me/api/portraits/men/32.jpg", bio: "Former Dean at IIT Delhi. Expert in curriculum design and pedagogical innovation." },
    { name: "Ms. Neha Patel", role: "Technology Lead", image: "https://randomuser.me/api/portraits/women/68.jpg", bio: "Full-stack developer and AI enthusiast. Previously at Google and Microsoft." },
    { name: "Mr. Rajesh Kumar", role: "Operations Manager", image: "https://randomuser.me/api/portraits/men/75.jpg", bio: "10+ years managing large-scale education programs across 5 states." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-dark-bg dark:to-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-white/5 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 text-sm">
              <IoMdSchool className="text-lg" />
              <span>Empowering Education Since 2020</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              About <span className="text-yellow-300">GreenIQ</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl leading-relaxed text-white/90">
              We're on a mission to bridge the educational gap — bringing world-class learning, 
              personalized mentorship, and modern technology to every student, everywhere.
            </p>
            <div className="flex gap-4 mt-10">
              <Link to="/register" className="inline-block bg-white text-green-700 font-bold px-8 py-3.5 rounded-full hover:bg-gray-100 transition shadow-lg">
                Start Learning Free
              </Link>
              <Link to="/contact" className="inline-block border-2 border-white/30 text-white px-8 py-3.5 rounded-full hover:bg-white/10 transition">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-dark-muted font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
              <FaRocket className="text-sm" />
              Our Mission
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Education is a<br />
              <span className="text-green-600">Fundamental Right</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-4">
              At GreenIQ, we believe that quality education should never be compromised by geography 
              or economic circumstances. Our platform brings together cutting-edge technology, 
              expert educators, and a supportive community to create an accessible, engaging, 
              and effective learning environment.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Through our platform, students can access curated learning materials, take adaptive 
              assessments, connect with expert mentors, and track their academic progress — 
              all from the comfort of their homes.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaGlobeAmericas className="text-green-500" /> 15+ Cities
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaUsers className="text-green-500" /> 500+ Students
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaBookOpen className="text-green-500" /> 100+ Courses
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="bg-green-100 rounded-3xl p-2 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c7f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Students learning collaboratively"
                className="rounded-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-5 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                  <FaGraduationCap className="text-white text-2xl" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-800">95%</div>
                  <div className="text-xs text-gray-500">Student Satisfaction</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-green-50 dark:bg-green-900/20 py-20 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white text-green-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium shadow-sm">
              <FaHeart className="text-sm" />
              What We Stand For
            </div>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-dark-text">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-5">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-2">{v.title}</h3>
                <p className="text-gray-500 dark:text-dark-muted text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / Journey */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
            <FaRocket className="text-sm" />
            Our Journey
          </div>
          <h2 className="text-4xl font-bold text-gray-800 dark:text-dark-text">The GreenIQ Story</h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">From a small idea to a growing community — our milestones along the way.</p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-green-200 hidden md:block"></div>
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className={`bg-white dark:bg-dark-card rounded-2xl p-6 shadow-md border border-gray-100 dark:border-dark-border inline-block max-w-md ${i % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                    <div className="text-sm font-bold text-green-600 mb-1">{m.year}</div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-2">{m.title}</h3>
                    <p className="text-gray-500 dark:text-dark-muted text-sm">{m.desc}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-8 h-8 bg-green-600 rounded-full border-4 border-white shadow-md z-10 flex-shrink-0"></div>
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white dark:bg-dark-card py-20 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
              <FaUsers className="text-sm" />
              Leadership Team
            </div>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-dark-text">Meet the People Behind GreenIQ</h2>
            <p className="text-gray-500 dark:text-dark-muted mt-2 max-w-lg mx-auto">Passionate educators, technologists, and innovators working to transform education.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-2xl border border-gray-100 p-6 text-center hover:shadow-xl transition-all"
              >
                <div className="relative mx-auto mb-5 w-28 h-28">
                  <div className="absolute inset-0 bg-green-500 rounded-full opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-28 h-28 rounded-full object-cover mx-auto shadow-md border-2 border-green-100"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text">{member.name}</h3>
                <p className="text-green-600 font-medium text-sm mb-2">{member.role}</p>
                <p className="text-gray-400 dark:text-dark-muted text-xs leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-gradient-to-r from-green-700 to-emerald-500 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <FaRocket className="text-6xl mx-auto mb-6 text-yellow-300" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Learning?</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join thousands of students already learning with GreenIQ. Your educational journey starts here.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="inline-block bg-white text-green-700 font-bold px-10 py-4 rounded-full hover:bg-gray-100 transition shadow-lg text-lg"
              >
                Get Started Free
              </Link>
              <Link
                to="/login"
                className="inline-block border-2 border-white/30 text-white px-10 py-4 rounded-full hover:bg-white/10 transition text-lg"
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
