import React, { useState, useEffect, useCallback } from "react";
import { getNotices as getAdminNotices, createNotice, deleteNotice } from "../api/admin";
import { getNotices as getPublicNotices } from "../api/notices";
import { updateNotice } from "../api/notices";
import { GetUserQuery } from "../api/user";
import SkeletonLoader from "../Components/SkeletonLoader";
import toast from "react-hot-toast";

const NOTICE_TYPES = ["GENERAL", "EXAM", "FEE", "EVENT", "HOLIDAY", "IMPORTANT"];
const PRIORITIES = ["LOW", "NORMAL", "HIGH", "URGENT"];

const emptyForm = { title: "", content: "", type: "GENERAL", priority: "NORMAL" };

const NoticesPage = () => {
  const userQuery = GetUserQuery();
  const user = userQuery?.data;
  const isAdmin = user?.role === "admin";
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(null);

  const fetchNotices = useCallback(async () => {
    try {
      const params = { limit: 50 };
      let res;

      if (isAdmin) {
        res = await getAdminNotices(params);
        setNotices(res.message?.notices || res.notices || []);
      } else {
        res = await getPublicNotices(params);
        const data = res.data?.notices || res.notices || res.data?.message || res.data || [];
        setNotices(Array.isArray(data) ? data : data.notices || []);
      }
    } catch (err) {
      console.error("Failed to fetch notices:", err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  // Open modal for create
  const openCreateModal = () => {
    setEditingNotice(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // Open modal for edit
  const openEditModal = (notice) => {
    setEditingNotice(notice);
    setForm({
      title: notice.title,
      content: notice.content,
      type: notice.type || "GENERAL",
      priority: notice.priority || "NORMAL",
    });
    setShowModal(true);
  };

  // Save (create or update)
  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    setSaving(true);
    try {
      if (editingNotice) {
        await updateNotice(editingNotice.id, form);
        toast.success("Notice updated");
      } else {
        await createNotice(form);
        toast.success("Notice created");
      }
      setShowModal(false);
      setLoading(true);
      await fetchNotices();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save notice");
    } finally {
      setSaving(false);
    }
  };

  // Delete
  const handleDelete = async () => {
    if (!showConfirmDelete) return;
    try {
      await deleteNotice(showConfirmDelete.id);
      toast.success("Notice deleted");
      setShowConfirmDelete(null);
      setLoading(true);
      await fetchNotices();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete notice");
    }
  };

  const filteredNotices = filter === "ALL" ? notices : notices.filter((n) => n.type === filter);
  const types = ["ALL", ...new Set(notices.map((n) => n.type))];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "URGENT": return "bg-red-100 border-red-300 text-red-700";
      case "HIGH": return "bg-orange-100 border-orange-300 text-orange-700";
      case "NORMAL": return "bg-blue-100 border-blue-300 text-blue-700";
      default: return "bg-gray-100 border-gray-300 text-gray-600";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "EXAM": return "📝";
      case "FEE": return "💰";
      case "EVENT": return "🎉";
      case "HOLIDAY": return "🏖️";
      case "IMPORTANT": return "⚠️";
      default: return "📢";
    }
  };

  if (loading) return <div className="base-container py-8"><SkeletonLoader type="card" count={4} /></div>;

  return (
    <div className="base-container py-8 dark:text-dark-text transition-colors duration-200">
      {/* Header with admin controls */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text">Notices & Announcements</h1>
          <p className="text-gray-500 dark:text-dark-muted mt-1">Stay updated with the latest announcements from the institution.</p>
        </div>
        {isAdmin && (
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Notice
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6 mt-4">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filter === t ? "bg-green-600 text-white" : "bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-dark-muted hover:bg-gray-200 dark:hover:bg-dark-border"
            }`}
          >
            {t === "ALL" ? "All" : t.charAt(0) + t.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Notices list */}
      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className={`bg-white dark:bg-dark-card rounded-xl shadow-md dark:shadow-gray-900/20 p-6 border-l-4 ${
              notice.priority === "URGENT" ? "border-l-red-500" :
              notice.priority === "HIGH" ? "border-l-orange-500" :
              notice.priority === "NORMAL" ? "border-l-blue-500" :
              "border-l-gray-400"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl">{getTypeIcon(notice.type)}</span>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text">{notice.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getPriorityColor(notice.priority)}`}>
                    {notice.priority}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-dark-muted leading-relaxed whitespace-pre-wrap">{notice.content}</p>
                <div className="flex items-center space-x-4 mt-4 text-xs text-gray-400">
                  <span>By {notice.author || "Administration"}</span>
                  <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
                  <span className="px-2 py-0.5 bg-gray-100 dark:bg-dark-border rounded">{notice.type}</span>
                </div>
              </div>
              {/* Admin action buttons */}
              {isAdmin && (
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => openEditModal(notice)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all"
                    title="Edit notice"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setShowConfirmDelete(notice)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-all"
                    title="Delete notice"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {filteredNotices.length === 0 && (
          <div className="text-center text-gray-400 p-12">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-xl">No notices found.</p>
            {isAdmin && (
              <button
                onClick={openCreateModal}
                className="mt-4 text-green-600 font-medium hover:text-green-700 transition"
              >
                Create the first notice
              </button>
            )}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => !saving && setShowModal(false)}>
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-dark-text">
                {editingNotice ? "Edit Notice" : "Create Notice"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-dark-text rounded-lg hover:bg-gray-100 dark:hover:bg-dark-border transition"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-muted mb-1">Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="Notice title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-muted mb-1">Content *</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="Notice content"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-muted mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  >
                    {NOTICE_TYPES.map((t) => (
                      <option key={t} value={t}>{t.charAt(0) + t.slice(1).toLowerCase()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-muted mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>{p.charAt(0) + p.slice(1).toLowerCase()}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl text-gray-600 dark:text-dark-muted font-medium hover:bg-gray-100 dark:hover:bg-dark-border transition"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-70"
                  disabled={saving}
                >
                  {saving ? "Saving..." : editingNotice ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowConfirmDelete(null)}>
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-gray-800 dark:text-dark-text mb-2">Delete Notice</h2>
            <p className="text-gray-600 dark:text-dark-muted mb-6">
              Are you sure you want to delete "{showConfirmDelete.title}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmDelete(null)}
                className="px-5 py-2.5 rounded-xl text-gray-600 dark:text-dark-muted font-medium hover:bg-gray-100 dark:hover:bg-dark-border transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticesPage;
