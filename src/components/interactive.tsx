'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { comparisons, flagMaterials, flagQuantities } from '@/data/atelier';
import type { MemorialRecord } from '@/data/memorial';
import { media, price, routes } from '@/data/site';
import { Icon, Photo, control, controlParts, cx } from './ui';
import styles from './interactive.module.css';

/* Proportions of the original scans, so the frame always fits the photograph without empty fields */
const ratios: Record<string, number> = { '001': 886 / 1320, '002': 1250 / 839, '003': 1250 / 1007, '004': 1250 / 698, '005': 1250 / 839, '006': 1063 / 1320 };

function Choice({ legend, name, options, value, onChange, className }: {
  legend: string; name: string; value: number; onChange: (index: number) => void; className?: string;
  options: { label: ReactNode; disabled?: boolean; aside?: ReactNode }[];
}) {
  return <fieldset className={cx(styles.choice, className)}>
    <legend className={styles.legend}>{legend}</legend>
    <div className={styles.choiceRow}>
      {options.map((option, index) => <label key={index} className={styles.option}>
        <input type="radio" name={name} checked={value === index} disabled={option.disabled} onChange={() => onChange(index)}/>
        <span>{option.label}</span>{option.aside && <span className={styles.optionAside}>{option.aside}</span>}
      </label>)}
    </div>
  </fieldset>;
}

export function Comparison({ single = false, example: initial = 0, children }: { single?: boolean; example?: number; children?: ReactNode }) {
  const [example, setExample] = useState(initial);
  const [position, setPosition] = useState(50);
  const [color, setColor] = useState(false);
  const name = useId();
  const current = comparisons[example];
  const result = color && current.color ? current.color : current.after;

  function choose(index: number) {
    setExample(index);
    setPosition(50);
    setColor(false);
  }

  return <div className={cx(styles.comparison, !single && styles.full)}>
    <div key={example} className={styles.frame} style={{ '--split': position + '%', '--ratio': ratios[current.before] ?? 1.25 } as CSSProperties}>
      <div className={styles.layer}><Photo name={result} alt={current.title + ' після реставрації'} sizes="(max-width: 760px) 100vw, 60vw"/></div>
      <div className={cx(styles.layer, styles.before)}><Photo name={current.before} alt={current.title + ' до реставрації'} sizes="(max-width: 760px) 100vw, 60vw"/></div>
      <div className={styles.split} aria-hidden="true"><span className={styles.handle}><Icon name="left" size={16}/><Icon name="right" size={16}/></span></div>
      <span className={styles.tag} style={{ opacity: position < 14 ? 0 : 1 }} aria-hidden="true">До</span>
      <span className={cx(styles.tag, styles.tagAfter)} style={{ opacity: position > 86 ? 0 : 1 }} aria-hidden="true">{color ? 'Після · колір' : 'Після'}</span>
      <input className={styles.range} aria-label="Порівняти фото до і після" aria-valuetext={position + '% оригіналу'} type="range" min="0" max="100" value={position} onChange={event => setPosition(event.currentTarget.valueAsNumber)}/>
    </div>
    <div className={styles.tools}>
      {children}
      {!single && <fieldset className={styles.examples}>
        <legend className={styles.legend}>Приклад роботи</legend>
        <div className={styles.exampleRow}>
          {comparisons.map((item, index) => <label key={item.before} className={styles.example}>
            <input type="radio" name={name} checked={index === example} onChange={() => choose(index)}/>
            <span className={styles.thumb}><Image src={media(item.after)} alt="" fill sizes="96px"/></span>
            <span className={styles.exampleTitle}>{item.title}</span>
          </label>)}
        </div>
      </fieldset>}
      {current.color && <label className={styles.switch}>
        <input type="checkbox" role="switch" checked={color} onChange={event => setColor(event.currentTarget.checked)}/>
        <span className={styles.track} aria-hidden="true"/>Колоризація
      </label>}
    </div>
  </div>;
}

