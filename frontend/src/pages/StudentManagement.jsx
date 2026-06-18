import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserGraduate, FaSearch, FaEdit, FaTrash, FaPlus, FaTimes, FaCheck, FaUserShield, FaBookOpen, FaChartLine } from "react-icons/fa";
import toast from "react-hot-toast";
import { getAllStudents, createStudent, updateStudent, deleteStudent, getAllClasses } from "../api/admin";
import SkeletonLoader from "../Components/SkeletonLoader";

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", classname: "", phonenumber: "" });
  const [stats, setStats] = useState({ total: 0, active: 0, classesCount: 0, avgAttendance: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, classesRes] = await Promise.all([
        getAllStudents({ limit: 100 }),
        getAllClasses()
      ]);
      const studentList = studentsRes.message.students || [];
      const classList = classesRes.message || classesRes || [];
      setStudents(studentList);
      setClasses(Array.isArray(classList) ? classList : []);
      setStats({
        total: studentList.length,
        active: studentList.length,
        classesCount: [...new Set(studentList.map(s => s.classname))].length,
        avgAttendance: 0,
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.classname?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error("Name and email are required");
      return;
    }
    setLoading(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, formData);
        toast.success("Student updated successfully");
      } else {
        if (!formData.password) {
          toast.error("Password is required for new students");
          setLoading(false);
          return;
        }
        await createStudent({ ...formData, role: "student" });
        toast.success("Student added successfully");
      }
      setShowModal(false);
      setEditingStudent(null);
      setFormData({ name: "", email: "", password: "", classname: "", phonenumber: "" });
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setFormData({ name: student.name, email: student.email, classname: student.classname, phonenumber: student.phonenumber, password: "" });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student? This action cannot be undone.")) return;
    setLoading(true);
    try {
      await deleteStudent(id);
      toast.success("Student deleted");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete student");
    } finally {
      setLoading(false);
    }
  };

  if (loading && students.length === 0) return <div className="p-6"><SkeletonLoader type="dashboard" /></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-dark-bg dark:to-gray-900 p-6 transition-colors duration-200">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text flex items-center gap-3">
          <FaUserShield className="text-green-600" /> Student Management
        </h1>
        <p className="text-gray-500 dark:text-dark-muted mt-1">Manage all student records, accounts, and information</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Students", value: stats.total, icon: FaUserGraduate, color: "bg-blue-500" },
          { label: "Active", value: stats.active, icon: FaCheck, color: "bg-green-500" },
          { label: "Classes", value: stats.classesCount, icon: FaBookOpen, color: "bg-purple-500" },
          { label: "Records", value: students.length, icon: FaChartLine, color: "bg-orange-500" },
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-dark-card rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-dark-border"
          >
            <div className="flex items-center gap-3">
              <div className={`${stat.color} p-3 rounded-lg text-white dark:text-white`}><stat.icon /></div>
              <div>
                <div className="text-2xl font-bold text-gray-800 dark:text-dark-text">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-dark-muted">{stat.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        <div className="relative w-full md:w-80">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, class, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-card dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
          />
        </div>
        <button
          onClick={() => { setEditingStudent(null); setFormData({ name: "", email: "", password: "", classname: "", phonenumber: "" }); setShowModal(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
        >
          <FaPlus /> Add Student
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-dark-border border-b border-gray-100 dark:border-dark-border">
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">ID</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Name</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Email</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Phone</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Class</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Role</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredStudents.map((student, idx) => (
                  <motion.tr key={student.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className={`border-b border-gray-50 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-border transition-colors ${idx % 2 === 0 ? "bg-white dark:bg-dark-card" : "bg-gray-50/50 dark:bg-dark-bg/50"}`}
                  >
                    <td className="px-6 py-4 text-sm font-mono text-gray-600 dark:text-dark-muted">{student.id?.slice(0, 8)}...</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-xs font-bold">
                          {student.name?.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-800 dark:text-dark-text">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-dark-muted">{student.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-dark-muted">{student.phonenumber}</td>
                    <td className="px-6 py-4"><span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-medium">{student.classname || "N/A"}</span></td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${student.role === "admin" ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400" : student.role === "mentor" ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400" : "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400"}`}>
                        {student.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEditModal(student)} aria-label={`Edit student ${student.name}`} className="p-2 text-blue-500 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"><FaEdit /></button>
                        <button onClick={() => handleDelete(student.id)} aria-label={`Delete student ${student.name}`} className="p-2 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"><FaTrash /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {filteredStudents.length === 0 && (
          <div className="text-center py-12 text-gray-400 dark:text-dark-muted">
            <FaUserGraduate className="text-5xl mx-auto mb-3 opacity-50" />
            <p>No students found.</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800 dark:text-dark-text">{editingStudent ? "Edit Student" : "Add New Student"}</h2>
                <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors text-gray-500 dark:text-dark-muted"><FaTimes /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Full Name *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Email *</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-colors" required />
                </div>
                {!editingStudent && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Password *</label>
                    <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-colors" required />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Class</label>
                  <input type="text" value={formData.classname} onChange={(e) => setFormData({ ...formData, classname: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-colors"
                    list="class-list" />
                  <datalist id="class-list">
                    {classes.map((c) => <option key={c.id} value={c.name} />)}
                  </datalist>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Phone</label>
                  <input type="text" value={formData.phonenumber} onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-colors" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-dark-border rounded-xl text-gray-600 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-border transition-colors">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                    {editingStudent ? "Update" : "Add Student"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentManagement;
