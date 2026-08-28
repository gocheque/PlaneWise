import { ResultSkeleton } from "@/components/ResultPane";

export default function Loading() {
  return (
    <div className="page">
      <header>
        <span className="wordmark">PlaneWise</span>
      </header>
      <ResultSkeleton />
    </div>
  );
}
