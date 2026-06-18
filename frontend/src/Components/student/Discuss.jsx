import React, { Fragment, useEffect, useState } from "react";
import {
  answerReply,
  deleteMyQuestion,
  getAllquestionsInfo,
  useAllQuestionsQuery,
  postQuestion,
} from "../../api/questions/question";
import toast from "react-hot-toast";
import { Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { GetUserQuery } from "../../api/user";
import SkeletonLoader from "../SkeletonLoader";
import { FaSearch, FaComments, FaReply, FaTrash, FaUser, FaCalendarAlt } from "react-icons/fa";

function Discuss() {
  const q = GetUserQuery();
  const {
    data: questions,
    isLoading,
    isError,
    refetch,
  } = useAllQuestionsQuery();
  const [data, setData] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [openCommentsMap, setOpenCommentsMap] = useState({});
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (questions) {
      setData(questions);
    }
  }, [questions]);

  const searchQuestion = async () => {
    await getAllquestionsInfo(searchText);
  };

  const handleReply = (questionId) => {
    setReplyingTo(questionId);
  };

  const handleComments = (questionId) => {
    setOpenCommentsMap((prevMap) => ({
      ...prevMap,
      [questionId]: !prevMap[questionId],
    }));
  };

  const deleteQuestion = async (id) => {
    const res = await deleteMyQuestion(id);
    if (res.success) {
      toast.success("Post has been deleted");
      refetch();
    } else {
      toast.error(res.message);
    }
  };

  const handleCancelReply = () => {
    setReplyingTo(null);
    setReplyText("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newQuestion.trim() === "") {
      toast.error("Please enter a question.");
      return;
    }
    const res = await postQuestion(newQuestion);
    if (res.success) {
      toast.success("Post made successfully");
      refetch();
      setNewQuestion("");
    }
  };

  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const handleSubmitReply = async (questionId) => {
    if (replyText.trim() === "") {
      toast.error("Please enter a reply.");
      return;
    }
    const res = await answerReply(replyText, questionId);
    if (res.success) {
      toast.success("Reply posted successfully");
      refetch();
      setReplyingTo(null);
      setReplyText("");
    }
  };

  const renderReplyInput = (questionId) => {
    return (
      <div className="mb-2">
        <textarea
          rows="3"
          className="border border-gray-300 dark:border-dark-border rounded-lg p-2 w-full max-w-[600px] focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none transition-all dark:bg-dark-bg dark:text-dark-text"
          placeholder="Write your reply..."
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          required
        />
        <div className="mt-2">
          <button
            type="button"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300 mr-2 text-sm font-medium"
            onClick={() => handleSubmitReply(questionId)}
          >
            Submit
          </button>
          <button
            type="button"
            className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition duration-300 text-sm font-medium"
            onClick={handleCancelReply}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  const filteredData =
    data.length > 0 &&
    data?.filter((question) => {
      const textMatch = question.text && question.text.toLowerCase().includes(searchText.toLowerCase());
      const tabMatch =
        activeTab === "all" ||
        (activeTab === "my" && question.User?.id === q?.data?.id);
      return textMatch && tabMatch;
    });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text flex items-center gap-3">
            <FaComments className="text-green-600" />
            Discussion Board
          </h1>
          <p className="text-gray-500 dark:text-dark-muted mt-1">
            Ask questions, share knowledge, and collaborate with peers
          </p>
        </div>

        {/* Search & New Question */}
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-6 mb-6 transition-colors">
          {/* Search Bar */}
          <div className="relative mb-6">
            <input
              type="text"
              id="search-discussions"
              name="searchDiscussions"
              value={searchText}
              placeholder="Search discussions..."
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchQuestion();
              }}
              className="w-full py-3 pl-12 pr-4 rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            />
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          {/* Ask Question Form */}
          <form onSubmit={handleSubmit}>
            <label htmlFor="newQuestion" className="block text-sm font-semibold text-gray-700 dark:text-dark-text mb-2">
              Ask a new question:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                id="newQuestion"
                className="flex-1 border border-gray-200 dark:border-dark-border rounded-xl p-3 bg-gray-50 dark:bg-dark-bg text-gray-800 dark:text-dark-text focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                placeholder="What would you like to ask?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-md whitespace-nowrap"
              >
                Post Question
              </button>
            </div>
          </form>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === "all"
                ? "bg-green-600 text-white shadow-md"
                : "bg-white dark:bg-dark-card text-gray-600 dark:text-dark-muted border border-gray-200 dark:border-dark-border hover:bg-green-50 dark:hover:bg-dark-border"
            }`}
          >
            All Posts
          </button>
          <button
            onClick={() => setActiveTab("my")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === "my"
                ? "bg-green-600 text-white shadow-md"
                : "bg-white dark:bg-dark-card text-gray-600 dark:text-dark-muted border border-gray-200 dark:border-dark-border hover:bg-green-50 dark:hover:bg-dark-border"
            }`}
          >
            My Posts
          </button>
        </div>

        {/* Questions List */}
        {isLoading ? (
          <div className="space-y-4">
            <SkeletonLoader type="card" count={3} />
          </div>
        ) : isError ? (
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-12 text-center">
            <div className="text-6xl mb-4">😕</div>
            <p className="text-red-500 text-lg">Error loading questions. Please try again.</p>
          </div>
        ) : filteredData && filteredData.length > 0 ? (
          <div className="space-y-4">
            {filteredData.map((question) => (
              <Fragment key={question.id}>
                <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-6 transition-colors hover:shadow-md transition-all">
                  {/* Question Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-full text-sm font-bold">
                        #{question?.id}
                      </span>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text">
                        {question?.text}
                      </h3>
                    </div>
                  </div>

                  {/* Question Meta & Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleComments(question?.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-dark-muted bg-gray-100 dark:bg-dark-border px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FaComments className="text-xs" />
                        Comments ({question?.answers?.length || 0})
                      </button>

                      {replyingTo !== question?.id && (
                        <button
                          onClick={() => handleReply(question.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <FaReply className="text-xs" />
                          Reply
                        </button>
                      )}

                      {question?.User?.id === q?.data?.id && (
                        <Button
                          onClick={() => deleteQuestion(question?.id)}
                          size="small"
                          className="!min-w-0 !p-2"
                        >
                          <FaTrash className="text-red-500 text-sm" />
                        </Button>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex flex-col items-end">
                        <span className="font-semibold text-gray-700 dark:text-dark-text">
                          {question?.User?.name === q?.data?.name
                            ? "You"
                            : question?.User?.name || "Anonymous"}
                        </span>
                        <span className="text-gray-400 dark:text-dark-muted flex items-center gap-1">
                          <FaCalendarAlt className="text-xs" />
                          {new Date(question.createdAt).toLocaleDateString("en-US", options)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reply Input (shown when replying) */}
                  {replyingTo === question?.id && renderReplyInput(question?.id)}

                  {/* Comments Section */}
                  {openCommentsMap[question.id] && question?.answers?.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-dark-border">
                      <h4 className="font-bold text-gray-700 dark:text-dark-text mb-3 flex items-center gap-2">
                        <FaReply className="text-green-500 text-sm" />
                        Answers ({question.answers.length})
                      </h4>
                      <div className="space-y-3">
                        {question.answers.map((answer) => (
                          <div
                            key={answer?.id}
                            className="bg-gray-50 dark:bg-dark-bg border border-blue-100 dark:border-blue-900/30 rounded-xl p-4 ml-4"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                <FaUser className="text-white text-xs" />
                              </div>
                              <span className="font-semibold text-sm text-gray-700 dark:text-dark-text">
                                {answer?.owner?.name || "Anonymous"}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-dark-muted text-sm leading-relaxed">
                              {answer?.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-12 text-center">
            <div className="text-6xl mb-4">💬</div>
            <p className="text-xl text-gray-500 dark:text-dark-muted font-medium">No discussions found</p>
            <p className="text-gray-400 dark:text-dark-muted mt-1">
              {activeTab === "my" ? "You haven't posted any questions yet." : "Be the first to start a discussion!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Discuss;
