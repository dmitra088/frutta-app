export function formatUnreadSummary(unreadCount: number) {
  if (unreadCount <= 0) {
    return 'No unread messages';
  }
  return unreadCount === 1 ? '1 Unread Message' : `${unreadCount} Unread Messages`;
}
