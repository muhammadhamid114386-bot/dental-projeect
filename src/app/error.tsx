'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="inner-page container">
      <div className="empty-state">
        <h1>Something interrupted your visit.</h1>
        <p>
          Please try again in a moment, or return to the homepage to continue exploring the demo.
        </p>
        <button className="button" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
