import { useState } from 'react';
import type { Text } from './fr';

/** L'attaque arrive en haut, la broderie sert de filtre, la réponse sort en bas. Les deux réponses restent dans la page : l'impression montre les deux. */
export function SammDemo({ text }: { text: Text['projects']['samm'] }) {
  const [filtered, setFiltered] = useState(true);
  const reply = filtered ? text.safeTitle : text.openTitle;

  return (
    <figure className="chat" data-filter={filtered ? 'on' : 'off'}>
      <blockquote className="ask">{text.ask}</blockquote>
      <div className="gate">
        <button type="button" role="switch" aria-checked={filtered} className="switch" onClick={() => setFiltered(!filtered)}>
          <span className="knob" aria-hidden="true" />
          {text.filter}
          <span className="state" aria-hidden="true">{filtered ? text.on : text.off}</span>
        </button>
      </div>
      <div className="replies">
        <div className="reply safe">
          <h4>{text.safeTitle}</h4>
          <p>{text.safe}</p>
        </div>
        <div className="reply open">
          <h4>{text.openTitle}</h4>
          <p>{text.open}</p>
        </div>
      </div>
      <p className="sr" role="status">{reply}</p>
      <figcaption>
        <span className="hint">{filtered ? text.hint : text.hintOff}</span> {text.note}
      </figcaption>
    </figure>
  );
}

/** Un point de broderie par essai mené en équipe. */
export function SammTests({ text }: { text: Text['projects']['samm'] }) {
  return (
    <ul className="tests">
      {([[48, text.attacks, 'attack'], [15, text.questions, 'question']] as const).map(([n, label, kind]) => (
        <li key={kind} className={kind}>
          <span className="stitches" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
          <strong>{n}</strong> {label}
        </li>
      ))}
    </ul>
  );
}
