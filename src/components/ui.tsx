import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Fragment } from 'react';
import { amount, business, media } from '@/data/site';
import styles from './ui.module.css';

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');

export type IconName = 'long' | 'arrow' | 'diagonal' | 'phone' | 'down' | 'search' | 'pin' | 'left' | 'right' | 'check' | 'clock' | 'chat' | 'image' | 'calendar';
const paths: Record<IconName, ReactNode> = {
  long: <path d="M1 7h31M26 1.5 32 7l-6 5.5"/>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  diagonal: <path d="M7 17 17 7M9 7h8v8"/>,
  phone: <path d="M8.2 3.5 10.6 7a1 1 0 0 1-.1 1.2L9 9.8a11 11 0 0 0 5.2 5.2l1.6-1.5a1 1 0 0 1 1.2-.1l3.5 2.4a1 1 0 0 1 .3 1.3l-.9 1.7a2.5 2.5 0 0 1-2.6 1.3C10.6 18.6 5.4 13.4 4.4 6.7a2.5 2.5 0 0 1 1.3-2.6l1.2-.9a1 1 0 0 1 1.3.3Z"/>,
  down: <path d="M12 4v16m-6-6 6 6 6-6"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
  left: <path d="m14.5 6-6 6 6 6"/>,
  right: <path d="m9.5 6 6 6-6 6"/>,
  check: <path d="m5 12.5 4.2 4.2L19 7"/>,
  clock: <><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></>,
  chat: <path d="M5 18.5V6.8A1.8 1.8 0 0 1 6.8 5h10.4A1.8 1.8 0 0 1 19 6.8v7.4a1.8 1.8 0 0 1-1.8 1.8H9.5Z"/>,
  image: <><rect x="4" y="5" width="16" height="14" rx="1.6"/><path d="m4.5 16.5 4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5"/><circle cx="15.5" cy="9" r="1.4"/></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="1.6"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></>,
};

/* Icons are drawn in one fine line; the long arrow is the site's own: a hairline with a small head, like a pointer in a caption */
export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const long = name === 'long';
  return <svg aria-hidden="true" data-icon={name} className={className} width={long ? size * 1.7 : size} height={long ? size * .7 : size}
    viewBox={long ? '0 0 34 14' : '0 0 24 24'} fill="none" stroke="currentColor"
    strokeWidth={long ? 1.2 : 1.4} strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

/* The wordmark: the name in spaced capitals, cut like an inscription, over a quiet line of plain text */
export function Wordmark({ className }: { className?: string }) {
  return <Link className={cx(styles.wordmark, className)} href="/" aria-label="NEZABUVAY, ритуальна агенція — на головну">
    <span className={styles.wordmarkName}>NEZABUVAY</span>
    <span className={styles.wordmarkNote} aria-hidden="true">ритуальна агенція</span>
  </Link>;
}

/* ---------- Controls ----------
   One family for every action on the site:
   primary — the slate surface, the next step; secondary — frosted milk glass; tertiary — a hairline contour on the air;
   text — a reading link; the phone call and the icon button are built from the same parts.
   Each control is a label and an icon cell divided by a seam; light runs once around the contour on hover. */
export type Variant = 'primary' | 'secondary' | 'tertiary' | 'text';
export const control = (variant: Variant, ...extra: (string | false | undefined)[]) => cx(styles.btn, styles[variant], ...extra);
export const controlParts = { label: styles.label, cell: styles.cell, iconOnly: styles.iconOnly, compact: styles.compact };

export function Action({ href, children, variant = 'primary', icon = 'long', className }: {
  href: string; children: ReactNode; variant?: Variant; icon?: IconName; className?: string;
}) {
  const classes = control(variant, className);
  const content = <>
    <span className={styles.label}>{children}</span>
    <span className={styles.cell}><Icon name={icon} size={icon === 'long' ? 12 : 17}/></span>
  </>;
  const light = variant === 'text' ? undefined : '';
  return href.startsWith('/') || href.startsWith('#')
    ? <Link className={classes} href={href} data-light={light}>{content}</Link>
    : <a className={classes} href={href} data-light={light}>{content}</a>;
}

/* The phone call: the number itself is the button; the handset stands in its own cell */
export function CallButton({ studio = false, quiet = false, compact = false, className, note }: {
  studio?: boolean; quiet?: boolean; compact?: boolean; className?: string; note?: ReactNode;
}) {
  return <a className={cx(styles.btn, styles.call, studio || quiet ? styles.secondary : styles.primary, compact && styles.compact, className)}
    href={studio ? business.studioTel : business.tel} data-call="" data-light="">
    <span className={styles.cell}><Icon name="phone" size={compact ? 18 : 20}/></span>
    <span className={cx(styles.label, styles.callText)}>
      <span className={cx(styles.callNumber, 'num')}>{studio ? business.studioPhone : business.phone}</span>{' '}
      <span className={styles.callNote}>{note ?? (studio ? 'Фотоательє: портрети, реставрація, прапори' : 'Цілодобова лінія')}</span>
    </span>
  </a>;
}

export function Amount({ value, from = false, className }: { value: number; from?: boolean; className?: string }) {
  return <span className={cx(styles.amount, className)}>
    {from && <span className={styles.amountSmall}>від </span>}
    <span className="num">{amount(value)}</span>
    <span className={styles.amountSmall}> грн</span>
  </span>;
}

export function Photo({ name, alt = '', sizes = '(max-width: 760px) 100vw, 50vw', eager = false, contain = false }: {
  name: string; alt?: string; sizes?: string; eager?: boolean; contain?: boolean;
}) {
  return <Image src={media(name)} alt={alt} fill sizes={sizes} preload={eager} style={{ objectFit: contain ? 'contain' : 'cover' }}/>;
}

/* Literata draws «+» with a hairline crossbar at display sizes; in package names it is set at text optical size */
export function Typeset({ children }: { children: string }) {
  const parts = children.split('+');
  return <>{parts.map((part, index) => <Fragment key={index}>{index > 0 && <span className="plus">+</span>}{part}</Fragment>)}</>;
}
