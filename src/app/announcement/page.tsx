import type { Metadata } from 'next';
import Redirect from './Redirect';

// Neutral metadata so link previews (iMessage, Slack, Discord, etc.) show the
// normal site card instead of the destination. Kept out of search results.
export const metadata: Metadata = {
  title: 'Announcement',
  description: 'A quick update from Christopher Olsen.',
  robots: { index: false, follow: false },
};

export default function AnnouncementPage() {
  return <Redirect />;
}
