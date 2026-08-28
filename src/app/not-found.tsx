import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="page">
      <header>
        <Link href="/" className="wordmark">
          PlaneWise
        </Link>
      </header>
      <SearchForm />
      <div className="notice notice-box">
        <p>Cette page n’existe pas. Recherchez une immatriculation ci-dessus.</p>
      </div>
      <SiteFooter />
    </div>
  );
}
