import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

/**
 * Fetches all available subjects from the API.
 *
 * @returns {Promise<Object>} The API response containing subjects
 */
const getallSubjects = async () => {
  const { data } = await AuthAPI().get("/user/get-subjects");
  return data;
};

/**
 * Fetches materials for a specific subject.
 *
 * @param {string} subjectName - The name of the subject to get materials for
 * @returns {Promise<Object>} The API response containing materials
 */
const getmaterial = async (subjectName) => {
  const { data } = await AuthAPI().get("/user/get-materials", {
    params: {
      subjectName, 
    },
  });
  return data;
};

/**
 * Creates a new study material.
 *
 * @param {Object} formdata - The material data to submit
 * @returns {Promise<Object>} The API response
 */
const createMaterial = async (formdata) => {
  const { data } = await AuthAPI().post("/user/create-material", formdata);
  return data;
};

/**
 * React Query hook to fetch all subjects.
 *
 * @returns {Object} React Query result with subjects data
 */
const getSubjectsQuery = () =>
  useQuery({
    queryKey: ["get-subjects"],
    queryFn: () => getallSubjects(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

export { getmaterial, getSubjectsQuery, createMaterial };
