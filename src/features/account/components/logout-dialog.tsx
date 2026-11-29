import { ConfirmDialog } from '@/components/ui';
import { useSignOut } from '@/features/auth';

type LogoutDialogProps = {
  visible: boolean;
  onClose: () => void;
};

export function LogoutDialog({ visible, onClose }: LogoutDialogProps) {
  const signOut = useSignOut();

  const handleConfirm = () => {
    onClose();
    signOut();
  };

  return (
    <ConfirmDialog
      visible={visible}
      title="Log out?"
      message="You will need to sign in again to place orders."
      confirmLabel="Log out"
      tone="danger"
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  );
}
