import { ScrollView, StyleSheet } from 'react-native';

import { AppHeader, Button, ConfirmDialog, Divider, Screen } from '@/components/ui';
import { useSafeBottomPadding } from '@/hooks/use-safe-bottom-padding';

import { FeedbackIntro } from '../components/feedback-intro';
import { FeedbackReasons } from '../components/feedback-reasons';
import { StarRating } from '../components/star-rating';
import { MAX_RATING } from '../constants';
import { useFeedbackForm } from '../hooks/use-feedback-form';

export function FeedbackScreen() {
  const form = useFeedbackForm();
  const bottomSpacing = useSafeBottomPadding();

  return (
    <Screen backgroundColor="primarySurface">
      <AppHeader title="FeedBack" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <FeedbackIntro />
        <StarRating value={form.rating} onChange={form.setRating} style={styles.rating} />
        <Divider color="feedbackDivider" style={styles.divider} />
        <FeedbackReasons selectedIds={form.reasonIds} onToggle={form.toggleReason} />
        <Button
          label="Submit"
          shape="rounded"
          fullWidth
          labelSize={18}
          labelWeight="medium"
          disabled={!form.canSubmit}
          onPress={form.openConfirm}
          style={[styles.submit, { marginBottom: bottomSpacing }]}
        />
      </ScrollView>
      <ConfirmDialog
        visible={form.isConfirmVisible}
        title="Submit feedback?"
        message={`You rated your experience ${form.rating} out of ${MAX_RATING}.`}
        confirmLabel="Submit"
        loading={form.isSubmitting}
        onConfirm={form.submit}
        onCancel={form.closeConfirm}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: 22,
    paddingHorizontal: 20,
  },
  rating: {
    marginTop: 18,
  },
  divider: {
    marginTop: 20,
    marginBottom: 16,
  },
  submit: {
    marginTop: 'auto',
    paddingVertical: 14,
  },
});
