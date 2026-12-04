/** Page numbers with prev/next and a page-size picker. */
export function Pager({ page, pages, onPage, size, sizes, onSize }: { page: number; pages: number; onPage: (p: number) => void; size: number; sizes: number[]; onSize: (n: number) => void }) {
  const nums: (number | '…')[] = []
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…')
  return (
    <nav className="pager" aria-label="Pagination">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page">‹ Prev</button>
      <span className="pager-nums">
        {nums.map((n, i) => n === '…' ? <span key={`d${i}`} className="muted">…</span>
          : <button key={n} className={n === page ? 'chip on' : 'chip'} aria-current={n === page ? 'page' : undefined} onClick={() => onPage(n)}>{n}</button>)}
      </span>
      <button disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Next page">Next ›</button>
      <label className="pager-size muted small">Per page
        <select value={size} onChange={e => onSize(Number(e.target.value))}>{sizes.map(s => <option key={s} value={s}>{s}</option>)}</select>
      </label>
    </nav>
  )
}
