import { getErrorMessage } from '@/lib/api/api-error';
import { haptics } from '@/lib/haptics';
import { toast } from '@/lib/toast';

import { useSubmitEnquiry } from '../api/events-queries';

const ENQUIRY_SENT_MESSAGE = 'Enquiry sent! Our events team will call you shortly.';

export function useEventEnquiry() {
  const { mutateAsync, isPending } = useSubmitEnquiry();

  const sendEnquiry = (itemId: string) => {
    mutateAsync(itemId).then(
      () => {
        haptics.success();
        toast.success(ENQUIRY_SENT_MESSAGE);
      },
      (error: unknown) => {
        toast.error(getErrorMessage(error));
      },
    );
  };

  return { sendEnquiry, isSending: isPending };
}
