import React, { useState, useEffect } from "react";
import {
  getTestQuestions,
  submitTestAnswers,
} from "../../api/test";
import toast from "react-hot-toast";
import SkeletonLoader from "../SkeletonLoader";

/**
 * Modal that displays test questions and lets the student submit answers.
 */
const TestViewer = ({ testId, testTitle, onClose }) => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await getTestQuestions(testId);
        if (res.success) {
          setQuestions(res.message.questions);
        } else {
          toast.error("Failed to load test questions");
        }
      } catch (err) {
        toast.error("Error loading test");
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [testId]);

  const handleOptionSelect = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    // Check all questions answered
    const unanswered = questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      toast.error(`Please answer all questions (${unanswered.length} remaining)`);
      return;
    }

    setSubmitting(true);
    try {
      const formatted = questions.map((q) => ({
        questionId: q.id,
        answer: answers[q.id],
      }));
      const res = await submitTestAnswers(testId, formatted);
      if (res.success) {
        setResult(res.message);
        toast.success(`Test submitted! Score: ${res.message.score}/${res.message.total}`);
      } else {
        toast.error("Failed to submit test");
      }
    } catch (err) {
      toast.error("Error submitting test");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-merri font-bold text-gray-800">
            {testTitle || "Test"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
            aria-label="Close test viewer"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="p-6"><SkeletonLoader type="card" count={3} /></div>
          ) : result ? (
            <div className="text-center py-10">
              <div className="text-6xl mb-4">
                {result.score === result.total ? "🎉" : result.score >= result.total / 2 ? "👍" : "📚"}
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                {result.score} / {result.total}
              </h3>
              <p className="text-gray-500 text-lg">
                {result.score === result.total
                  ? "Perfect score! Excellent work!"
                  : result.score >= result.total / 2
                  ? "Good job! Keep practicing to improve."
                  : "Keep studying! You'll do better next time."}
              </p>
              <div className="mt-6 space-y-3 text-left">
                {result.answers.map((a, i) => {
                  const question = questions[i];
                  return (
                    <div
                      key={a.questionId}
                      className={`p-4 rounded-lg border ${
                        a.isCorrect
                          ? "border-green-300 bg-green-50"
                          : "border-red-300 bg-red-50"
                      }`}
                    >
                      <p className="font-semibold text-gray-800">
                        Q{i + 1}: {question?.question}
                      </p>
                      <p className="text-sm mt-1">
                        Your answer:{" "}
                        <span
                          className={
                            a.isCorrect ? "text-green-600" : "text-red-600"
                          }
                        >
                          {a.answer}
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : questions.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <p className="text-xl">No questions available for this test.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-sm text-gray-500">
                Answer all {questions.length} questions below:
              </p>
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className="border rounded-xl p-5 bg-gray-50"
                >
                  <p className="font-semibold text-gray-800 mb-3">
                    {index + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {Array.isArray(q.options) &&
                      q.options.map((opt, optIndex) => (
                        <label
                          key={optIndex}
                          className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                            answers[q.id] === opt
                              ? "border-theme bg-green-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${q.id}`}
                            value={opt}
                            checked={answers[q.id] === opt}
                            onChange={() => handleOptionSelect(q.id, opt)}
                            className="accent-theme"
                          />
                          <span className="text-gray-700">{opt}</span>
                        </label>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!loading && !result && questions.length > 0 && (
          <div className="flex items-center justify-end gap-3 p-6 border-t">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="primary-btn"
            >
              {submitting ? "Submitting..." : "Submit Test"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestViewer;
