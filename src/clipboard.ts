/**
 * Metni panoya kopyalar, başarısız olursa hata fırlatır.
 * Bazı uygulama içi tarayıcılar Clipboard API'ye izin vermediği için execCommand yedeği vardır.
 */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    // yedek yönteme geç
  }
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.append(field);
  field.select();
  const ok = document.execCommand('copy');
  field.remove();
  previousFocus?.focus({ preventScroll: true });
  if (!ok) throw new Error('Kopyalanamadı');
}
