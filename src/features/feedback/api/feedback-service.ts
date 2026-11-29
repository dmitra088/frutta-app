import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { db, nextSequence } from '@/mocks/db';

import { MAX_RATING } from '../constants';
import type { FeedbackInput, FeedbackReason, FeedbackReceipt } from '../types';

export { MAX_RATING };

export const feedbackService = {
  getReasons: () => mockRequest<FeedbackReason[]>(() => db.feedbackReasons),

  submit: (input: FeedbackInput) =>
    mockRequest<FeedbackReceipt>(
      () => {
        if (input.rating < 1 || input.rating > MAX_RATING) {
          throw new ApiError('Please choose a rating before submitting.', 422);
        }
        const receipt: FeedbackReceipt = {
          id: `FB-${nextSequence('feedback')}`,
          submittedAt: new Date().toISOString(),
        };
        db.feedback.push({ ...input, ...receipt });
        return receipt;
      },
      { latency: 700 },
    ),
};
