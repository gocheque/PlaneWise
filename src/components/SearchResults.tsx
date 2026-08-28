import { lookupAircraft } from "@/lib/lookup";
import { normalizeRegistration } from "@/lib/normalize";
import {
  ErrorPane,
  InvalidPane,
  NotFoundPane,
  ResultPane,
} from "@/components/ResultPane";

export async function SearchResults({ query }: { query: string }) {
  const result = await lookupAircraft(query);

  if (result.status === "invalid") return <InvalidPane />;
  if (result.status === "not_found") {
    return (
      <NotFoundPane
        registration={normalizeRegistration(query) ?? query.toUpperCase()}
      />
    );
  }
  if (result.status === "error") return <ErrorPane />;
  return <ResultPane aircraft={result.aircraft} />;
}
