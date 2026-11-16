import { AxiosError } from "axios";
import { createAxiosInstance } from "./client";

const ERROR_MESSAGES: Record<number, string> = {
  404: "summary not found",
  409: "summary has no content yet",
  503: "couldn't queue the quiz, try again",
};

export async function createQuiz(summaryId: string): Promise<string> {
  const api = createAxiosInstance({});
  try {
    const { data } = await api.post("quiz/generate_quiz", {
      summary_id: summaryId,
    });
    return data.quiz_id as string;
  } catch (e) {
    if (e instanceof AxiosError && e.response?.status) {
      throw new Error(
        ERROR_MESSAGES[e.response.status] ?? "generating quiz failed",
      );
    }
    throw e;
  }
}
