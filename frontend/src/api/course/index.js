import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

/**
 * Fetches courses for a given class name.
 *
 * @param {string} classname - The class/grade to fetch courses for
 * @returns {Promise<Object>} The API response data
 */
const getCoursesByClass = async (classname) => {
  const { data } = await AuthAPI().get(
    `/user/get-course?classname=${classname}`
  );
  return data;
};

/**
 * React Query hook to fetch courses by class ID.
 *
 * @param {string} classId - The class/grade identifier
 * @returns {Object} React Query result object with course data
 */
const useCoursesQuery = (classId) =>
  useQuery({
    queryKey: ["courses", classId],
    queryFn: () => getCoursesByClass(classId),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

export { useCoursesQuery };
