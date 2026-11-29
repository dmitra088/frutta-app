import { useMutation, useQuery } from '@tanstack/react-query';

import { feedbackService } from './feedback-service';

export const feedbackKeys = {
  all: ['feedback'] as const,
  reasons: () => [...feedbackKeys.all, 'reasons'] as const,
};

export function useFeedbackReasons() {
  return useQuery({
    queryKey: feedbackKeys.reasons(),
    queryFn: feedbackService.getReasons,
    staleTime: Infinity,
  });
}

export function useSubmitFeedback() {
  return useMutation({
    mutationFn: feedbackService.submit,
  });
}
