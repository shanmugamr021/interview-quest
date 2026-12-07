/** Progress line plus Previous / Next buttons for the Notes reader. */
export function ReaderFooter({ index, total, canPrev, canNext, onPrev, onNext }: { index: number; total: number; canPrev: boolean; canNext: boolean; onPrev: () => void; onNext: () => void }) {
  return (
    <footer className="elite-foot">
      <div className="elite-progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1}>
        <i style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>
      <div className="elite-foot-row">
        <button className="elite-nav" disabled={!canPrev} onClick={onPrev} aria-label="Previous note">‹</button>
        <span className="elite-count"><b>{(index + 1).toLocaleString()}</b> / {total.toLocaleString()}<small className="muted"> · swipe or ← →</small></span>
        <button className="elite-nav primary" disabled={!canNext} onClick={onNext} aria-label="Next note">›</button>
      </div>
    </footer>
  )
}
