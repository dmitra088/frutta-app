export type FeedbackReason = {
  id: string;
  label: string;
};

export type FeedbackInput = {
  rating: number;
  reasonIds: string[];
};

export type FeedbackReceipt = {
  id: string;
  submittedAt: string;
};
