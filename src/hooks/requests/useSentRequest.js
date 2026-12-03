import { useCallback, useEffect, useState } from 'react';

// Holds the request just handed to the mail program and the copy button's state, for every request page.
export function useSentRequest() {
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);

  // The label reverts so the button offers the copy again; the timer lives in an effect
  // so leaving the page clears it.
  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const send = useCallback((request) => {
    setSent(request);
    setCopied(false);
    window.location.href = request.mailto;
  }, []);

  const copyRequest = useCallback(async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${sent.recipient}\nSubject: ${sent.subject}\n\n${sent.body}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, [sent]);

  return { sent, copied, send, copyRequest };
}
