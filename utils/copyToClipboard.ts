export async function copyToClipboard(
    text: string,
    onSuccess?: () => void,
    onError?: () => void
  ) {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess?.();
    } catch (err) {
      console.error("Copy failed:", err);
      onError?.();
    }
  }
  