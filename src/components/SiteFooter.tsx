import { t, type Lang } from "@/lib/i18n";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="site-footer">
      <p>
        <strong>PlaneWise</strong>
        {" · "}
        <a href="https://planewise.io">planewise.io</a>
      </p>
      <p>{t(lang, "footer")}</p>
    </footer>
  );
}
