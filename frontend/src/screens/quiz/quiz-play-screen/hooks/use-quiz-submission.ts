import { useCallback, useEffect, useRef } from "react";
import { useSubmitQuizResponse } from "./use-submit-quiz-response";

type UseQuizSubmissionArgs = {
  quizId: string;
  optionIds: string[];
  score: number;
  isFinished: boolean;
};

export function useQuizSubmission({
  quizId,
  optionIds,
  score,
  isFinished,
}: UseQuizSubmissionArgs) {
  const {
    mutate: submit,
    status: submitStatus,
    error: submitError,
    reset: resetMutation,
  } = useSubmitQuizResponse();

  // Dismissing the error resets status to idle; this flag stops the effect
  // below from treating that as a fresh finish and resubmitting.
  const submitAttempted = useRef(false);

  useEffect(() => {
    if (isFinished && submitStatus === "idle" && !submitAttempted.current) {
      submitAttempted.current = true;
      submit({ quizId, optionIds, score });
    }
  }, [isFinished, submitStatus, optionIds, score, quizId, submit]);

  const retry = useCallback(() => {
    submit({ quizId, optionIds, score });
  }, [quizId, optionIds, score, submit]);

  // Clearing the error leaves submitAttempted set, so a dismissed failure is
  // never resubmitted automatically.
  const dismiss = useCallback(() => {
    resetMutation();
  }, [resetMutation]);

  const reset = useCallback(() => {
    resetMutation();
    submitAttempted.current = false;
  }, [resetMutation]);

  return { submitStatus, submitError, retry, dismiss, reset };
}
