import React, { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { aliasesFor, parseRoute } from './routes';
import { DOWNLOADS, VIDEOS } from './siteData';
import { matchesSearch } from './turkishText';

const MAX_RESULTS = 4;

/** Dosyalar ve dosyası olmayıp yalnızca sayfası olan videolar (ör. Token nedir?). */
const ENTRIES = [
  ...DOWNLOADS.map(({ id, keyword, title, desc }) => ({ id, keyword, title, desc })),
  ...VIDEOS.flatMap(({ downloadId, code, title, desc }) =>
    downloadId && !DOWNLOADS.some((d) => d.id === downloadId)
      ? [{ id: downloadId, keyword: code, title, desc }]
      : [],
  ),
];

/** Videoda geçen kodu yazıp doğrudan sayfaya gitmeyi sağlayan mobil arama kutusu. */
export default function CodeFinder({ onOpen }: { onOpen: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const hasQuery = query.replace(/#/g, '').trim() !== '';

  // Sıra: kısa linki birebir yazılan sayfa, koda uyanlar, başlık ve açıklamada geçenler
  const exactId = parseRoute('/', `#/${query.replace(/#/g, '').trim()}`);
  const rank = (entry: (typeof ENTRIES)[number]) => {
    if (entry.id === exactId) return 0;
    if (matchesSearch(query, [entry.keyword, ...aliasesFor(entry.id)])) return 1;
    return matchesSearch(query, [entry.keyword, entry.title, entry.desc]) ? 2 : 3;
  };
  const results = hasQuery
    ? ENTRIES.map((entry) => ({ entry, rank: rank(entry) }))
        .filter((r) => r.rank < 3)
        .sort((a, b) => a.rank - b.rank)
        .slice(0, MAX_RESULTS)
        .map((r) => r.entry)
    : [];

  return (
    <form
      className="bento-finder"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[0]) onOpen(results[0].id);
      }}
    >
      <label className="bento-finder-label" htmlFor="kod-ara">
        Videodaki kodu yaz
      </label>
      <div className="bento-finder-field">
        <Search size={18} aria-hidden="true" />
        <input
          id="kod-ara"
          type="search"
          enterKeyHint="go"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Örn. SİNEMA"
        />
      </div>

      {results.length > 0 && (
        <ul className="bento-finder-results">
          {results.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onOpen(item.id)}>
                <span className="bento-keyword-pill">#{item.keyword}</span>
                <span className="bento-finder-title">{item.title}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="bento-finder-empty" role="status">
        {hasQuery && results.length === 0 ? 'Bu kodla eşleşen dosya yok. Yazımı kontrol et.' : ''}
      </p>
    </form>
  );
}
