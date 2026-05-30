import axios from "axios";

// This endpoint is NOT under /v1/ — it's a top-level route on the backend.
// In dev, it goes through the Vite proxy to localhost:5000.
// In production, set VITE_API_BASE_URL env variable (e.g., https://green-iq-backend.onrender.com).
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const AskSathiChatBot = async (prompt) => {
  const { data } = await axios.post(
    `${BASE_URL}/find-complexity`,
    { prompt },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return data;
};

export { AskSathiChatBot };
