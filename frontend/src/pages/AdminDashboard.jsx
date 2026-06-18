import React, { useState, useEffect } from "react";
import { getAdminDashboard, getAllStudents, deleteStudent, getAllAttendance, getAllResults, getAllFees, getNotices, deleteNotice, createNotice, getActivityLogs } from "../api/admin";
import { getAllFaculty, createFaculty, updateFaculty, deleteFaculty } from "../api/faculty";
import { GetUserQuery } from "../api/user";
import toast from "react-hot-toast";
import SkeletonLoader from "../Components/SkeletonLoader";
import DownloadReport from "../Components/DownloadReport";
import PrintTable from "../Components/PrintTable";

const AdminDashboard = () => {
  const userData = GetUserQuery();
  const user = userData?.data;
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [notices, setNotices] = useState([]);
  const [results, setResults] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [logs, setLogs] = useState([]);
  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [noticeForm, setNoticeForm] = useState({ title: "", content: "", type: "GENERAL", priority: "NORMAL" });
  const [faculty, setFaculty] = useState([]);
  const [showFacultyForm, setShowFacultyForm] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [facultyForm, setFacultyForm] = useState({ name: "", email: "", phone: "", department: "", designation: "", education: "", bio: "", image: "", courses: 0, students: 0, expertise: "" });

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "students", label: "Students", icon: "🎓" },
    { id: "faculty", label: "Faculty", icon: "👨‍🏫" },
    { id: "attendance", label: "Attendance", icon: "📋" },
    { id: "results", label: "Results", icon: "📝" },
    { id: "fees", label: "Fees", icon: "💰" },
    { id: "notices", label: "Notices", icon: "📢" },
    { id: "logs", label: "Activity", icon: "📜" },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "dashboard") {
        const res = await getAdminDashboard();
        setStats(res.message);
      } else if (activeTab === "students") {
        const res = await getAllStudents({ limit: 50 });
        setStudents(res.message.students || []);
      } else if (activeTab === "attendance") {
        const res = await getAllAttendance({ limit: 50 });
        setAttendance(res.message.records || []);
      } else if (activeTab === "results") {
        const res = await getAllResults({ limit: 50 });
        setResults(res.message.results || []);
      } else if (activeTab === "fees") {
        const res = await getAllFees({ limit: 50 });
        setFees(res.message.fees || []);
      } else if (activeTab === "notices") {
        const res = await getNotices({ limit: 50 });
        setNotices(res.message.notices || []);
      } else if (activeTab === "faculty") {
        const res = await getAllFaculty({ limit: 50 });
        setFaculty(res.message.faculty || []);
      } else if (activeTab === "logs") {
        const res = await getActivityLogs();
        setLogs(res.message || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [activeTab]);

  const handleDeleteNotice = async (id) => {
    if (window.confirm("Delete this notice?")) {
      await deleteNotice(id);
      toast.success("Notice deleted");
      fetchData();
    }
  };

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    if (!noticeForm.title || !noticeForm.content) {
      toast.error("Title and content are required");
      return;
    }
    await createNotice(noticeForm);
    toast.success("Notice created");
    setShowNoticeForm(false);
    setNoticeForm({ title: "", content: "", type: "GENERAL", priority: "NORMAL" });
    fetchData();
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm("Delete this student? This action cannot be undone.")) {
      await deleteStudent(id);
      toast.success("Student deleted");
      fetchData();
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
        <div className="text-center p-8 bg-white dark:bg-dark-card rounded-2xl shadow-lg">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-2">Access Denied</h1>
          <p className="text-gray-500 dark:text-dark-muted">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-200">
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white p-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-green-100 mt-1">Welcome, {user.name}</p>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white dark:bg-dark-card shadow-lg min-h-screen p-4 transition-colors duration-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left p-3 rounded-lg mb-1 flex items-center space-x-3 transition ${
                activeTab === tab.id
                  ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 font-bold"
                  : "hover:bg-gray-100 dark:hover:bg-dark-border text-gray-700 dark:text-dark-muted"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          {loading ? <SkeletonLoader type="dashboard" /> : (
            <>
              {/* Dashboard Tab */}
              {activeTab === "dashboard" && stats && (
                <DownloadReport
                  title="Admin Dashboard - Overview"
                  subtitle={`Generated on ${new Date().toLocaleDateString()}`}
                  fileName="admin_dashboard_overview"
                >
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Overview</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">🎓</div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-dark-text">{stats.totalStudents}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Total Students</div>
                    </div>
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">👨‍🏫</div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-dark-text">{stats.totalMentors}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Total Mentors</div>
                    </div>
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">📚</div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-dark-text">{stats.totalClasses}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Classes</div>
                    </div>
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">📝</div>
                      <div className="text-3xl font-bold text-gray-800 dark:text-dark-text">{stats.totalTests}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Tests Created</div>
                    </div>
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">⏳</div>
                      <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pendingFees}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Pending Fees</div>
                    </div>
                    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                      <div className="text-3xl mb-2">💰</div>
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400">${(stats.collectedRevenue || 0).toLocaleString()}</div>
                      <div className="text-gray-500 dark:text-dark-muted">Collected Revenue</div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  {stats.recentActivities?.length > 0 && (
                    <div className="bg-white dark:bg-dark-card rounded-xl shadow-md p-6 transition-colors">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text mb-4">Recent Activity</h3>
                      <div className="space-y-3">
                        {stats.recentActivities.map((log, i) => (
                          <div key={i} className="flex items-center space-x-3 text-sm text-gray-600 dark:text-dark-muted border-b dark:border-dark-border pb-2">
                            <span className="bg-gray-100 dark:bg-dark-border px-2 py-1 rounded font-mono text-xs dark:text-dark-text">{log.action}</span>
                            <span className="dark:text-dark-text">{log.details || `${log.action} by ${log.user?.name || "unknown"}`}</span>
                            <span className="text-gray-400 dark:text-dark-muted ml-auto text-xs">
                              {new Date(log.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </DownloadReport>
              )}

              {/* Students Tab */}
              {activeTab === "students" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Student Management</h2>
                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <PrintTable
                      columns={[
                        { key: "name", label: "Name" },
                        { key: "email", label: "Email" },
                        { key: "phonenumber", label: "Phone" },
                        { key: "classname", label: "Class" },
                        {
                          key: "actions", label: "Actions",
                          render: (s) => (
                            <button
                              onClick={() => handleDeleteStudent(s.id)}
                              aria-label={`Delete student ${s.name}`}
                              className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm transition-colors"
                            >
                              Delete
                            </button>
                          ),
                        },
                      ]}
                      data={students}
                      emptyMessage="No students found."
                    />
                  </div>
                </div>
              )}

              {/* Attendance Tab */}
              {activeTab === "attendance" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Attendance Records</h2>
                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <PrintTable
                      columns={[
                        { key: "student", label: "Student", render: (a) => a.student?.name || a.studentId },
                        { key: "class", label: "Class", render: (a) => a.student?.classname || "-" },
                        { key: "date", label: "Date", render: (a) => new Date(a.date).toLocaleDateString() },
                        {
                          key: "status", label: "Status",
                          render: (a) => (
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                              a.status === "PRESENT" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                              a.status === "ABSENT" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                              a.status === "LATE" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                              "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                            }`}>{a.status}
                            </span>
                          ),
                        },
                      ]}
                      data={attendance}
                      emptyMessage="No attendance records found."
                    />
                  </div>
                </div>
              )}

              {/* Results Tab */}
              {activeTab === "results" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Results</h2>
                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <PrintTable
                      columns={[
                        { key: "studentId", label: "Student ID" },
                        { key: "examName", label: "Exam" },
                        { key: "subject", label: "Subject" },
                        { key: "marks", label: "Marks", render: (r) => `${r.marksObtained}/${r.totalMarks}` },
                        {
                          key: "grade", label: "Grade",
                          render: (r) => (
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              r.grade === "A" || r.grade === "A+" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                              r.grade === "B" || r.grade === "B+" ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" :
                              r.grade === "C" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                              "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300"
                            }`}>{r.grade || "-"}
                            </span>
                          ),
                        },
                      ]}
                      data={results}
                      emptyMessage="No results found."
                    />
                  </div>
                </div>
              )}

              {/* Fees Tab */}
              {activeTab === "fees" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Fee Records</h2>
                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <PrintTable
                      columns={[
                        { key: "student", label: "Student", render: (f) => f.studentName || f.studentId },
                        { key: "feeType", label: "Fee Type" },
                        { key: "amount", label: "Amount", render: (f) => `$${f.amount}` },
                        { key: "paidAmount", label: "Paid", render: (f) => `$${f.paidAmount}` },
                        {
                          key: "status", label: "Status",
                          render: (f) => (
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                              f.status === "PAID" ? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" :
                              f.status === "PENDING" ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" :
                              f.status === "OVERDUE" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                              "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                            }`}>{f.status}
                            </span>
                          ),
                        },
                      ]}
                      data={fees}
                      emptyMessage="No fee records found."
                    />
                  </div>
                </div>
              )}

              {/* Notices Tab */}
              {activeTab === "notices" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Notices</h2>
                    <button
                      onClick={() => setShowNoticeForm(!showNoticeForm)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      {showNoticeForm ? "Cancel" : "Create Notice"}
                    </button>
                  </div>

                  {showNoticeForm && (
                    <form onSubmit={handleCreateNotice} className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md mb-6 space-y-4 transition-colors">
                      <input
                        type="text"
                        placeholder="Notice Title *"
                        value={noticeForm.title}
                        onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                        className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text"
                        required
                      />
                      <textarea
                        placeholder="Notice Content *"
                        value={noticeForm.content}
                        onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                        rows={4}
                        className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text"
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <select
                          value={noticeForm.type}
                          onChange={(e) => setNoticeForm({ ...noticeForm, type: e.target.value })}
                          className="p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text"
                        >
                          <option value="GENERAL">General</option>
                          <option value="EXAM">Exam</option>
                          <option value="FEE">Fee</option>
                          <option value="EVENT">Event</option>
                          <option value="HOLIDAY">Holiday</option>
                          <option value="IMPORTANT">Important</option>
                        </select>
                        <select
                          value={noticeForm.priority}
                          onChange={(e) => setNoticeForm({ ...noticeForm, priority: e.target.value })}
                          className="p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text"
                        >
                          <option value="LOW">Low</option>
                          <option value="NORMAL">Normal</option>
                          <option value="HIGH">High</option>
                          <option value="URGENT">Urgent</option>
                        </select>
                      </div>
                      <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
                        Publish Notice
                      </button>
                    </form>
                  )}

                  <div className="space-y-4">
                    {notices.map((n) => (
                      <div key={n.id} className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md transition-colors">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text">{n.title}</h3>
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                n.priority === "URGENT" ? "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" :
                                n.priority === "HIGH" ? "bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300" :
                                "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                              }`}>{n.priority}</span>
                              <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs">{n.type}</span>
                            </div>
                            <p className="text-gray-600 dark:text-dark-muted">{n.content}</p>
                            <p className="text-xs text-gray-400 dark:text-dark-muted mt-2">
                              By {n.author} on {new Date(n.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <button
                            onClick={() => handleDeleteNotice(n.id)}
                            aria-label={`Delete notice: ${n.title}`}
                            className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                    {notices.length === 0 && <p className="text-center text-gray-400 dark:text-dark-muted p-8">No notices yet.</p>}
                  </div>
                </div>
              )}

              {/* Faculty Tab */}
              {activeTab === "faculty" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Faculty Management</h2>
                    <button
                      onClick={() => { setEditingFaculty(null); setFacultyForm({ name: "", email: "", phone: "", department: "", designation: "", education: "", bio: "", image: "", courses: 0, students: 0, expertise: "" }); setShowFacultyForm(true); }}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      + Add Faculty
                    </button>
                  </div>

                  {showFacultyForm && (
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      if (!facultyForm.name || !facultyForm.email) {
                        toast.error("Name and email are required");
                        return;
                      }
                      try {
                        if (editingFaculty) {
                          await updateFaculty(editingFaculty.id, facultyForm);
                          toast.success("Faculty updated successfully");
                        } else {
                          await createFaculty(facultyForm);
                          toast.success("Faculty added successfully");
                        }
                        setShowFacultyForm(false);
                        setEditingFaculty(null);
                        setFacultyForm({ name: "", email: "", phone: "", department: "", designation: "", education: "", bio: "", image: "", courses: 0, students: 0, expertise: "" });
                        fetchData();
                      } catch (err) {
                        toast.error(err.response?.data?.message || "Operation failed");
                      }
                    }} className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-md mb-6 space-y-4 transition-colors border border-gray-200 dark:border-dark-border">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Name *</label>
                          <input type="text" value={facultyForm.name} onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Email *</label>
                          <input type="email" value={facultyForm.email} onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Department</label>
                          <input type="text" value={facultyForm.department} onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Designation</label>
                          <input type="text" value={facultyForm.designation} onChange={(e) => setFacultyForm({ ...facultyForm, designation: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Education</label>
                          <input type="text" value={facultyForm.education} onChange={(e) => setFacultyForm({ ...facultyForm, education: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Phone</label>
                          <input type="text" value={facultyForm.phone} onChange={(e) => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Profile Image URL</label>
                          <input type="text" value={facultyForm.image} onChange={(e) => setFacultyForm({ ...facultyForm, image: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Expertise (comma separated)</label>
                          <input type="text" value={facultyForm.expertise} onChange={(e) => setFacultyForm({ ...facultyForm, expertise: e.target.value })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Bio</label>
                        <textarea value={facultyForm.bio} onChange={(e) => setFacultyForm({ ...facultyForm, bio: e.target.value })}
                          rows={3} className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Courses</label>
                          <input type="number" value={facultyForm.courses} onChange={(e) => setFacultyForm({ ...facultyForm, courses: parseInt(e.target.value) || 0 })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-1">Students</label>
                          <input type="number" value={facultyForm.students} onChange={(e) => setFacultyForm({ ...facultyForm, students: parseInt(e.target.value) || 0 })}
                            className="w-full p-3 border dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-dark-text" />
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => setShowFacultyForm(false)}
                          className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg text-gray-600 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-border transition">
                          Cancel
                        </button>
                        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
                          {editingFaculty ? "Update Faculty" : "Add Faculty"}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <PrintTable
                      columns={[
                        { key: "name", label: "Name", render: (f) => (
                          <div className="flex items-center gap-2">
                            {f.image && <img src={f.image} alt={f.name} className="w-8 h-8 rounded-full object-cover" />}
                            <span className="font-medium">{f.name}</span>
                          </div>
                        )},
                        { key: "email", label: "Email" },
                        { key: "department", label: "Department" },
                        { key: "designation", label: "Designation" },
                        { key: "education", label: "Education" },
                        {
                          key: "actions", label: "Actions",
                          render: (f) => (
                            <div className="flex gap-2">
                              <button onClick={() => {
                                setEditingFaculty(f);
                                setFacultyForm({ name: f.name, email: f.email, phone: f.phone || "", department: f.department || "", designation: f.designation || "", education: f.education || "", bio: f.bio || "", image: f.image || "", courses: f.courses || 0, students: f.students || 0, expertise: f.expertise || "" });
                                setShowFacultyForm(true);
                              }} className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm transition-colors">Edit</button>
                              <button onClick={async () => {
                                if (window.confirm("Delete this faculty member?")) {
                                  await deleteFaculty(f.id);
                                  toast.success("Faculty deleted");
                                  fetchData();
                                }
                              }} className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm transition-colors">Delete</button>
                            </div>
                          ),
                        },
                      ]}
                      data={faculty}
                      emptyMessage="No faculty members found. Add your first faculty member above."
                    />
                  </div>
                </div>
              )}

              {/* Activity Logs Tab */}
              {activeTab === "logs" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-6">Activity Logs</h2>
                  <div className="bg-white dark:bg-dark-card rounded-xl shadow-md overflow-hidden transition-colors">
                    <div className="divide-y divide-gray-100 dark:divide-dark-border">
                      {logs.map((log, i) => (
                        <div key={i} className="p-4 flex items-center space-x-3 text-sm">
                          <span className="bg-gray-100 dark:bg-dark-border px-3 py-1 rounded-full font-mono text-xs font-bold dark:text-dark-text">{log.action}</span>
                          <span className="text-gray-700 dark:text-dark-text">{log.details || `${log.action}`}</span>
                          <span className="text-gray-400 dark:text-dark-muted text-xs">by {log.user?.name || "system"}</span>
                          <span className="text-gray-400 dark:text-dark-muted text-xs ml-auto">
                            {new Date(log.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))}
                      {logs.length === 0 && <p className="text-center text-gray-400 dark:text-dark-muted p-8">No activity logs yet.</p>}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
