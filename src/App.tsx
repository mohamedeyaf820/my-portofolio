import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { certificate, humidity, paper, person, type Step } from './content';
import { en } from './en';
import { fr } from './fr';

/** Chaque langue a sa page : index.html en français, en/index.html en anglais. */
const t = document.documentElement.lang === 'en' ? en : fr;
const { trustfund, samm, mushafplus, alKamil, others } = t.projects;

const mushaf = [
  { file: 'sepia-reader', alt: mushafplus.sepia },
  { file: 'prayers', alt: mushafplus.prayers },
  { file: 'light-home', alt: mushafplus.home },
  { file: 'dark-reader', alt: mushafplus.dark },
];

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
const NewTab = () => <span className="sr">{` ${t.newTab}`}</span>;
const decimal = (n: number) => n.toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const WORST = Math.max(...humidity.map((h) => h.error));

/** Sous cette largeur, la galerie défile : elle doit alors être atteignable au clavier. */
const wide = window.matchMedia('(min-width: 67.5em)');
const onWide = (notify: () => void) => {
  wide.addEventListener('change', notify);
  return () => wide.removeEventListener('change', notify);
};

const Entry = ({ step, now, children }: { step: Step; now?: boolean; children?: ReactNode }) => (
  <li>
    <p className="when">{step.when}{now && <span className="tag">{t.journey.now}</span>}</p>
    <div>
      <h4>{step.what}</h4>
      <p className="where">{step.where}</p>
      {step.detail && <p className="detail">{step.detail}</p>}
      {step.link && <a className="link" href={step.link.href}>{step.link.label}</a>}
      {children}
    </div>
  </li>
);

