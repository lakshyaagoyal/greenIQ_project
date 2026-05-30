import { useQuery } from "@tanstack/react-query";
import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

/**
 * Confirms a meeting as a mentor.
 *
 * @param {string} meetingId - The ID of the meeting to confirm
 * @returns {Promise<void>}
 */
const updateMeetingMentor = async (meetingId) => {
  await AuthAPI().post("/user/confirm-meeting", { meetingId });
};

/**
 * Fetches all meetings for a mentor.
 *
 * @returns {Promise<Object>} The API response with meetings data
 */
const getMeetingsMentor = async () => {
  const { data } = await AuthAPI().get("/user/get-meetings");
  return data;
};

/**
 * Books a new meeting with provided details.
 *
 * @param {Object} meetinginfo - The meeting details (mentor ID, dates, etc.)
 * @returns {Promise<Object>} The API response
 */
const bookMeeting = async (meetinginfo) => {
  const { data } = await AuthAPI().post("/user/book-meeting", meetinginfo);
  return data;
};

/**
 * Fetches the current user's requested meetings.
 *
 * @returns {Promise<Object>} The API response with user's meetings
 */
const getMyRequestedMeetings = async () => {
  const { data } = await AuthAPI().get("/user/my-meetings");
  return data;
};

/**
 * Fetches the list of available mentors.
 *
 * @returns {Promise<Object>} The API response with mentors
 */
const GetMentors = async () => {
  const { data } = await AuthAPI().get("/user/mentors");
  return data;
};

/**
 * React Query hook to fetch the list of mentors.
 *
 * @returns {Object} React Query result with mentors data
 */
const getMentorsQuery = () =>
  useQuery({
    queryKey: ["mentors"],
    queryFn: () => GetMentors(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

/**
 * React Query hook to fetch the current user's requested meetings.
 *
 * @returns {Object} React Query result with user's meetings
 */
const myRequestedMeetingsQuery = () =>
  useQuery({
    queryKey: ["meetings"],
    queryFn: () => getMyRequestedMeetings(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

/**
 * React Query hook to fetch all meetings for a mentor.
 *
 * @returns {Object} React Query result with mentor's meetings
 */
const getMentorMeetingsQuery = () =>
  useQuery({
    queryKey: ["mentor-meetings"],
    queryFn: () => getMeetingsMentor(),
    select: (data) => {
      const res = data.message;
      return res;
    },
  });

export {
  getMentorsQuery,
  bookMeeting,
  myRequestedMeetingsQuery,
  getMentorMeetingsQuery,
  updateMeetingMentor,
};
