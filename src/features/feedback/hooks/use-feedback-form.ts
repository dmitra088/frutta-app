import { useRouter } from 'expo-router';
import { useState } from 'react';

import { getErrorMessage } from '@/lib/api/api-error';
import { haptics } from '@/lib/haptics';
import { toast } from '@/lib/toast';

import { useSubmitFeedback } from '../api/feedback-queries';

export function useFeedbackForm() {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [reasonIds, setReasonIds] = useState<string[]>([]);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const { mutate: submitFeedback, isPending: isSubmitting } = useSubmitFeedback();

  const toggleReason = (reasonId: string) => {
    setReasonIds((current) =>
      current.includes(reasonId)
        ? current.filter((selectedId) => selectedId !== reasonId)
        : [...current, reasonId],
    );
  };

  const submit = () => {
    submitFeedback(
      { rating, reasonIds },
      {
        onSuccess: () => {
          setIsConfirmVisible(false);
          haptics.success();
          toast.success('Thanks for your feedback!');
          router.dismissTo('/');
        },
        onError: (error) => {
          setIsConfirmVisible(false);
          toast.error(getErrorMessage(error));
        },
      },
    );
  };

  return {
    rating,
    setRating,
    reasonIds,
    toggleReason,
    canSubmit: rating > 0,
    isConfirmVisible,
    openConfirm: () => setIsConfirmVisible(true),
    closeConfirm: () => setIsConfirmVisible(false),
    submit,
    isSubmitting,
  };
}
