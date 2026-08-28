import { formatAge } from "@/lib/pretty";
import type { AircraftFactSheet, Photo } from "@/lib/types";

type Fact = { label: string; value?: string };

function factsFor(aircraft: AircraftFactSheet): Fact[] {
  return [
    { label: "Immatriculation", value: aircraft.registration },
    { label: "Type / modèle", value: aircraft.type },
    { label: "Constructeur", value: aircraft.manufacturer },
    {
      label: "Âge",
      value: formatAge(aircraft.ageYears, aircraft.yearBuilt),
    },
    { label: "N° de série / MSN", value: aircraft.serial },
    { label: "Exploitant", value: aircraft.operator },
    { label: "Propriétaire", value: aircraft.owner },
    { label: "Statut", value: aircraft.status },
    { label: "Code OACI", value: aircraft.icaoType },
    { label: "Code IATA", value: aircraft.iataType },
    { label: "Code Mode S", value: aircraft.icao24 },
    { label: "Date de livraison", value: aircraft.deliveryDate },
    {
      label: "Autres immatriculations",
      value: aircraft.previousRegistrations?.join(", "),
    },
    { label: "Pays", value: aircraft.country },
  ].filter((fact) => Boolean(fact.value));
}

function PhotoBlock({
  photo,
  featured,
  registration,
}: {
  photo: Photo;
  featured: boolean;
  registration: string;
}) {
  const image = (
    // Planespotters ToS: load their URL as-is in the browser, do not proxy.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.url}
      alt={
        featured
          ? `Photographie de l’avion ${registration}`
          : `Photo supplémentaire de ${registration}`
      }
      width={photo.width ?? 800}
      height={photo.height ?? 530}
      className={featured ? "photo-main" : "photo-thumb"}
    />
  );

  return (
    <figure className={featured ? "photo-figure" : "photo-thumb-figure"}>
      <a href={photo.link}>{image}</a>
      <figcaption>
        Photo : {photo.photographer}
        {" · "}
        <a href={photo.link}>{photo.sourceName}</a>
      </figcaption>
    </figure>
  );
}

export function ResultPane({ aircraft }: { aircraft: AircraftFactSheet }) {
  const facts = factsFor(aircraft);
  const [hero, ...gallery] = aircraft.photos;

  return (
    <article className="result">
      <h2 className="result-reg">{aircraft.registration}</h2>
      <dl className="facts">
        {facts.map((fact) => (
          <div key={fact.label} className="fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {hero ? (
        <div className="photos">
          <PhotoBlock photo={hero} featured registration={aircraft.registration} />
          {gallery.length > 0 ? (
            <div className="photo-gallery">
              {gallery.slice(0, 4).map((photo) => (
                <PhotoBlock
                  key={photo.url}
                  photo={photo}
                  featured={false}
                  registration={aircraft.registration}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <p className="notice">
          Aucune photographie de cette cellule n’a été trouvée. La fiche ci-dessus
          reprend uniquement les données publiques disponibles.
        </p>
      )}
    </article>
  );
}

export function NotFoundPane({ registration }: { registration: string }) {
  return (
    <div className="notice notice-box">
      <p>
        Aucune fiche n’a été trouvée pour « {registration} ». Vérifiez le format
        de l’immatriculation (exemple : F-HTYA, G-ZBKA, N12345).
      </p>
    </div>
  );
}

export function InvalidPane() {
  return (
    <div className="notice notice-box">
      <p>
        Cette immatriculation n’est pas reconnue. Utilisez 2 à 10 caractères
        (lettres et chiffres), avec ou sans tiret.
      </p>
    </div>
  );
}

export function ErrorPane() {
  return (
    <div className="notice notice-box">
      <p>
        La recherche n’a pas pu aboutir. Réessayez dans un moment — les sources
        publiques peuvent être temporairement indisponibles.
      </p>
    </div>
  );
}

export function ResultSkeleton() {
  return (
    <div className="result" aria-hidden="true">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-photo" />
    </div>
  );
}
