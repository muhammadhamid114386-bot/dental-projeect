'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="inner-page container">
      <div className="empty-state">
        <h1>Something interrupted your visit.</h1>
        <p>
          Please try again in a moment. Your submitted request may already be saved; contact the
          clinic before sending a duplicate.
        </p>
        <button className="button" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
