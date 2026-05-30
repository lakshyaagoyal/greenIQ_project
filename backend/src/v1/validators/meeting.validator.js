import { z } from "zod";

export const bookMeetingSchema = z.object({
  guestId: z.string().min(1, "Guest ID is required"),
  notes: z.string().optional(),
  dates: z
    .array(z.string())
    .min(1, "At least one date is required")
    .max(3, "Maximum 3 dates allowed"),
});

export const confirmMeetingSchema = z.object({
  meetingId: z.string().min(1, "Meeting ID is required"),
});
