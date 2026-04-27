export default function GlobalLoading() {
  return (
    <section className="tf-global-loading" role="status" aria-live="polite" aria-label="Loading page">
      <div className="tf-global-loading__inner">
        <span className="tf-global-loading__spinner" aria-hidden="true" />
        <p className="tf-global-loading__text">Loading TeamTide...</p>
      </div>
    </section>
  );
}
