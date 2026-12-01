import { useEffect } from 'react';

/**
 * Reusable React Hook to update the browser window title in Single Page Applications.
 * This ensures accurate accessibility context and professional visual details.
 */
export default function useTitle(title: string) {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${title} | AscendIQ`;
    return () => {
      document.title = originalTitle;
    };
  }, [title]);
}