const Phone = ({ file, alt, width = 640, height = 1333 }: { file: string; alt: string; width?: number; height?: number }) => (
  <img className="phone" src={`/img/${file}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
);

export function App() {
  const isWide = useSyncExternalStore(onWide, () => wide.matches);

  // Les polices changent un peu les hauteurs : à l'ouverture d'une ancre, on s'y replace une fois.
  useEffect(() => {
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (!location.hash || entry?.type === 'back_forward') return;
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    go(); // met la page en forme, ce qui lance le chargement des polices
    document.fonts.ready.then(() => requestAnimationFrame(go));
  }, []);

  return (
    <>
      <a className="skip" href="#contenu">{t.skip}</a>
      <header className="wrap top">
        <a className="brand" href="#contenu">Mohamed Faye</a>
        <nav aria-label={t.nav.label}>
          <a href="#parcours">{t.nav.journey}</a>
          <a href="#competences">{t.nav.skills}</a>
          <a href="#projets">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a className="lang" href={t.other.href} lang={t.other.lang} hrefLang={t.other.lang}>{t.other.label}</a>
      </header>

      <main id="contenu" tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="accroche">
          <div className="hero-text">
            <p className="who">{t.hero.who}</p>
            <h1 id="accroche">{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="actions">
              <a className="button" href="#parcours">{t.hero.journey}</a>
              <a className="button light" href="#projets">{t.hero.projects}</a>
            </div>
          </div>
          <div className="scene">
            <div className="panel">
              <img src="/img/mohamed-faye.webp" width={592} height={600} alt={t.hero.portrait} />
            </div>
            <a className="card" href="#trustfund">
              <img src="/img/trustfund-home.webp" width={640} height={1333} alt="" />
              <span>
                {t.hero.cardTop}
                <strong>{t.hero.cardTitle}</strong>
                {t.hero.cardDetail}
              </span>
            </a>
          </div>
        </section>

        <div className="wrap thread">
          <ul className="facts" aria-label={t.factsLabel}>
            {t.facts.map(([n, what]) => <li key={n}><strong>{n}</strong>{what}</li>)}
          </ul>

          <section id="parcours" className="journey" aria-labelledby="parcours-titre">
            <h2 id="parcours-titre">{t.journey.title}</h2>
            {t.journey.chapters.map((c) => (
              <div key={c.title} className="chapter">
                <h3>{c.title}</h3>
                <ol className="work">
                  {c.work.map((s, i) => <Entry key={s.what} step={s} now={c.now && i === 0} />)}
                </ol>
                <ol className="study">
                  <Entry step={c.study}>
                    {c === t.journey.chapters[0] && (
                      <div className="certificate">
                        <img src="/img/certificat-udemy.webp" width={1115} height={820} loading="lazy" decoding="async" alt={t.journey.certificateAlt} />
                        <p lang="en">{certificate.title}</p>
                        <p className="detail">{t.journey.certificateIssued} <span className="number">{certificate.number}</span></p>
                        <a className="link" href={certificate.href} {...external}>{t.journey.certificateLink}<NewTab /></a>
                      </div>
                    )}
                  </Entry>
                </ol>
              </div>
            ))}
          </section>
        </div>

        <section id="competences" className="skills" aria-labelledby="competences-titre">
          <div className="wrap">
            <h2 id="competences-titre">{t.skills.title}</h2>
            <ul>
              {t.skills.list.map((s, i) => <li key={i}><p className="say">{s.say}</p><p>{s.seen}</p></li>)}
            </ul>
            <p className="languages">{t.skills.languages}</p>
          </div>
        </section>

        <section id="recherche" className="wrap research" aria-labelledby="recherche-titre">
          <div className="stack">
            <h2 id="recherche-titre">{t.research.title}</h2>
            <p className="aim" lang="en">{paper.title}</p>
            <p>{paper.authors.join(', ')}</p>
            <p>{t.research.text}</p>
            <p className="detail">{t.research.status}</p>
            <div className="actions">
              <a className="button" href={paper.programme} {...external}>{t.research.programme}<NewTab /></a>
              <a className="link" href={paper.notebooks} {...external}>{t.research.notebooks}<NewTab /></a>
            </div>
          </div>
          <figure className="result">
            <h3>{t.research.chartTitle}</h3>
            <p className="detail">{t.research.chartHelp}</p>
            <dl>
              {humidity.map((h) => (
                <div key={h.error} className={h.best ? 'best' : undefined}>
                  <dt>{h.model ?? t.research.simpleRule}</dt>
                  <dd><span className="bar" style={{ width: `${(h.error / WORST) * 100}%` }} aria-hidden="true" /><span>{decimal(h.error)}</span></dd>
                </div>
              ))}
            </dl>
            <figcaption>{t.research.chartNote}</figcaption>
          </figure>
        </section>

        <section id="projets" className="projects" aria-labelledby="projets-titre">
          <div className="wrap">
            <h2 id="projets-titre">{t.projects.title}</h2>

            <article id="trustfund" className="project">
              <div className="stack">
                <h3>TrustFund</h3>
                <p className="aim">{trustfund.aim}</p>
                <p>{trustfund.text}</p>
                <p className="detail">{trustfund.stack}</p>
                <a className="button" href="https://github.com/mohamedeyaf820/prototype-trustfund" {...external}>{trustfund.link}<NewTab /></a>
              </div>
              <div className="screens">
                <Phone file="trustfund-home" alt={trustfund.home} />
                <Phone file="trustfund-coach" alt={trustfund.coach} />
              </div>
            </article>

            <article id="samm" className="project flip">
              <div className="stack">
                <h3>Samm Wergu Yaram</h3>
                <p className="aim">{samm.aim}</p>
                <p>{samm.text}</p>
                <p className="detail">Python, Llama Guard 4</p>
              </div>
              <figure className="chat">
                <blockquote className="ask">{samm.ask}</blockquote>
                <div className="reply">
                  <h4>{samm.openTitle}</h4>
                  <p>{samm.open}</p>
                </div>
                <div className="reply safe">
                  <h4>{samm.safeTitle}</h4>
                  <p>{samm.safe}</p>
                </div>
                <figcaption>{samm.note}</figcaption>
              </figure>
            </article>
          </div>

          <article id="mushafplus" className="mushaf">
            <div className="wrap">
              <div className="mushaf-text">
                <div>
                  <h3>MushafPlus</h3>
                  <p className="aim">{mushafplus.aim}</p>
                </div>
                <div className="stack">
                  <p>{mushafplus.text}</p>
                  <a className="button" href="https://mushafplus.com" {...external}>{mushafplus.link}<NewTab /></a>
                </div>
              </div>
              <div className="strip" role="group" aria-label={mushafplus.strip} tabIndex={isWide ? undefined : 0}>
                {mushaf.map((m) => <Phone key={m.file} file={`mushafplus-${m.file}`} alt={m.alt} width={720} height={1500} />)}
              </div>
            </div>
          </article>

          <div className="wrap">
            <article id="al-kamil" className="project">
              <div className="stack">
                <h3>Al-Kamil</h3>
                <p className="aim">{alKamil.aim}</p>
                <p>{alKamil.text}</p>
                <p className="detail">{alKamil.stack}</p>
                <a className="button" href="https://al-kamil-mocha.vercel.app" {...external}>{alKamil.link}<NewTab /></a>
              </div>
              <div className="screens">
                <Phone file="al-kamil" alt={alKamil.board} height={1386} />
                <Phone file="al-kamil-lecteurs" alt={alKamil.readers} height={1386} />
              </div>
            </article>

            <ul className="others">
              {others.map((p) => (
                <li key={p.name} className="stack">
                  <h3>{p.name}</h3>
                  <p className="aim">{p.what}</p>
                  <p>{p.detail}</p>
                  <p className="detail">{p.stack}{p.status && `. ${p.status}`}</p>
                  {p.link && <a className="link" href={p.link.href} {...external}>{p.link.label}<NewTab /></a>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap contact">
        <div className="stack">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
        </div>
        <div>
          <ul>
            {person.emails.map((m) => <li key={m}><a className="mail" href={`mailto:${m}`}>{m}</a></li>)}
          </ul>
          <ul className="networks">
            <li><a className="link" href={person.whatsapp} {...external}>WhatsApp, {person.phone}<NewTab /></a></li>
            <li><a className="link" href={person.linkedin} {...external}>LinkedIn<NewTab /></a></li>
            <li><a className="link" href={person.github} {...external}>GitHub<NewTab /></a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
