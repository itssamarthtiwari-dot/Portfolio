/* Clipboard and share helpers with a fallback for browsers where the async
   clipboard API is unavailable (non-secure contexts, older Safari, etc.). */

export async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* Permission denied or API blocked — fall through to the legacy path. */
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

/* Uses the native share sheet when available and falls back to copying the
   current URL. `cancelled` means the person dismissed the sheet deliberately. */
export async function sharePage(): Promise<ShareResult> {
  const url = window.location.href;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'Samarth Tiwari',
        text: "Building what's next.",
        url,
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
      /* Anything else — fall back to copying the link. */
    }
  }

  return (await copyText(url)) ? 'copied' : 'failed';
}
