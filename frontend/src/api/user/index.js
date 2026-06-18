import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

/**
 * Fetches the currently authenticated user's details from the API.
 *
 * @returns {Promise<Object>} The API response with user details
 */
const GetUser = async () => {
  const { data } = await AuthAPI().get("/user/user-details");
  return data;
};

/**
 * React Query hook to fetch the current user's details.
 * The query is cached under the "user-details" key and
 * selects the `message` field from the API response.
 *
 * @returns {Object} React Query result with the user data (null if not authenticated)
 */
const GetUserQuery = () =>
  useQuery({
    queryKey: ["user-details"],
    queryFn: () => GetUser(),
    select: (data) => {
      const res = data.message;
      return res;
    },
    // Skip query if no token is present (prevents 401 noise on public pages)
    enabled: typeof window !== "undefined" && !!localStorage.getItem("token"),
    retry: false,
  });

export { GetUserQuery };
