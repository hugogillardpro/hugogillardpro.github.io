import type { Metadata } from 'next';
import Link from 'next/link';
import Avis from '@/components/Avis';
import Contact from '@/components/Contact';
import Couple from '@/components/Couple';
import Film from '@/components/Film';
import HeroVideo from '@/components/HeroVideo';
import { Sceau } from '@/components/Brand';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import SectionFormules from '@/components/SectionFormules';
import WeddingCard from '@/components/WeddingCard';
import { getMariages } from '@/lib/content';
import { de } from '@/lib/format';
import { img } from '@/lib/images';
import { accueil, films, site } from '@/lib/site';

const titre = 'Hugo Gillard, photographe et vidéaste de mariage en Belgique';
const description =
  'Photographe et vidéaste de mariage en Belgique et en France : environ 700 photos retouchées, un teaser et un film. Découvrez des mariages complets.';

export const metadata: Metadata = {
  title: { absolute: titre },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: titre, description, url: '/', images: [`/img/${accueil.mariageEnUne}/og.jpg`] },
};

export default function Accueil() {
  const mariages = getMariages();
  // Les plus récents, avec les mariages qu'Hugo veut toujours montrer sur l'accueil (même sans date).
  const choisis = mariages.filter((m) => accueil.mariagesChoisis.includes(m.slug));
  const recents = [...mariages.filter((m) => !choisis.includes(m)).slice(0, 5 - choisis.length), ...choisis];
  const grande = img(accueil.apropos.grande);
  const petite = img(accueil.apropos.petite);
  const vignettes = new Map(films.map((f) => [f.id, img(`/img/films/${f.id}`)]));

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${site.url}/#site`, url: `${site.url}/`, name: site.nom, inLanguage: 'fr' },
      {
        '@type': 'Person',
        '@id': `${site.url}/#hugo`,
        name: site.nom,
        jobTitle: site.metier,
        url: `${site.url}/`,
        email: site.email,
        telephone: site.telephone,
        sameAs: [site.instagram, site.facebook],
      },
      {
        // Fiche d'entreprise lue par Google et les IA : la commune seulement, comme sur la fiche Google.
        // « Sur rendez-vous » n'a pas d'équivalent dans openingHours : il figure dans la description.
        '@type': 'LocalBusiness',
        '@id': `${site.url}/#entreprise`,
        name: site.legal.denomination ?? site.nom,
        description: `${site.metier}. ${site.zones}. ${site.horaires}.`,
        url: `${site.url}/`,
        image: `${site.url}/img/${accueil.mariageEnUne}/og.jpg`,
        email: site.email,
        telephone: site.telephone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.localite.ville,
          postalCode: site.localite.codePostal,
          addressRegion: site.localite.province,
          addressCountry: site.localite.pays,
        },
        areaServed: [
          { '@type': 'Country', name: 'Belgique' },
          { '@type': 'Country', name: 'France' },
        ],
        founder: { '@id': `${site.url}/#hugo` },
        hasMap: site.google,
        sameAs: [site.instagram, site.facebook, site.google],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonld} />

      <section className="hero" aria-label="Présentation">
        <HeroVideo
          src={accueil.video.src}
          srcVertical={accueil.video.srcVertical}
          affiche={img(accueil.video.affiche)}
          alt={`Extrait du film du mariage ${de(accueil.video.couple)}`}
        />
        <div className="conteneur hero__contenu">
          <Sceau className="hero__sceau" texte="var(--nuit-texte)" or="var(--or-clair)" trace />
          <h1 className="hero__titre">Photographe et vidéaste de mariage</h1>
          <p className="hero__sous">Dans toute la Belgique et toute la France, et partout où vous m'emmènerez.</p>
          <div className="hero__actions">
            <Link href="/mariages/" className="btn btn--clair">
              Voir les mariages
            </Link>
            <Link href="/#contact" className="btn btn--contour-clair">
              Vérifier ma date
            </Link>
          </div>
        </div>
        <p className="hero__legende">
          Film : <Link href={`/mariages/${accueil.video.mariage}/`}>{accueil.video.couple}</Link>
        </p>
      </section>

      <section className="section" id="approche" aria-labelledby="titre-approche">
        <div className="conteneur apropos">
          <div className="apropos__visuel">
            <div data-apparition="photo">
              <Photo image={grande} alt="" className="apropos__grande" sizes="(min-width: 1000px) 36vw, 100vw" />
            </div>
            <Photo
              image={petite}
              alt=""
              className="apropos__petite"
              sizes="(min-width: 1000px) 20vw, 54vw"
              data-apparition="fondu"
            />
          </div>
          <div className="apropos__texte">
            <h2 id="titre-approche">Vous vivez votre journée. Je m'occupe du reste.</h2>
            <div className="texte">
              <p>
                Je m'appelle Hugo Gillard. Je photographie et je filme des mariages dans toute la Belgique et toute la
                France, des préparatifs jusqu'à la pièce montée.
              </p>
              <p>
                Le jour J, je reste en retrait. Je photographie ce qui se passe, et je ne vous emprunte que le temps de
                quelques portraits. Le film reprend la journée sur une musique que nous choisissons ensemble.
              </p>
            </div>
            <Link href="/#prestations" className="lien">
              Voir les formules
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--serre" id="mariages" aria-labelledby="titre-mariages">
        <div className="conteneur">
          <div className="tete-section tete-section--ligne">
            <h2 id="titre-mariages">Des mariages, racontés dans l'ordre de la journée</h2>
            <Link href="/mariages/" className="lien">
              Tous les mariages
            </Link>
          </div>
          <div className="grille-mariages">
            {recents.map((m, i) => (
              <div key={m.slug} className={i === 0 ? 'large' : undefined}>
                <WeddingCard mariage={m} large={i === 0} prioritaire={i < 2} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--nuit" id="films" aria-labelledby="titre-films">
        <div className="conteneur">
          <div className="tete-section">
            <h2 id="titre-films">Le film de votre mariage</h2>
            <p className="chapo chapo--nuit">
              Les teasers de quatre mariages. Le film complet dure une dizaine de minutes, sur une musique que nous
              choisissons ensemble.
            </p>
          </div>
          <div className="films">
            {films.map((f) => (
              <div key={f.id} className="film">
                <Film id={f.id} titre={`Teaser du mariage ${de(f.couple)}`} vignette={vignettes.get(f.id)!} />
                <p className="film__titre">
                  {f.mariage ? (
                    <Link href={`/mariages/${f.mariage}/`} className="lien-discret">
                      <Couple nom={f.couple} />
                    </Link>
                  ) : (
                    <Couple nom={f.couple} />
                  )}
                </p>
                <p className="film__sous">Teaser de 30 secondes</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionFormules />
      <Avis />

      <Contact />
    </>
  );
}
