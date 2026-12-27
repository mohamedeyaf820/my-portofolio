import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { certificate, humidity, paper, person, type Step } from './content';
import { en } from './en';
import { fr } from './fr';
import { useReading, useStickyHeader } from './reading';
import { SammDemo, SammTests } from './Samm';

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
const share = (error: number) => `${(error / WORST) * 100}%`;
const SIMPLE_RULE = share(humidity.find((h) => !h.model)!.error);

const menu = [
  ['recherche', t.nav.research],
  ['parcours', t.nav.journey],
  ['competences', t.nav.skills],
  ['projets', t.nav.projects],
  ['contact', t.nav.contact],
] as const;
const projectIds = ['trustfund', 'samm', 'mushafplus', 'al-kamil'];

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

/** Un morceau d'écran montré en grand ; le cadrage de chaque image est dans styles.css. */
const Crop = ({ file, alt, height = 1333 }: { file: string; alt: string; height?: number }) => (
  <div className={`crop ${file}`}>
    <img src={`/img/${file}.webp`} alt={alt} width={640} height={height} loading="lazy" decoding="async" />
  </div>
);

export function App() {
  const isWide = useSyncExternalStore(onWide, () => wide.matches);
  const header = useRef<HTMLElement>(null);
  useStickyHeader(header);
  const here = useReading();
  const section = projectIds.includes(here) ? 'projets' : here;
  const nav = useRef<HTMLElement>(null);

  // Sur téléphone, le menu glisse pour garder la section lue sous les yeux.
  useEffect(() => {
    const el = nav.current!;
    const link = el.querySelector<HTMLElement>('[aria-current]');
    el.scrollTo({ left: link ? link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2 : 0 });
  }, [section]);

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
      <header className="top" ref={header}>
        <a className="brand" href="#contenu">Mohamed Faye</a>
        <div className="bar">
          <nav aria-label={t.nav.label} ref={nav}>
            {menu.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={id === section ? 'location' : undefined}>{label}</a>
            ))}
          </nav>
          {/* Changer de langue garde l'endroit de la lecture */}
          <a className="lang" href={t.other.href + (here && `#${here}`)} lang={t.other.lang} hrefLang={t.other.lang}>
            <span className="long">{t.other.label}</span>
            <span className="short" aria-hidden="true">{t.other.short}</span>
          </a>
        </div>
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
          <div className="needle" aria-hidden="true"><i /></div>
          <ul className="facts" aria-label={t.factsLabel}>
            {t.facts.map(([n, what, href]) => <li key={n}><a href={href}><strong>{n}</strong> <span>{what}</span></a></li>)}
          </ul>

          <section id="recherche" className="research" aria-labelledby="recherche-titre">
            <div className="finding">
              <h2 id="recherche-titre">{t.research.title}</h2>
              <p className="question">{t.research.text}</p>
              <figure className="result">
                <h3>{t.research.chartTitle}</h3>
                <p className="gain"><strong>{t.research.gain}</strong> <span>{t.research.gainText}</span></p>
                <dl>
                  {humidity.map((h) => (
                    <div key={h.error} className={h.best ? 'best' : undefined}>
                      <dt>{h.model ?? t.research.simpleRule}</dt>
                      <dd>
                        <span className="track" aria-hidden="true">
                          <span className="fill" style={{ width: share(h.error) }} />
                          <span className="rule" style={{ left: SIMPLE_RULE }} />
                        </span>
                        <span>{decimal(h.error)}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="detail">{t.research.chartHelp}</p>
                <figcaption>{t.research.chartNote}</figcaption>
              </figure>
            </div>
            <div className="paper stack">
              <p className="aim" lang="en">{paper.title}</p>
              <p>{paper.authors.join(', ')}</p>
              <p className="detail">{t.research.status}</p>
              <a className="button" href={paper.programme} {...external}>{t.research.programme}<NewTab /></a>
              <a className="link" href={paper.notebooks} {...external}>{t.research.notebooks}<NewTab /></a>
            </div>
          </section>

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
                      <div id="certificat" className="certificate">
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
              {t.skills.list.map((s) => (
                <li key={s.verb}>
                  <p className="say"><em>{s.verb}</em> <span>{s.tools}</span></p>
                  <p className="seen">{t.skills.seenIn} {s.seen.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</p>
                </li>
              ))}
            </ul>
            <p className="languages">{t.skills.languages}</p>
          </div>
        </section>

        <section id="projets" className="projects" aria-labelledby="projets-titre">
          <div className="wrap">
            <h2 id="projets-titre">{t.projects.title}</h2>

            <article id="trustfund" className="project">
              <div className="head">
                <h3>TrustFund</h3>
                <p className="aim">{trustfund.aim}</p>
              </div>
              <div className="stage fund">
                <Phone file="trustfund-home" alt={trustfund.home} />
                <Crop file="trustfund-coach" alt={trustfund.coach} />
              </div>
              <div className="body stack">
                <p>{trustfund.text}</p>
                <p className="detail">{trustfund.stack}</p>
                <a className="button" href="https://github.com/mohamedeyaf820/prototype-trustfund" {...external}>{trustfund.link}<NewTab /></a>
              </div>
            </article>

            <article id="samm" className="project flip">
              <div className="head">
                <h3>Samm Wergu Yaram</h3>
                <p className="aim">{samm.aim}</p>
              </div>
              <SammDemo text={samm} />
              <div className="body stack">
                <p>{samm.text}</p>
                <SammTests text={samm} />
                <p className="detail">Python, Llama Guard 4</p>
              </div>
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
            <article id="al-kamil" className="project flip">
              <div className="head">
                <h3>Al-Kamil</h3>
                <p className="aim">{alKamil.aim}</p>
              </div>
              <div className="stage kamil">
                <Crop file="al-kamil" alt={alKamil.board} height={1386} />
                <Crop file="al-kamil-lecteurs" alt={alKamil.readers} height={1386} />
              </div>
              <div className="body stack">
                <p>{alKamil.text}</p>
                <p className="detail">{alKamil.stack}</p>
                <a className="button" href="https://al-kamil-mocha.vercel.app" {...external}>{alKamil.link}<NewTab /></a>
              </div>
            </article>

            <ul className="others">
              {others.map((p) => (
                <li key={p.id} id={p.id} className="stack">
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
