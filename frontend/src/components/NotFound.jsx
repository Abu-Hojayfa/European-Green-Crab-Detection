import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-paper px-6 py-20 text-center">
      <div>
        <p className="font-mono text-[13px] font-semibold tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold uppercase tracking-[-0.01em] text-ink">
          This page drifted away
        </h1>
        <p className="mt-3 text-inksoft">
          The current carried it off. Let&apos;s get you back.
        </p>
        <Link
          to="/"
          className="mt-7 inline-block bg-accent px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-accent-dark"
        >
          Return to detector
        </Link>
      </div>
    </main>
  );
}
