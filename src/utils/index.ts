export const getMinutesAgo = (dateString?: string) => {
  if (!dateString) return 'Just now';

  const now = new Date();
  const date = new Date(dateString);

  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffMinutes <= 0) return 'Just now';
  if (diffMinutes > 60) return '60+ min ago';

  return `${diffMinutes} min ago`;
};
