import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaClipboardList, FaFilter, FaSearch, FaPlus } from "react-icons/fa";
import { getAllResults, addResult } from "../api/admin";
import { GetUserQuery } from "../api/user";
import toast from "react-hot-toast";
import SkeletonLoader from "../Components/SkeletonLoader";

const ExamsPage = () => {
  const userQuery = GetUserQuery();
  const user = userQuery?.data;
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("results");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    studentId: "", examName: "", subject: "", marksObtained: "", totalMarks: "100", grade: "", semester: "Semester 1"
  });

  useEffect(() => {
    if (user) {
      fetchResults();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await getAllResults({ limit: 100 });
      setResults(res.message.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredResults = results.filter(r =>
    r.examName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddResult = async (e) => {
    e.preventDefault();
    if (!formData.studentId || !formData.examName || !formData.subject || !formData.marksObtained) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    try {
      await addResult({
        studentId: formData.studentId,
        examName: formData.examName,
        subject: formData.subject,
        marksObtained: parseFloat(formData.marksObtained),
        totalMarks: parseFloat(formData.totalMarks),
        grade: formData.grade || undefined,
        semester: formData.semester,
      });
      toast.success("Result added successfully");
      setShowAddForm(false);
      setFormData({ studentId: "", examName: "", subject: "", marksObtained: "", totalMarks: "100", grade: "", semester: "Semester 1" });
      fetchResults();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add result");
    } finally {
      setLoading(false);
    }
  };

  const avgScore = results.length > 0
    ? Math.round(results.reduce((s, r) => s + (r.marksObtained / r.totalMarks) * 100, 0) / results.length)
    : 0;

  if (loading && results.length === 0) return <div className="p-6"><SkeletonLoader type="table" count={5} /></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-dark-bg dark:to-gray-900 p-6 transition-colors duration-200">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text flex items-center gap-3">
          <FaClipboardList className="text-green-600" /> Exams & Results
        </h1>
        <p className="text-gray-500 dark:text-dark-muted mt-1">View exam results and academic performance</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-dark-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-dark-border transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-3 rounded-lg text-white"><FaCalendarAlt /></div>
            <div><div className="text-2xl font-bold text-gray-800 dark:text-dark-text">{results.length}</div><div className="text-xs text-gray-500 dark:text-dark-muted">Total Results</div></div>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-dark-border transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-3 rounded-lg text-white"><FaClipboardList /></div>
            <div><div className="text-2xl font-bold text-gray-800 dark:text-dark-text">{[...new Set(results.map(r => r.examName))].length}</div><div className="text-xs text-gray-500 dark:text-dark-muted">Exams</div></div>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-dark-border transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-purple-500 p-3 rounded-lg text-white"><FaFilter /></div>
            <div><div className="text-2xl font-bold text-gray-800 dark:text-dark-text">{[...new Set(results.map(r => r.subject))].length}</div><div className="text-xs text-gray-500 dark:text-dark-muted">Subjects</div></div>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-dark-border transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-3 rounded-lg text-white"><FaClock /></div>
            <div><div className="text-2xl font-bold text-gray-800 dark:text-dark-text">{avgScore}%</div><div className="text-xs text-gray-500 dark:text-dark-muted">Avg. Score</div></div>
          </div>
        </div>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        <div className="flex gap-2">
          <button onClick={() => setTab("results")} aria-label="View results tab" className={`px-5 py-2.5 rounded-xl font-medium transition-all ${tab === "results" ? "bg-green-600 text-white shadow-lg" : "bg-white dark:bg-dark-card text-gray-600 dark:text-dark-muted border border-gray-200 dark:border-dark-border hover:bg-green-50 dark:hover:bg-dark-border"}`}>
            <FaClipboardList className="inline mr-2" />Results
          </button>
          {user?.role === "admin" && (
            <button onClick={() => setShowAddForm(!showAddForm)} aria-label={showAddForm ? "Cancel adding result" : "Add new result"} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
              <FaPlus /> Add Result
            </button>
          )}
        </div>
        <div className="relative w-full md:w-64">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search by exam, subject, or student..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border dark:bg-dark-card dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
        </div>
      </div>

      {/* Add Result Form */}
      {showAddForm && (
        <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAddResult}
          className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 transition-colors"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Student ID *</label>
            <input type="text" value={formData.studentId} onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Exam Name *</label>
            <input type="text" value={formData.examName} onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Subject *</label>
            <input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Marks Obtained *</label>
            <input type="number" value={formData.marksObtained} onChange={(e) => setFormData({ ...formData, marksObtained: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Total Marks</label>
            <input type="number" value={formData.totalMarks} onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Grade</label>
            <input type="text" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border dark:bg-dark-bg dark:text-dark-text focus:border-green-500 outline-none transition-colors" placeholder="A+" />
          </div>
          <div className="md:col-span-3 flex gap-3">
            <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">Save Result</button>
            <button type="button" onClick={() => setShowAddForm(false)} className="px-6 py-2 border border-gray-200 dark:border-dark-border rounded-lg text-gray-600 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-border transition-colors">Cancel</button>
          </div>
        </motion.form>
      )}

      {/* Results Table */}
      {tab === "results" && (
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-dark-border border-b border-gray-100 dark:border-dark-border">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Student</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Exam</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Subject</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Marks</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Percentage</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Grade</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-dark-muted uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((r, idx) => (
                  <tr key={r.id || idx} className="border-b border-gray-50 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-border transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-500 dark:text-dark-muted">{r.studentId?.slice(0, 8)}...</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800 dark:text-dark-text">{r.examName}</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-dark-muted">{r.subject}</td>
                    <td className="px-6 py-4"><span className="font-semibold dark:text-dark-text">{r.marksObtained}</span><span className="text-gray-400 dark:text-dark-muted">/{r.totalMarks}</span></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${(r.marksObtained / r.totalMarks) * 100 >= 80 ? "bg-green-500" : (r.marksObtained / r.totalMarks) * 100 >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                            style={{ width: `${(r.marksObtained / r.totalMarks) * 100}%` }}></div>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-dark-muted">{Math.round((r.marksObtained / r.totalMarks) * 100)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${r.grade?.startsWith("A") ? "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400" : r.grade?.startsWith("B") ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : r.grade?.startsWith("C") ? "bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400" : "bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400"}`}>{r.grade || "-"}</span></td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-dark-muted">{r.examDate ? new Date(r.examDate).toLocaleDateString() : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredResults.length === 0 && (
            <div className="text-center py-12 text-gray-400 dark:text-dark-muted">
              <FaClipboardList className="text-5xl mx-auto mb-3 opacity-50" />
              <p>No results found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamsPage;
