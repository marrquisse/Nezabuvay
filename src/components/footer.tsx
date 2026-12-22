import Image from 'next/image';
import Link from 'next/link';
import { business, navigation, services } from '@/data/site';
import { credits } from '@/data/credits';
import { Action, CallButton, Icon } from './ui';
import styles from './shell.module.css';

export function Footer() {
  const year = new Date().getFullYear();
  return <>
    {/* The closing scene: the angel of grief asleep in the mist, «Не забувай» written across the air beside it;
        the phones, the address and the way there stand in the same mist, in front of the picture */}
    <footer className={styles.footer} data-scene="" data-scroll="through">
      <div className={styles.finale}>
        <div className={styles.finaleArt} aria-hidden="true">
          <span className={styles.finalePhoto}><Image src="/images/angel-grief.webp" alt="" fill sizes="(max-width: 900px) 100vw, 70vw"/></span>
          <span className="mist"/>
        </div>
        <p className={'script script-glow ' + styles.finaleScript} aria-hidden="true"><span data-reveal="ink">Не забувай</span></p>

        <div className={'wrap ' + styles.reach}>
          <div className={styles.reachIntro}>
            <h2 className={styles.footTitle}>Ми поруч, коли потрібна допомога</h2>
            <p>Зателефонуйте в будь-який час — підкажемо, з чого почати, і пояснимо вартість.</p>
          </div>
          <div className={styles.footCalls}>
            <CallButton note="Організація прощання, цілодобово"/>
            <CallButton studio note="Фотоательє: портрети, реставрація, прапори"/>
          </div>
          <address className={styles.office}>
            <span><Icon name="pin"/>{business.address}, {business.city}</span>
            <span><Icon name="clock"/>{business.hours}</span>
            <Action href={business.map} variant="text" icon="diagonal">Прокласти маршрут</Action>
          </address>
        </div>
      </div>

      <div className={'wrap ' + styles.footIndex}>
        <p className={styles.footBrand}>Ритуальна агенція у Василькові з {business.since} року. Організація поховання й кремації, власне фотоательє.</p>
        <nav aria-label="Послуги в підвалі">
          <p className={styles.footLabel}>Послуги</p>
          <ul>{services.map(item => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Розділи в підвалі">
          <p className={styles.footLabel}>Розділи</p>
          <ul>{navigation.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </nav>
        <div>
          <p className={styles.footLabel}>Месенджери ательє</p>
          <ul>{business.channels.map(channel => <li key={channel.label}><a href={channel.href}>{channel.label}</a></li>)}</ul>
        </div>
      </div>

      <details className={'wrap ' + styles.credits}>
        <summary>Зображення та шрифти: автори й ліцензії</summary>
        <p>Роботи ательє та меморіальні портрети — власні матеріали NEZABUVAY. Фотографії скульптур янголів, квітів і урни — роботи інших авторів із відкритих колекцій; їх кадровано, тоновано й оброблено для сайту (тло розмито й переведено в туман, деякі фігури вирізано з тла), це не фотографії робіт, приміщень чи церемоній агенції. Змінені версії зображень за ліцензією CC BY-SA поширюються на тих самих умовах. Шрифти: Martina Script C © Gophmann A.L. (умови комерційного використання на сайті уточнюються); Literata (TypeTogether) і Commissioner (Kostas Bartsokas) — SIL Open Font License.</p>
        {credits.length > 0 && <ul>{credits.map(item => <li key={item.file}>
          <a href={item.source}>{item.subject}</a> — {item.author}, {item.licenseUrl ? <a href={item.licenseUrl}>{item.license}</a> : item.license}
        </li>)}</ul>}
      </details>

      <div className={'wrap ' + styles.footLegal}>
        <p>© {year} NEZABUVAY, ритуальна агенція у Василькові</p>
        <a href={business.tel} className="num">{business.phone}</a>
      </div>
    </footer>

    {/* On phones the call stays one tap away */}
    <a className={styles.callBar} href={business.tel}>
      <span className={styles.callBarIcon}><Icon name="phone" size={20}/></span>
      <span className={styles.callBarText}><span className={styles.callBarWord}>Зателефонувати </span><span className="num">{business.phone}</span></span>
      <small>цілодобово</small>
    </a>
  </>;
}
