import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;
const postQuestion = async (text) => {
  const { data } = await AuthAPI().post("/user/create-question", { text });
  return data;
};
const answerReply = async (text, questionId) => {
  const { data } = await AuthAPI().post("/user/answer-question", {
    text,
    questionId,
  });
  return data;
};
const deleteMyQuestion = async (QuestionId) => {
  const { data } = await AuthAPI().delete(
    `/user/delete-question/${QuestionId}`
  );
  return data;
};

const getAllquestionsInfo = async (searchText) => {
  searchText = searchText || "";

  try {
    const { data } = await AuthAPI().get(
      `/user/get-allquestions/?searchText=${searchText}`
    );
    return data.message;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const getAllquestionsInfoQuery = () =>
  useQuery({
    queryKey: ["questions"],
    queryFn: () => getAllquestionsInfo(""),
    select: (data) => {
      return data;
    },
  });
export {
  getAllquestionsInfoQuery,
  postQuestion,
  answerReply,
  deleteMyQuestion,
  getAllquestionsInfo,
};
