import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaGraduationCap, FaUserTie, FaEnvelope, FaPhone, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getAllFaculty } from "../api/faculty";
import SkeletonLoader from "../Components/SkeletonLoader";

const departments = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "English", "Business"];

// Static fallback data for when API is unavailable
const staticFacultyMembers = [
  { id: "1", name: "Dr. Sarah Johnson", role: "Professor", designation: "Professor", department: "Computer Science", education: "Ph.D. Computer Science, MIT", email: "sarah.johnson@greeniq.edu", phone: "+1 (555) 123-4567", image: "https://i.pravatar.cc/150?img=1", courses: 4, students: 120, bio: "Expert in artificial intelligence and machine learning with 15+ years of teaching experience." },
  { id: "2", name: "Prof. Michael Chen", role: "Associate Professor", designation: "Associate Professor", department: "Mathematics", education: "Ph.D. Mathematics, Stanford", email: "michael.chen@greeniq.edu", phone: "+1 (555) 234-5678", image: "https://i.pravatar.cc/150?img=2", courses: 3, students: 90, bio: "Specializes in abstract algebra and number theory. Published 40+ research papers." },
  { id: "3", name: "Dr. Emily Williams", role: "Professor", designation: "Professor", department: "Physics", education: "Ph.D. Physics, Caltech", email: "emily.williams@greeniq.edu", phone: "+1 (555) 345-6789", image: "https://i.pravatar.cc/150?img=3", courses: 3, students: 85, bio: "Quantum mechanics researcher with a passion for making complex physics accessible." },
  { id: "4", name: "Dr. James Rodriguez", role: "Associate Professor", designation: "Associate Professor", department: "Chemistry", education: "Ph.D. Chemistry, UC Berkeley", email: "james.rodriguez@greeniq.edu", phone: "+1 (555) 456-7890", image: "https://i.pravatar.cc/150?img=4", courses: 3, students: 95, bio: "Organic chemistry specialist known for innovative laboratory teaching methods." },
  { id: "5", name: "Prof. Lisa Thompson", role: "Professor", designation: "Professor", department: "Biology", education: "Ph.D. Biology, Harvard", email: "lisa.thompson@greeniq.edu", phone: "+1 (555) 567-8901", image: "https://i.pravatar.cc/150?img=5", courses: 4, students: 110, bio: "Molecular biology expert leading groundbreaking research in gene therapy." },
  { id: "6", name: "Dr. David Kim", role: "Assistant Professor", designation: "Assistant Professor", department: "Computer Science", education: "Ph.D. Computer Science, CMU", email: "david.kim@greeniq.edu", phone: "+1 (555) 678-9012", image: "https://i.pravatar.cc/150?img=6", courses: 3, students: 75, bio: "Cybersecurity and network systems researcher with industry experience at Google." },
  { id: "7", name: "Prof. Amanda Foster", role: "Professor", designation: "Professor", department: "English", education: "Ph.D. English Literature, Oxford", email: "amanda.foster@greeniq.edu", phone: "+1 (555) 789-0123", image: "https://i.pravatar.cc/150?img=7", courses: 4, students: 100, bio: "Award-winning author and literary critic specializing in modern American literature." },
  { id: "8", name: "Dr. Robert Patel", role: "Associate Professor", designation: "Associate Professor", department: "Business", education: "MBA, Harvard Business School", email: "robert.patel@greeniq.edu", phone: "+1 (555) 890-1234", image: "https://i.pravatar.cc/150?img=8", courses: 3, students: 80, bio: "Strategic management expert with 10 years of corporate leadership experience." },
  { id: "9", name: "Dr. Maria Garcia", role: "Assistant Professor", designation: "Assistant Professor", department: "Physics", education: "Ph.D. Astrophysics, Princeton", email: "maria.garcia@greeniq.edu", phone: "+1 (555) 901-2345", image: "https://i.pravatar.cc/150?img=9", courses: 2, students: 60, bio: "Astrophysics researcher studying black holes and gravitational waves." },
  { id: "10", name: "Prof. William Taylor", role: "Professor", designation: "Professor", department: "Chemistry", education: "Ph.D. Chemistry, MIT", email: "william.taylor@greeniq.edu", phone: "+1 (555) 012-3456", image: "https://i.pravatar.cc/150?img=10", courses: 3, students: 88, bio: "Nobel Prize nominee in Chemistry for work on sustainable catalysis." },
  { id: "11", name: "Dr. Jennifer Lee", role: "Associate Professor", designation: "Associate Professor", department: "Mathematics", education: "Ph.D. Applied Mathematics, NYU", email: "jennifer.lee@greeniq.edu", phone: "+1 (555) 111-2222", image: "https://i.pravatar.cc/150?img=11", courses: 3, students: 70, bio: "Data science and statistical modeling expert bridging theory with real-world applications." },
  { id: "12", name: "Prof. Kevin Brown", role: "Professor", designation: "Professor", department: "Biology", education: "Ph.D. Biochemistry, Johns Hopkins", email: "kevin.brown@greeniq.edu", phone: "+1 (555) 333-4444", image: "https://i.pravatar.cc/150?img=12", courses: 3, students: 95, bio: "Renowned biochemist focused on protein engineering and drug discovery." },
];

