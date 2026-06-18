import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

const createTest = async (testInfo) => {
  const { data } = await AuthAPI().post("/user/create-test", testInfo);
  return data;
};
const getMyTest = async () => {
  const { data } = await AuthAPI().get("/user/get-my-test", "11");
  return data;
};

const getMentorTest = async () => {
  const { data } = await AuthAPI().get("/user/get-test");
  return data;
};
const deleteTest = async (testId) => {
  const { data } = await AuthAPI().delete(`/user/delete-test?id=${testId}`);
  return data;
};
const useTestsQuery = () =>
  useQuery({
    queryKey: ["get-my-Tests"],
    queryFn: () => getMyTest(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });
const useMentorTestsQuery = () =>
  useQuery({
    queryKey: ["get-mentor-Tests"],
    queryFn: () => getMentorTest(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

/**
 * Fetches questions for a specific test.
 * @param {string} testId
 * @returns {Promise<Object>}
 */
const getTestQuestions = async (testId) => {
  const { data } = await AuthAPI().get(`/user/test-taking/${testId}/questions`);
  return data;
};

/**
 * Submits test answers.
 * @param {string} testId
 * @param {Array<{questionId: string, answer: string}>} answers
 * @returns {Promise<Object>}
 */
const submitTestAnswers = async (testId, answers) => {
  const { data } = await AuthAPI().post(`/user/test-taking/${testId}/submit`, { answers });
  return data;
};

/**
 * Fetches the user's past attempts for a test.
 * @param {string} testId
 * @returns {Promise<Object>}
 */
const getTestAttempts = async (testId) => {
  const { data } = await AuthAPI().get(`/user/test-taking/${testId}/attempts`);
  return data;
};

/**
 * Adds questions to an existing test.
 * @param {string} testId
 * @param {Array<{question: string, options: string[], correctAnswer: string}>} questions
 * @returns {Promise<Object>}
 */
const addQuestionsToTest = async (testId, questions) => {
  const { data } = await AuthAPI().post("/user/add-questions", { testId, questions });
  return data;
};

export { createTest, useMentorTestsQuery, deleteTest, useTestsQuery, getTestQuestions, submitTestAnswers, getTestAttempts, addQuestionsToTest };