const normalize = (value: string) => value.toLocaleLowerCase('uk-UA').replace(/[’'ʼ]/g, '').trim();

export function MemorialIndex({ records }: { records: MemorialRecord[] }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState(0);
  const name = useId();
  const statuses = ['', ...Array.from(new Set(records.map(record => record.status)))];
  const filter = statuses[status];
  const matches = records.filter(record => (!filter || filter === record.status) &&
    normalize(query).split(/\s+/).every(word => normalize(record.name).includes(word)));
  return <>
    <div className={styles.archiveTools} role="search" aria-label="Пошук у меморіалі">
      <label className={styles.search}>
        <span className={styles.legend}>Ім’я або прізвище</span>
        <span className={styles.searchField}><Icon name="search" size={22}/><input type="search" value={query} placeholder="Наприклад, Карпов" onChange={event => setQuery(event.currentTarget.value)}/></span>
      </label>
      <Choice legend="Статус" name={name} value={status} onChange={setStatus}
        options={statuses.map(item => ({ label: item || 'Усі записи', aside: records.filter(record => !item || record.status === item).length }))}/>
    </div>
    <p role="status" className={styles.results}>{matches.length ? 'Записів знайдено: ' + matches.length : 'За цим запитом записів немає.'}</p>
    <ul className={styles.records}>
      {matches.map(record => <li key={record.slug}><Link href={routes.memorial + '/' + record.slug}>
        <span className={styles.recordImage}><Image src={'/media/' + record.slug + '.jpeg'} alt={record.name} fill sizes="(max-width: 620px) 46vw, 22vw" unoptimized/></span>
        <span className={styles.recordStatus}>{record.status}</span>
        <h2>{record.name}</h2>
        <span className={cx(styles.recordDates, 'num')}>{record.dates}</span>
      </Link></li>)}
    </ul>
  </>;
}

export function FlagPrices() {
  const [material, setMaterial] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [twoSided, setTwoSided] = useState(0);
  const name = useId();
  const selection = flagMaterials[material];
  const doubleOnly = selection.prices[0][0] === null;
  const double = twoSided === 1 || doubleOnly;
  const column = double ? 2 : 0;
  const [each, total] = selection.prices[quantity].slice(column, column + 2) as number[];

  return <div className={styles.calculator}>
    <div className={styles.calcControls}>
      <Choice legend="Матеріал" name={name + 'm'} value={material} onChange={setMaterial} options={flagMaterials.map(item => ({ label: item.title }))}/>
      <Choice legend="Друк" name={name + 'p'} value={double ? 1 : 0} onChange={setTwoSided}
        options={[{ label: 'Односторонній', disabled: doubleOnly }, { label: 'Двосторонній' }]}/>
      <Choice legend="Тираж" name={name + 'q'} value={quantity} onChange={setQuantity} options={flagQuantities.map(item => ({ label: item + ' шт.' }))}/>
      {doubleOnly && <p className={styles.hint}>Блокаут друкуємо лише з двох сторін.</p>}
    </div>
    <output className={styles.total} aria-live="polite">
      <span className={styles.totalLabel}>Вартість тиражу</span>
      <strong className="num">{price(total)}</strong>
      <span>{price(each)} за прапор · {selection.title.toLocaleLowerCase('uk-UA')}, {double ? 'двосторонній' : 'односторонній'} друк, 1400 × 900 мм</span>
    </output>
    <div className={styles.tableWrap} role="region" aria-label="Таблиця цін на прапори" tabIndex={0}>
      <table className={styles.table}>
        <caption>{selection.title} · {double ? 'двосторонній' : 'односторонній'} друк · 1400 × 900 мм</caption>
        <thead><tr><th scope="col">Тираж</th><th scope="col">За 1 шт.</th><th scope="col">За тираж</th></tr></thead>
        <tbody>{selection.prices.map((values, index) => <tr key={flagQuantities[index]} className={index === quantity ? styles.activeRow : undefined}>
          <th scope="row" className="num">{flagQuantities[index]} шт.</th>
          {values.slice(column, column + 2).map((value, cell) => <td key={cell} className="num">{value === null ? '—' : price(value)}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export function Gallery({ images, fit = 'cover' }: { images: { name: string; alt: string }[]; fit?: 'cover' | 'contain' }) {
  const [current, setCurrent] = useState(0);
  const active = images[current];
  const step = (delta: number) => setCurrent((current + delta + images.length) % images.length);
  return <div className={cx(styles.gallery, fit === 'contain' && styles.galleryLight)}>
    <figure key={current} className={styles.galleryMain}>
      <Photo name={active.name} alt={active.alt} contain={fit === 'contain'} eager={current === 0} sizes="(max-width: 760px) 100vw, 55vw"/>
    </figure>
    <div className={styles.galleryBar}>
      <span className={cx(styles.counter, 'num')} aria-live="polite">{current + 1} / {images.length}</span>
      <div className={styles.galleryNav} role="group" aria-label="Вибір фотографії">
        {images.map(({ name, alt }, index) => <button key={name} type="button" aria-pressed={current === index} aria-label={alt} onClick={() => setCurrent(index)}>
          <Image src={media(name)} alt="" fill sizes="88px"/>
        </button>)}
      </div>
      <div className={styles.arrows}>
        <button type="button" className={control('secondary', controlParts.iconOnly)} onClick={() => step(-1)} aria-label="Попереднє фото" data-light=""><span className={controlParts.cell}><Icon name="left"/></span></button>
        <button type="button" className={control('secondary', controlParts.iconOnly)} onClick={() => step(1)} aria-label="Наступне фото" data-light=""><span className={controlParts.cell}><Icon name="right"/></span></button>
      </div>
    </div>
  </div>;
}

export function ContactForm() {
  const [validated, setValidated] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidated(true);
  }
  return <form className={styles.form} onSubmit={submit} onChange={() => setValidated(false)}>
    <label className={styles.field}><span>Ваше ім’я</span><input type="text" name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
    <label className={styles.field}><span>Телефон</span><input type="tel" name="phone" autoComplete="tel" inputMode="tel" required pattern="\+?(?:[0-9][\s\(\)\-]*){9,15}" title="Номер телефону з кодом, наприклад +380671234567" placeholder="+380"/></label>
    <button className={control('primary', styles.submit)} type="submit" data-light=""><span className={controlParts.label}>Перевірити дані</span><span className={controlParts.cell}><Icon name="arrow" size={18}/></span></button>
    <p className={styles.formNote}>Демонстраційна форма. Щоб звернутися до нас, скористайтеся телефоном або месенджером.</p>
    {validated && <p role="status" className={styles.formStatus}>Дані пройшли перевірку. Звернення не надіслано.</p>}
  </form>;
}
