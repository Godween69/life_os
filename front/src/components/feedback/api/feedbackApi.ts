import axios from "axios";
import type {
  CreateFeedbackRequest,
  CreateFeedbackResponse,
} from "./feedbackTypes";

const API_URL = import.meta.env.VITE_API_URL;

export const sendFeedback = async (
  data: CreateFeedbackRequest,
): Promise<CreateFeedbackResponse> => {
  const response = await axios.post<CreateFeedbackResponse>(
    `${API_URL}/feedback`,
    data,
    {
      withCredentials: true,
    },
  );

  return response.data;
};
