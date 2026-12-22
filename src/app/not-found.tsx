import Image from 'next/image';
import Link from 'next/link';
import { Action, CallButton, Icon } from '@/components/ui';
import { routes, services } from '@/data/site';
import styles from './not-found.module.css';

export default function NotFound() {
  return <section className={'wrap ' + styles.scene} data-scene="">
    {/* the number stands far back in the haze, an angel in front of it, the way back right below */}
    <div className={styles.figure} aria-hidden="true">
      <span className={styles.code}>404</span>
      <span className={styles.angel}><Image src="/images/angel-standing.webp" alt="" width={1440} height={1920} preload sizes="(max-width: 760px) 60vw, 30vw"/></span>
      <span className="mist"/>
    </div>
    <div className={styles.text}>
      <p className={'script ' + styles.script} aria-hidden="true"><span className="write">Шлях загубився</span></p>
      <h1>Сторінку не знайдено</h1>
      <p className="lead">Можливо, адреса змінилася або в ній є помилка. Почніть з головної або оберіть потрібний розділ — чи просто зателефонуйте, і ми підкажемо.</p>
      <div className={styles.actions}>
        <CallButton/>
        <Action href="/" variant="secondary">На головну</Action>
      </div>
    </div>
    <nav className={styles.links} aria-label="Популярні розділи">
      <p>Популярні розділи</p>
      <ul>
        {services.map(item => <li key={item.href}><Link href={item.href}>{item.title}<Icon name="long" size={16}/></Link></li>)}
        <li><Link href={routes.contact}>Контакти<Icon name="long" size={16}/></Link></li>
      </ul>
    </nav>
  </section>;
}