const FacultyStaff = () => {
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [facultyMembers, setFacultyMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const res = await getAllFaculty({ limit: 50 });
        if (res?.message?.faculty?.length > 0) {
          setFacultyMembers(res.message.faculty);
        } else {
          setFacultyMembers(staticFacultyMembers);
        }
      } catch (err) {
        console.warn("Failed to fetch faculty from API, using static data:", err);
        setFacultyMembers(staticFacultyMembers);
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  const filteredFaculty = facultyMembers.filter((member) => {
    const matchesDept = selectedDept === "All" || member.department === selectedDept;
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-dark-bg dark:to-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <button onClick={() => navigate("/")} aria-label="Go back to home page" className="flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
            <FaArrowLeft /> Back to Home
          </button>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl font-bold mb-4">Our Faculty & Staff</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Meet our dedicated team of educators, researchers, and professionals committed to academic excellence.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <FaUserTie className="text-3xl mx-auto mb-2" />
              <div className="text-2xl font-bold">{facultyMembers.length}+</div>
              <div className="text-sm text-white/70">Faculty Members</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <FaGraduationCap className="text-3xl mx-auto mb-2" />
              <div className="text-2xl font-bold">7</div>
              <div className="text-sm text-white/70">Departments</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <FaBookOpen className="text-3xl mx-auto mb-2" />
              <div className="text-2xl font-bold">38+</div>
              <div className="text-sm text-white/70">Courses Offered</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <FaGraduationCap className="text-3xl mx-auto mb-2" />
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm text-white/70">Years Avg. Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 py-8 dark:text-dark-text transition-colors duration-200">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedDept === dept
                    ? "bg-green-600 text-white shadow-lg shadow-green-200"
                    : "bg-white dark:bg-dark-card text-gray-600 dark:text-dark-muted hover:bg-green-50 dark:hover:bg-dark-border border border-gray-200 dark:border-dark-border"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search faculty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-card dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full">
              <SkeletonLoader type="card" count={6} />
            </div>
          ) : (
            filteredFaculty.map((member) => {
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: member.id * 0.05 }}
                  className="bg-white dark:bg-dark-card rounded-2xl shadow-sm hover:shadow-xl dark:hover:shadow-gray-900/40 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-dark-border group"
                >
                  <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-2"></div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                      />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800 dark:text-dark-text">{member.name}</h3>
                        <p className="text-sm text-green-600 font-medium">{member.designation || member.role}</p>
                        <span className="inline-block px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded-full mt-1">
                          {member.department}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-500 dark:text-dark-muted text-sm mb-4 line-clamp-2">{member.bio}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                      <span className="flex items-center gap-1"><FaBookOpen /> {member.courses} Courses</span>
                      <span className="flex items-center gap-1"><FaGraduationCap /> {member.students} Students</span>
                    </div>
                    <div className="space-y-2 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaEnvelope className="text-green-500" />
                        <span className="truncate">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaPhone className="text-green-500" />
                        <span>{member.phone}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {filteredFaculty.length === 0 && (
          <div className="text-center py-16">
            <FaUserTie className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-500">No faculty members found</h3>
            <p className="text-gray-400 mt-2">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyStaff;
