'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';
import { business, navigation, services } from '@/data/site';
import { startingPrices } from '@/data/pricing';
import { useScrolled } from './motion';
import { Amount, CallButton, control, controlParts, cx, Icon, Wordmark } from './ui';
import styles from './shell.module.css';

const CLOSE_DURATION = 380;

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/');

  function openMenu() {
    const menu = dialog.current;
    if (!menu) return;
    menu.dataset.state = 'open';
    menu.showModal();
    document.documentElement.classList.add(styles.locked);
  }

  function closeMenu() {
    const menu = dialog.current;
    if (!menu?.open || menu.dataset.state === 'closing') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return menu.close();
    menu.dataset.state = 'closing';
    window.setTimeout(() => menu.close(), CLOSE_DURATION);
  }

  function cancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    closeMenu();
  }

  function restore() {
    if (dialog.current) dialog.current.dataset.state = '';
    document.documentElement.classList.remove(styles.locked);
    trigger.current?.focus();
  }

  function followLink(event: MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('a')) closeMenu();
  }

  return <header className={cx(styles.header, scrolled && styles.scrolled)}>
    <div className={'wrap ' + styles.bar}>
      <Wordmark className={styles.brand}/>
      <nav className={styles.desktop} aria-label="Головна навігація">
        {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={isCurrent(href) ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <CallButton compact note="цілодобово" className={styles.phone}/>
      <button ref={trigger} className={control('secondary', styles.toggle)} type="button" onClick={openMenu} aria-haspopup="dialog" aria-controls="mobile-navigation" data-light="">
        <span className={controlParts.label}><span className={styles.toggleLabel}>Меню</span></span>
        <span className={controlParts.cell}><span className={styles.toggleGlyph} aria-hidden="true"/></span>
      </button>
    </div>

    <dialog ref={dialog} id="mobile-navigation" className={styles.menu} aria-label="Навігація сайту" onCancel={cancel} onClose={restore}>
      <div className={styles.menuArt} aria-hidden="true"><Image src="/images/angel-kneeling.webp" alt="" fill sizes="(max-width: 760px) 92vw, 600px"/></div>
      <div className={styles.menuInner}>
        <div className={styles.menuBar} onClick={followLink}>
          <Wordmark/>
          <button className={control('secondary', styles.toggle, styles.close)} type="button" onClick={closeMenu} autoFocus data-light="">
            <span className={controlParts.label}>Закрити</span>
            <span className={controlParts.cell}><span className={styles.toggleGlyph} aria-hidden="true"/></span>
          </button>
        </div>
        <nav className={styles.menuNav} aria-label="Розділи" onClick={followLink}>
          {navigation.map(({ href, label }, index) => <Link key={href} href={href} style={{ '--i': index } as CSSProperties} aria-current={isCurrent(href) ? 'page' : undefined}>
            {label}<Icon name="long" size={18}/>
          </Link>)}
        </nav>
        <nav className={styles.menuServices} aria-label="Види послуг" onClick={followLink}>
          <p>Послуги та ціни</p>
          <ul>{services.map(({ href, title }) => <li key={href}><Link href={href}><span>{title}</span><Amount from value={startingPrices[href].amount}/></Link></li>)}</ul>
        </nav>
        <div className={styles.menuContact}>
          <CallButton/>
          <p>{business.city}, {business.address}</p>
        </div>
      </div>
    </dialog>
  </header>;
}
