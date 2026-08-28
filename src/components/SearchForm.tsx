import Link from "next/link";
import { EXAMPLE_REGISTRATIONS } from "@/lib/examples";

type SearchFormProps = {
  defaultValue?: string;
};

export function SearchForm({ defaultValue }: SearchFormProps) {
  return (
    <div className="search-block">
      <form
        action="/"
        method="get"
        role="search"
        className="search-form"
        key={defaultValue ?? "empty"}
      >
        <label htmlFor="q" className="sr-only">
          Immatriculation de l’avion
        </label>
        <input
          id="q"
          name="q"
          type="search"
          inputMode="text"
          autoCapitalize="characters"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          placeholder="F-HTYA"
          defaultValue={defaultValue}
          required
          maxLength={12}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Rechercher
        </button>
      </form>
      <ul className="chips">
        {EXAMPLE_REGISTRATIONS.map((example) => (
          <li key={example.registration}>
            <Link
              href={`/?q=${encodeURIComponent(example.registration)}`}
              title={example.hint}
            >
              {example.registration}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
