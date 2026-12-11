import axios from "@/utils/axios";

interface CreateFeedbackParams {
  interviewId: string;
  userId: number; // Changed from string to number based on context
  transcript: Array<{ role: string; content: string }>;
  feedbackId?: string; // Optional, might not be used in new flow but keeping for compatibility
}

export async function createFeedback(params: CreateFeedbackParams) {
  try {
    const { interviewId, transcript } = params;

    const res = await axios.post("/feedback/create-feedback", {
      interviewId,
      transcript,
    });

    if (res.data.success) {
      return { success: true, feedbackId: res.data.interviewId }; // Mapping interviewId to feedbackId as expected by component
    }
    return { success: false };

  } catch (error) {
    console.error("Error creating feedback:", error);
    return { success: false, error: "Failed to create feedback" };
  }
}


interface CreateQuestionsParams {
  role: string;
  type: string;
  level: string;
  techstack: string;
  amount: string;
  userid: number;
}

export async function createQuestions(params: CreateQuestionsParams) {
  try {
    const res = await axios.post("/ai-interviews", params);

    if (res.data.success) {
      return {
        success: true,
        interviewId: res.data.interviewId,
        questions: res.data.questions,
      };
    }

    return {
      success: false,
      error: res.data.message || "Failed to generate interview questions",
    };
  } catch (error: any) {
    console.error("Error creating questions:", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Failed to generate interview questions",
    };
  }
}
