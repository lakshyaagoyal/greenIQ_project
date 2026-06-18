import React, { useState } from "react";
import { createTest } from "../../api/test";
import { TextField, IconButton } from "@mui/material";
import { AiOutlinePlus, AiOutlineDelete, AiOutlineClose } from "react-icons/ai";
import toast from "react-hot-toast";

function CreateTest() {
  const [testInfo, setTestInfo] = useState({
    title: "",
    description: "",
    subjectname: "",
    classname: "",
  });

  // Question management state
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({
    question: "",
    options: ["", ""],
    correctAnswer: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setTestInfo((prev) => ({ ...prev, [name]: value }));
  };

  // ---- Question builder ----

  const handleQuestionTextChange = (value) => {
    setCurrentQuestion((prev) => ({ ...prev, question: value }));
  };

  const handleOptionChange = (index, value) => {
    setCurrentQuestion((prev) => {
      const options = [...prev.options];
      options[index] = value;
      return { ...prev, options };
    });
  };

  const addOption = () => {
    setCurrentQuestion((prev) => ({
      ...prev,
      options: [...prev.options, ""],
    }));
  };

  const removeOption = (index) => {
    setCurrentQuestion((prev) => {
      const options = prev.options.filter((_, i) => i !== index);
      // If the correct answer was the removed option, reset it
      const correctAnswer =
        prev.correctAnswer === prev.options[index] ? "" : prev.correctAnswer;
      return { ...prev, options, correctAnswer };
    });
  };

  const handleCorrectAnswerChange = (value) => {
    setCurrentQuestion((prev) => ({ ...prev, correctAnswer: value }));
  };

  const resetCurrentQuestion = () => {
    setCurrentQuestion({
      question: "",
      options: ["", ""],
      correctAnswer: "",
    });
    setEditingIndex(null);
  };

  const addQuestionToList = () => {
    // Validate
    if (!currentQuestion.question.trim()) {
      toast.error("Please enter the question text");
      return;
    }
    const filledOptions = currentQuestion.options.filter((o) => o.trim());
    if (filledOptions.length < 2) {
      toast.error("Please provide at least 2 options");
      return;
    }
    if (!currentQuestion.correctAnswer.trim()) {
      toast.error("Please select the correct answer");
      return;
    }
    if (!currentQuestion.options.includes(currentQuestion.correctAnswer)) {
      toast.error("Correct answer must be one of the options");
      return;
    }

    if (editingIndex !== null) {
      // Update existing question
      setQuestions((prev) => {
        const updated = [...prev];
        updated[editingIndex] = { ...currentQuestion };
        return updated;
      });
      toast.success("Question updated");
    } else {
      // Add new question
      setQuestions((prev) => [...prev, { ...currentQuestion }]);
      toast.success("Question added");
    }

    resetCurrentQuestion();
  };

  const editQuestion = (index) => {
    setCurrentQuestion({ ...questions[index] });
    setEditingIndex(index);
  };

  const removeQuestion = (index) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
    if (editingIndex === index) {
      resetCurrentQuestion();
    }
    toast.success("Question removed");
  };

  // ---- Test creation ----

  const createTestHandler = async () => {
    // Validate test info
    if (!testInfo.title.trim() || !testInfo.subjectname.trim() || !testInfo.classname.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const payload = {
        ...testInfo,
        questions: questions.length > 0 ? questions : undefined,
      };
      const response = await createTest(payload);

      if (response.success) {
        toast.success(`Test created with ${questions.length} question(s)`);
        setTestInfo({
          title: "",
          description: "",
          subjectname: "",
          classname: "",
        });
        setQuestions([]);
      } else {
        toast.error(response.message || "Failed to create test");
      }
    } catch (error) {
      toast.error("Error creating test: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
      <h1 className="text-3xl font-merri mb-6 dark:text-dark-text">Create a Test</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left column: Test info */}
        <div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-dark-text mb-4">Test Details</h2>
          <form className="font-comf space-y-4">
            <TextField
              name="title"
              label="Test Name *"
              value={testInfo.title}
              onChange={handleInputChange}
              fullWidth
              required
            />
            <TextField
              name="description"
              label="Description"
              value={testInfo.description}
              onChange={handleInputChange}
              fullWidth
              multiline
              rows={3}
            />
            <TextField
              name="subjectname"
              label="Subject *"
              value={testInfo.subjectname}
              onChange={handleInputChange}
              fullWidth
              required
            />
            <TextField
              name="classname"
              label="Class *"
              value={testInfo.classname}
              onChange={handleInputChange}
              fullWidth
              required
            />
          </form>

          {/* Question count summary */}
          {questions.length > 0 && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                {questions.length} question{questions.length !== 1 ? "s" : ""} added
              </p>
              <ul className="mt-2 space-y-1">
                {questions.map((q, i) => (
                  <li key={i} className="flex items-center justify-between text-sm text-blue-700">
                    <span className="truncate flex-1">
                      <span className="font-medium">Q{i + 1}:</span> {q.question}
                    </span>
                    <div className="flex gap-1 ml-2">
                      <button
                        type="button"
                        onClick={() => editQuestion(i)}
                        className="text-xs px-2 py-0.5 rounded bg-blue-200 hover:bg-blue-300 transition"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeQuestion(i)}
                        className="text-xs px-2 py-0.5 rounded bg-red-200 hover:bg-red-300 transition"
                      >
                        <AiOutlineDelete className="inline" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Create button */}
          <button
            onClick={createTestHandler}
            className="primary-btn text-md mt-6 w-full"
          >
            Create Test with {questions.length} Question{questions.length !== 1 ? "s" : ""}
          </button>
        </div>

        {/* Right column: Question builder */}
        <div className="border-l lg:pl-8">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-dark-text mb-4">
            {editingIndex !== null ? "Edit Question" : "Add a Question"}
          </h2>

          <div className="space-y-4">
            {/* Question text */}
            <TextField
              label="Question *"
              value={currentQuestion.question}
              onChange={(e) => handleQuestionTextChange(e.target.value)}
              fullWidth
              multiline
              rows={2}
            />

            {/* Options */}
            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-dark-muted mb-2">
                Options * (select the correct answer)
              </label>
              {currentQuestion.options.map((opt, index) => (
                <div key={index} className="flex items-center gap-2 mb-2">
                  <input
                    type="radio"
                    name="correctAnswer"
                    value={opt}
                    checked={currentQuestion.correctAnswer === opt}
                    onChange={(e) => handleCorrectAnswerChange(e.target.value)}
                    className="accent-green-600 shrink-0"
                    title="Mark as correct answer"
                  />
                  <TextField
                    label={`Option ${index + 1}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    fullWidth
                    size="small"
                  />
                  {currentQuestion.options.length > 2 && (
                    <IconButton
                      size="small"
                      onClick={() => removeOption(index)}
                      color="error"
                      aria-label={`Remove option ${index + 1}`}
                    >
                      <AiOutlineClose size={16} />
                    </IconButton>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addOption}
                className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 mt-1"
              >
                <AiOutlinePlus /> Add option
              </button>
            </div>

            {/* Add / Update question button */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addQuestionToList}
                className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition flex items-center gap-2"
              >
                <AiOutlinePlus />
                {editingIndex !== null ? "Update Question" : "Add to Test"}
              </button>
              {editingIndex !== null && (
                <button
                  type="button"
                  onClick={resetCurrentQuestion}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {/* Hint about correct answer */}
            <p className="text-xs text-gray-400 mt-2">
              Select the radio button next to the correct answer to mark it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTest;
