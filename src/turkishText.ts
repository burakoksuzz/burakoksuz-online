/** Metni büyük/küçük harf, Türkçe karakter ve şapka farkı olmadan karşılaştırılabilir hâle getirir. */
export function foldText(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
}

/** Arama metnindeki her kelime (baştaki # yok sayılır) alanların herhangi birinde geçiyorsa true döner. */
export function matchesSearch(query: string, fields: string[]): boolean {
  const words = foldText(query)
    .split(/\s+/)
    .map((word) => word.replace(/^#+/, ''))
    .filter(Boolean);
  const haystack = foldText(fields.join(' '));
  return words.every((word) => haystack.includes(word));
}
