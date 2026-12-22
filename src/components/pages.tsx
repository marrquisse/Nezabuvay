import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Action, Amount, CallButton, cx, Icon, Typeset } from './ui';
import { Comparison, ContactForm, FlagPrices, Gallery, MemorialIndex } from './interactive';
import { articles, type Article } from '@/data/articles';
import { portraitPrices, restorationPrices } from '@/data/atelier';
import { memorial, type MemorialRecord } from '@/data/memorial';
import { fareHref, faresOf, fareTitle, startingAmount, type Fare } from '@/data/packages';
import { startingPrices } from '@/data/pricing';
import { business, media, routes, services, steps } from '@/data/site';
import styles from './pages.module.css';
import interactiveStyles from './interactive.module.css';

type Crumb = { href: string; label: string };
export function Breadcrumb({ parent, title }: { parent?: Crumb; title: string }) {
  return <nav aria-label="Ви тут" className={styles.crumb}>
    <Link href="/">Головна</Link>
    {parent && <Link href={parent.href}>{parent.label}</Link>}
    <span aria-current="page">{title}</span>
  </nav>;
}

/* Photographs of real angel sculpture and white flowers, toned into one misty light (see the credits in the footer):
   mood only, never the agency's own work */
type Art = { src: string; position?: string; caption?: string; light?: boolean };
/* Photographs of finished atelier work, shown as prints */
type Print = { name: string; alt: string };

const art = {
  callaVase: { src: '/images/calla-vase.webp', caption: 'Калли в білій вазі' },
  roses: { src: '/images/roses.webp', caption: 'Білі троянди' },
  lily: { src: '/images/lily.webp', caption: 'Біла лілія' },
  rose: { src: '/images/angel-rose.webp', caption: 'Янгол із трояндою, цвинтар Стальєно, Генуя', light: true },
  book: { src: '/images/angel-book.webp', caption: 'Янгол із книгою, собор Святого Мела, Лонгфорд', light: true },
  basel: { src: '/images/angel-basel.webp', caption: 'Надгробний янгол, цвинтар Вольфготтесакер, Базель' },
  urn: { src: '/images/urn-mist.webp', caption: 'Урна, період Хейан. Музей мистецтв Клівленда' },
  face: { src: '/images/angel-face.webp', caption: 'Янгол на надгробку', light: true },
  wreath: { src: '/images/angel-wreath.webp', caption: 'Надгробний янгол із вінком' },
  cherubs: { src: '/images/angel-cherubs.webp', caption: 'Сплячий янгол', light: true },
  weeping: { src: '/images/angel-weeping.webp', caption: 'Скорботний янгол, цвинтар Алькала-де-Енарес' },
  sky: { src: '/images/angel-sky.webp', caption: 'Янгол під хмарним небом', light: true },
  kneeling: { src: '/images/angel-kneeling.webp', caption: 'Надгробний янгол, цвинтар Оттакрінг, Відень' },
} satisfies Record<string, Art>;

/* Interior opening. The composition depends on the kind of page:
   plate — a print across the whole width; the title is set over its lower edge, half on stone, half on paper;
   specimen — a print on the left of the page, the title crossing its right edge, a price ticket pinned under it;
   prints — real atelier work laid out as mounted prints, overlapping like photographs on a table;
   quiet — a line of calligraphy carries the page; an angel may stand behind it in the haze (memorial, reading). */
function Head({ title, script, lead, parent, children, layout = 'quiet', art: picture, prints, aside, guardian }: {
  title: string; script?: string; lead?: ReactNode; parent?: Crumb; children?: ReactNode;
  layout?: 'plate' | 'specimen' | 'prints' | 'quiet'; art?: Art; prints?: Print[]; aside?: ReactNode; guardian?: Art;
}) {
  return <header className={cx(styles.head, styles[layout])} data-tone={picture?.light ? 'light' : undefined} data-scene="">
    <div className={cx('wrap', styles.headInner)}>
      <Breadcrumb parent={parent} title={title}/>
      {layout === 'plate' && picture && <figure className={styles.plateArt}>
        <span className="developing"><Image src={picture.src} alt="" fill preload sizes="100vw" style={{ objectPosition: picture.position }}/></span>
        <span className="mist" aria-hidden="true"/>
        {picture.caption && <figcaption className="caption">{picture.caption}</figcaption>}
      </figure>}
      {layout === 'specimen' && picture && <figure className={styles.specimenArt}>
        <span className="developing"><Image src={picture.src} alt="" fill preload sizes="(max-width: 900px) 100vw, 46vw" style={{ objectPosition: picture.position }}/></span>
        {picture.caption && <figcaption className="caption">{picture.caption}</figcaption>}
      </figure>}
      {layout === 'prints' && prints && <div className={styles.printSet}>
        {prints.map((print, index) => <figure key={print.name} className={styles.print} style={{ '--i': index } as CSSProperties}>
          <Image src={media(print.name)} alt={print.alt} fill preload={index === 0} sizes="(max-width: 900px) 60vw, 26vw"/>
        </figure>)}
      </div>}
      {guardian && <figure className={styles.guardian} aria-hidden="true">
        <span className="developing"><Image src={guardian.src} alt="" fill preload sizes="(max-width: 900px) 70vw, 36vw" style={{ objectPosition: guardian.position }}/></span>
        <span className="mist"/>
        {guardian.caption && <figcaption className="caption">{guardian.caption}</figcaption>}
      </figure>}
      <div className={styles.headMain}>
        {script && <p className={cx('script', styles.headScript)} aria-hidden={layout === 'quiet' ? undefined : true}><span className="write">{script}</span></p>}
        <h1><Typeset>{title}</Typeset></h1>
        {lead && <p className={cx('lead', styles.headLead)}>{lead}</p>}
        {aside && <div className={styles.headAside}>{aside}</div>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </div>
  </header>;
}

function SectionHead({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return <div className={styles.sectionHead}>
    <h2 id={id} data-reveal="rise">{title}</h2>
    {children && <div className={styles.sectionNote}>{children}</div>}
  </div>;
}

const plural = (count: number) => count % 10 === 1 && count % 100 !== 11 ? 'позиція' : [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100) ? 'позиції' : 'позицій';

/* Price list of packages: name, what it is, price — one line each, like a ledger */
export function PackageList({ parent, entries = faresOf(parent) }: { parent: Fare['parent']; entries?: Fare[] }) {
  return <ul className={styles.packages}>
    {entries.map(fare => <li key={fare.slug}><Link href={fareHref(fare)} data-light="">
      <span className={styles.packageName}><strong><Typeset>{fare.name}</Typeset></strong><span>{fare.summary}</span></span>
      <Amount from value={fare.amount} className={styles.packagePrice}/>
      <span className={styles.packageArrow}><Icon name="long" size={16}/></span>
    </Link></li>)}
  </ul>;
}

/* Closing line of an interior page: the question, a line of calligraphy, and one call */
function CallBand({ title, text, studio = false }: { title: string; text: string; studio?: boolean }) {
  return <section className={cx('wrap', styles.callBand)} aria-labelledby="call-title">
    <p className={cx('script', styles.callScript)} aria-hidden="true"><span data-reveal="ink">Ми поруч</span></p>
    <div className={styles.callText}>
      <h2 id="call-title" data-reveal="rise">{title}</h2>
      <p>{text}</p>
    </div>
    <div className={styles.callSide}><CallButton studio={studio}/></div>
  </section>;
}

function Steps({ title, items = steps }: { title: string; items?: { title: string; text: string }[] }) {
  return <section className={cx('wrap section', styles.process)} aria-labelledby="process-title">
    <SectionHead id="process-title" title={title}/>
    <ol>{items.map((item, index) => <li key={item.title} data-reveal="rise">
      <span className={styles.stepNum} aria-hidden="true">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p>
    </li>)}</ol>
  </section>;
}

const atelierServices = services.filter(item => ![routes.burial, routes.cremation].includes(item.href as typeof routes.burial));
const farewellServices = services.filter(item => !atelierServices.includes(item));
const atelierCovers: Record<string, { name: string; alt: string }> = {
  [routes.restoration]: { name: '001_1', alt: 'Жіночий портрет після реставрації' },
  [routes.portrait]: { name: 'portrait-1', alt: 'Портрет у рамці з чорною стрічкою' },
  [routes.flags]: { name: 'flag-2', alt: 'Виготовлений пам’ятний прапор' },
};
/* the angel beside each service in the list, and the picture that opens its own page */
const farewellArt: Record<string, Art> = {
  [routes.burial]: { ...art.wreath, position: '50% 34%' },
  [routes.cremation]: { ...art.urn, position: '50% 55%' },
};
const serviceArt: Record<string, Art> = {
  [routes.burial]: { ...art.face, position: '50% 38%' },
  [routes.cremation]: { ...art.urn, position: '50% 55%' },
};

export function ServicesPage() {
  return <>
    <Head title="Послуги" script="З турботою про родину"
      lead="Організація прощання — від оформлення документів до дня церемонії. У власному фотоательє реставруємо знімки, друкуємо портрети й прапори.">
      <CallButton/>
      <Action href="#pakety" variant="secondary" icon="down">Пакети та ціни</Action>
    </Head>

    {/* every service on one line with its starting price, like the contents of a book */}
    <nav className={cx('wrap', styles.serviceIndex)} aria-label="Усі послуги">
      <ul>{services.map(item => <li key={item.href} data-reveal="rise"><Link href={item.href} data-light="">
        <span className={styles.serviceName}>{item.title}</span>
        <span className={styles.serviceText}>{item.description}</span>
        <span className={styles.servicePrice}><Amount from value={startingPrices[item.href].amount}/>{startingPrices[item.href].unit && <small> {startingPrices[item.href].unit}</small>}</span>
        <Icon name="long" size={16}/>
      </Link></li>)}</ul>
    </nav>

    <section className={cx('wrap section', styles.farewell)} aria-labelledby="farewell-title">
      <SectionHead id="farewell-title" title="Організація прощання"/>
      {farewellServices.map(item => <article key={item.href} className={styles.farewellRow}>
        <Link href={item.href} className={styles.farewellArt} data-reveal="develop" tabIndex={-1} aria-hidden="true">
          <Image src={farewellArt[item.href].src} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" style={{ objectPosition: farewellArt[item.href].position }}/>
        </Link>
        <h3 className={styles.farewellTitle}><Link href={item.href}>{item.title}</Link></h3>
        <div className={styles.farewellText}>
          <p>{item.description}</p>
          <p className={styles.cardPrice}><Amount from value={startingPrices[item.href].amount}/></p>
        </div>
        <div className={styles.farewellList}><PackageList parent={item.href as Fare['parent']}/></div>
      </article>)}
    </section>

    <section className={styles.atelierBand} aria-labelledby="atelier-title">
      <div className="wrap section">
        <SectionHead id="atelier-title" title="Фотоательє">
          <p>Окремий телефон ательє: <a href={business.studioTel} className="num">{business.studioPhone}</a></p>
        </SectionHead>
        <div className={styles.atelierPrints}>
          {atelierServices.map(item => <Link key={item.href} href={item.href} className={styles.atelierPrint} data-reveal="rise">
            <span className={styles.atelierImage}><Image src={media(atelierCovers[item.href].name)} alt={atelierCovers[item.href].alt} fill sizes="(max-width: 760px) 100vw, 30vw"/></span>
            <span className={styles.atelierBody}>
              <strong>{item.title}</strong>
              <span>{item.description}</span>
              <span className={styles.cardPrice}><Amount from value={startingPrices[item.href].amount}/> <small>{startingPrices[item.href].unit}</small></span>
            </span>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="wrap section" id="pakety" aria-labelledby="packages-title">
      <SectionHead id="packages-title" title="Пакети та ціни">
        <p>Пакети різняться складом і оформленням, а не мірою уваги. Пояснимо, що входить у кожен, і разом визначимо, що потрібно саме вашій родині.</p>
      </SectionHead>
      <div className={styles.packGroups}>
        {[routes.burial, routes.cremation].map(parent => <div key={parent} className={styles.packGroup}>
          <h3 className={styles.packTitle}><Link href={parent}>{parent === routes.burial ? 'Поховання' : 'Кремація'}</Link></h3>
          <PackageList parent={parent}/>
        </div>)}
      </div>
    </section>
  </>;
}

const responsibilities = {
  burial: ['Допомога з документами', 'Транспорт і катафалк', 'Ритуальне приладдя', 'Бригада носіїв', 'Супровід церемонії'],
  cremation: ['Допомога з документами', 'Перевезення', 'Зал прощання', 'Урна для праху', 'Супровід на кожному етапі'],
};

export function ServicePage({ cremation }: { cremation: boolean }) {
  const title = cremation ? 'Кремація' : 'Поховання';
  const description = cremation
    ? 'Допомагаємо оформити документи, організувати перевезення й церемонію прощання перед кремацією.'
    : 'Координуємо транспорт, ритуальне приладдя й церемонію. Ритуальний агент допоможе узгодити деталі.';
  const parent = cremation ? routes.cremation : routes.burial;
  const entries = faresOf(parent);
  return <>
    <Head layout={cremation ? 'specimen' : 'plate'} art={serviceArt[parent]} title={title} script={cremation ? 'Світла пам’ять' : 'Гідне прощання'}
      parent={{ href: routes.services, label: 'Послуги' }} lead={description}>
      <CallButton/>
      <Action href="#pakety" variant="secondary" icon="down">Пакети від {startingAmount(parent).toLocaleString('uk-UA')} грн</Action>
    </Head>

    <section className={cx('wrap', styles.duties)} aria-labelledby="duties-title">
      <h2 id="duties-title" className={styles.dutiesTitle}>Що беремо на себе</h2>
      <ul>{responsibilities[cremation ? 'cremation' : 'burial'].map(item => <li key={item}><Icon name="check"/>{item}</li>)}</ul>
      <p>Склад залежить від пакета — порівняйте нижче.</p>
    </section>

    {/* Packages as one ledger: the same four columns on every line, so the eye compares straight down */}
    <section className={cx('wrap section', styles.plansSection)} id="pakety" aria-labelledby="plans-title">
      <SectionHead id="plans-title" title="Оберіть пакет">
        <p>Порівняйте початкову вартість і склад. Остаточну суму узгодимо з вами до замовлення.</p>
      </SectionHead>
      <div className={styles.plans}>
        {entries.map(fare => <article key={fare.slug} className={styles.plan} data-reveal="rise">
          <header className={styles.planHead}>
            <h3><Link href={fareHref(fare)}><Typeset>{fare.name}</Typeset></Link></h3>
            <Amount from value={fare.amount} className={styles.planPrice}/>
            <p>{fare.summary}</p>
          </header>
          <div className={styles.planBody}>
            <ul className={styles.checks}>{fare.included.slice(0, 5).map(item => <li key={item}><Icon name="check"/>{item}</li>)}</ul>
            {fare.included.length > 5 && <p className={styles.more}>і ще <span className="num">{fare.included.length - 5}</span> {plural(fare.included.length - 5)} у складі</p>}
            {fare.note && <p className={styles.planNote}>{fare.note}</p>}
          </div>
          <Action href={fareHref(fare)} variant="tertiary" className={styles.planLink}>Повний склад пакета</Action>
        </article>)}
      </div>
    </section>
    <Steps title="Як ми працюємо"/>
    <CallBand title="Не знаєте, який пакет обрати?" text="Зателефонуйте — пояснимо різницю між пакетами й підкажемо, що справді потрібно."/>
  </>;
}

/* A different angel or white flower for each package page: mood only, not a picture of the package */
const fareArt: Record<string, Art> = {
  '47-posluhy-pokhovannia': { ...art.cherubs, position: '46% 50%' },
  '50-pokhovannia-prestige': { ...art.roses, position: '50% 35%' },
  '51-pokhovannia-elit': { ...art.weeping, position: '50% 30%' },
  '52-pokhovannia-premium': { ...art.callaVase, position: '50% 30%' },
  '48-krematsiia': { ...art.sky, position: '50% 40%' },
  '53-krematsiya-standart': { ...art.lily, position: '45% 45%' },
};

export function FarePage({ fare }: { fare: Fare }) {
  const cremation = fare.parent === routes.cremation;
  const parentLabel = cremation ? 'Кремація' : 'Поховання';
  const count = fare.included.length;
  return <>
    <Head layout="specimen" art={fareArt[fare.slug]} title={fareTitle(fare)} script="Пакет послуг" lead={fare.summary}
      parent={{ href: fare.parent, label: parentLabel }}
      aside={<div className={styles.ticket}>
        <span className={styles.ticketLabel}>Початкова вартість</span>
        <Amount from value={fare.amount} className={styles.ticketPrice}/>
        <span className={styles.ticketCount}><span className="num">{count}</span> {plural(count)} у складі</span>
      </div>}>
      <CallButton/>
      <Action href="#sklad" variant="secondary" icon="down">Склад пакета</Action>
    </Head>

    <section className={cx('wrap section', styles.spec)} id="sklad" aria-labelledby="spec-title">
      <div className={styles.specIntro}>
        <h2 id="spec-title" data-reveal="rise">Що входить у пакет</h2>
        <p><span className="num">{count}</span> {plural(count)} у складі. Пояснимо кожну з них до замовлення.</p>
      </div>
      <ol className={styles.specList}>{fare.included.map((item, index) => <li key={item}>
        <span className={styles.specNum}>{index + 1}</span>{item}
      </li>)}</ol>
    </section>

    <section className={styles.terms} aria-labelledby="terms-title">
      <div className={cx('wrap', styles.termsInner)}>
        <h2 id="terms-title" data-reveal="rise">Умови</h2>
        <div className={styles.termsGrid}>
          <div className={styles.term}>
            <h3>Вартість</h3>
            <p>Початкова вартість пакета — <Amount from value={fare.amount}/>. {fare.note ?? 'Склад пакета й остаточну вартість узгодимо з вами під час звернення.'}</p>
          </div>
          {fare.extra && <div className={styles.term}>
            <h3>За окремою домовленістю</h3>
            <ul>{fare.extra.map(item => <li key={item}>{item}</li>)}</ul>
          </div>}
          <div className={styles.term}>
            <h3>Як замовити</h3>
            <p>Зателефонуйте {business.hours.toLocaleLowerCase('uk-UA')} — ритуальний агент пояснить склад і допоможе з документами.</p>
          </div>
        </div>
      </div>
    </section>

    <nav className={cx('wrap section', styles.fareNav)} aria-labelledby="fares-title">
      <SectionHead id="fares-title" title="Усі пакети"/>
      <div className={styles.fareGroups}>
        {[routes.burial, routes.cremation].map(parent => <div key={parent}>
          <h3 className={styles.packTitle}><Link href={parent}>{parent === routes.burial ? 'Поховання' : 'Кремація'}</Link></h3>
          <ul>{faresOf(parent).map(item => <li key={item.slug}>
            <Link href={fareHref(item)} aria-current={item.slug === fare.slug ? 'page' : undefined}>
              <strong>{item.name}</strong>
              <Amount from value={item.amount}/>
              {item.slug === fare.slug ? <span className={styles.here}>ви тут</span> : <Icon name="long" size={16}/>}
            </Link>
          </li>)}</ul>
        </div>)}
      </div>
    </nav>
    <CallBand title="Маєте запитання щодо складу?" text="Зателефонуйте — пояснимо кожну позицію та розповімо, що можна замовити окремо."/>
  </>;
}

export function RestorationPage() {
  return <>
    <Head layout="prints" title="Реставрація фотографій" script="Повертаємо світло знімкам" parent={{ href: routes.services, label: 'Послуги' }}
      prints={[{ name: '001_1', alt: 'Жіночий портрет після реставрації' }, { name: '003_2', alt: 'Знімок із відновленим фоном' }]}
      lead="Прибираємо подряпини, плями й заломи, відновлюємо втрачені фрагменти та колоризуємо чорно-білі знімки.">
      <CallButton studio/>
      <Action href="#tsiny" variant="secondary" icon="down">Ціни від {startingPrices[routes.restoration].amount} грн</Action>
    </Head>
    <section className={cx('wrap', styles.compareSection)} id="pryklady" aria-labelledby="examples-title">
      <Comparison>
        <div className={styles.compareIntro}>
          <h2 id="examples-title">Наші роботи: до і після</h2>
          <p>Перетягніть лінію на фото або скористайтеся стрілками на клавіатурі. Оберіть інший приклад нижче.</p>
        </div>
      </Comparison>
    </section>
    <section className={cx('wrap section', styles.priceSection)} id="tsiny" aria-labelledby="cost-title">
      <SectionHead id="cost-title" title="Вартість">
        <p>Оцінюємо стан фотографії та узгоджуємо вартість до початку роботи.</p>
      </SectionHead>
      <ol className={styles.tiers}>
        {restorationPrices.map((item, index) => <li key={item.title} data-reveal="rise">
          <span className={styles.tierLevel} aria-hidden="true">{[0, 1, 2].map(dot => <i key={dot} data-on={dot <= index || undefined}/>)}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <Amount from value={item.amount} className={styles.tierPrice}/>
        </li>)}
      </ol>
    </section>
    <Steps title="Як замовити" items={[
      { title: 'Покажіть фото', text: 'Принесіть оригінал або надішліть якісний скан у месенджер ательє.' },
      { title: 'Узгодимо вартість', text: 'Оцінимо стан знімка, підкажемо, що можна відновити, і назвемо ціну до початку роботи.' },
      { title: 'Отримайте результат', text: 'Узгодимо формат готового файлу або друк портрета.' },
    ]}/>
    <CallBand studio title="Покажіть нам фото" text="Підкажемо, що можна відновити, ще до замовлення."/>
  </>;
}

export function PortraitPage() {
  return <>
    <Head layout="prints" title="Портрети для прощання" script="Обличчя, яке пам’ятаємо" parent={{ href: routes.services, label: 'Послуги' }}
      prints={[{ name: 'portrait-1', alt: 'Портрет у рамці з чорною стрічкою' }, { name: 'portrait-3', alt: 'Приклад комплектації портрета' }]}
      lead="Ретушуємо, збільшуємо й друкуємо портрети. Підбираємо формат і матеріал до вашої фотографії.">
      <CallButton studio/>
      <Action href="#tsiny" variant="secondary" icon="down">Ціни від {startingPrices[routes.portrait].amount} грн</Action>
    </Head>
    <section className={cx('wrap section', styles.studio)} aria-labelledby="formats-title">
      <Gallery fit="contain" images={portraitPrices.map((item, index) => ({ name: 'portrait-' + (index + 1), alt: 'Приклад комплектації ' + (index + 1) + ': ' + item.format }))}/>
      <div className={styles.studioText}>
        <h2 id="formats-title" data-reveal="rise">Формати друку</h2>
        <p>Фотопапір і метал для портретів А4 та А3. Великі формати доступні на полотні, ПВХ, композитному алюмінії та акрилі.</p>
        <dl className={styles.facts}>
          <div><dt>Комплекти з таблиці цін</dt><dd>орієнтовно одна година</dd></div>
          <div><dt>ПВХ і полотно</dt><dd className="num">2–4 робочі дні</dd></div>
          <div><dt>Композитний алюміній і акрил</dt><dd className="num">5–8 робочих днів</dd></div>
        </dl>
      </div>
    </section>
    <section className={styles.tone} id="tsiny" aria-labelledby="portrait-prices">
      <div className={cx('wrap section', styles.priceGrid)}>
        <div className={styles.priceIntro}>
          <h2 id="portrait-prices" data-reveal="rise">Ціни на комплекти</h2>
          <p>Орієнтовний час виготовлення — одна година. Уточніть доступність під час замовлення.</p>
          <CallButton studio/>
        </div>
        <div className={interactiveStyles.tableWrap} tabIndex={0} role="region" aria-label="Таблиця цін на портрети">
          <table className={cx(interactiveStyles.table, interactiveStyles.stacked)}>
            <thead><tr><th scope="col">Формат</th><th scope="col">Що входить</th><th scope="col">Вартість</th></tr></thead>
            <tbody>{portraitPrices.map(item => <tr key={item.format + item.detail}><th scope="row">{item.format}</th><td>{item.detail}</td><td><Amount value={item.amount}/></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className={cx('wrap section', styles.studio, styles.studioFlip)} aria-labelledby="prep-title">
      <div className={styles.studioText}>
        <h2 id="prep-title" data-reveal="rise">Якщо знімок пошкоджений</h2>
        <p>Надайте оригінал або якісний скан. Перед друком відновимо фото й узгодимо з вами деталі ретуші.</p>
        <Action href={routes.restoration} variant="text">Більше прикладів реставрації</Action>
      </div>
      <Comparison single example={1}/>
    </section>
  </>;
}

export function FlagsPage() {
  return <>
    <Head layout="prints" title="Пам’ятні та державні прапори" script="Знак шани" parent={{ href: routes.services, label: 'Послуги' }}
      prints={[{ name: 'flag-1', alt: 'Виготовлений прапор, приклад 1' }, { name: 'flag-2', alt: 'Виготовлений прапор, приклад 2' }]}
      lead="Друкуємо прапори розміром 1400 × 900 мм. Допоможемо підібрати тканину, тираж і підготувати макет.">
      <CallButton studio/>
      <Action href="#rozrakhunok" variant="secondary" icon="down">Розрахувати вартість</Action>
    </Head>
    <section className={cx('wrap section', styles.studio)} aria-labelledby="materials-title">
      <Gallery images={[1, 2, 3].map(index => ({ name: 'flag-' + index, alt: 'Виготовлений прапор, приклад ' + index }))}/>
      <div className={styles.studioText}>
        <h2 id="materials-title" data-reveal="rise">Матеріали й кріплення</h2>
        <dl className={styles.facts}>
          <div><dt>Тканина</dt><dd>Прапорна сітка, атлас, габардин або щільний блокаут</dd></div>
          <div><dt>Кріплення</dt><dd>Кишеня під древко, металеві люверси або прошивка по контуру без кріплення</dd></div>
          <div><dt>Розмір</dt><dd className="num">1400 × 900 мм</dd></div>
        </dl>
      </div>
    </section>
    <section className={styles.tone} id="rozrakhunok" aria-labelledby="flag-prices">
      <div className="wrap section">
        <SectionHead id="flag-prices" title="Розрахунок вартості">
          <p>Оберіть матеріал, тип друку й тираж — вартість оновиться одразу. Макет узгодимо під час розмови.</p>
        </SectionHead>
        <FlagPrices/>
      </div>
    </section>
  </>;
}

export function MemorialPage() {
  return <>
    <Head title="Меморіал" script="Пам’ятаємо кожного" lead="Імена й історії людей, які загинули або зникли безвісти, захищаючи Україну." guardian={{ ...art.kneeling, position: '50% 30%' }}/>
    <section aria-label="Записи меморіалу" className={cx('wrap', styles.archiveBody)}>
      <MemorialIndex records={memorial}/>
      <div className={styles.archiveEnd}>
        <p>Якщо хочете розповісти історію близької людини, зв’яжіться з нами.</p>
        <Action href={routes.contact} variant="tertiary">Контакти</Action>
      </div>
    </section>
  </>;
}

export function MemorialPageEntry({ record }: { record: MemorialRecord }) {
  const index = memorial.indexOf(record);
  const previous = memorial[index - 1];
  const next = memorial[index + 1];
  return <div className={styles.record}>
    <div className={cx('wrap', styles.recordInner)}>
      <Breadcrumb title={record.name} parent={{ href: routes.memorial, label: 'Меморіал' }}/>
      <article className={styles.recordGrid}>
        <figure className={styles.recordPortrait}>
          <Image src={'/media/' + record.slug + '.jpeg'} alt={record.name} fill sizes="(max-width: 760px) 90vw, 34vw" unoptimized preload/>
        </figure>
        <div className={styles.recordText}>
          <p className={styles.recordStatus}>{record.status}</p>
          <h1>{record.name}</h1>
          <p className={cx(styles.recordDates, 'num')}>{record.dates}</p>
          <div className={styles.story}>{record.story.map(text => <p key={text}>{text}</p>)}</div>
          <nav className={styles.recordNav} aria-label="Інші записи">
            {previous ? <Link href={routes.memorial + '/' + previous.slug}><Icon name="left"/><span><small>Попередній запис</small>{previous.name}</span></Link> : <span/>}
            {next && <Link href={routes.memorial + '/' + next.slug} className={styles.recordNext}><span><small>Наступний запис</small>{next.name}</span><Icon name="right"/></Link>}
          </nav>
          <Action href={routes.memorial} variant="text" icon="left">Усі імена</Action>
        </div>
      </article>
    </div>
  </div>;
}

/* each article has its own angel: the first steps — an angel letting a rose fall; the documents — an angel holding a book */
const articleArt: Record<string, Art> = {
  '38-vypravlennya': { ...art.rose, position: '66% 18%' },
  '36-dokumenti': { ...art.book, position: '56% 40%' },
};

export function JournalPage() {
  return <>
    <Head title="Корисна інформація" script="Коротко й зрозуміло" lead="Перші дії після втрати близької людини й документи для організації прощання — коротко та з посиланнями на офіційні джерела."/>
    <section className={cx('wrap', styles.journal)} aria-label="Статті">
      {articles.map(item => <article key={item.slug} className={styles.entry}>
        <div className={styles.entryPhoto} data-reveal="develop"><Image src={articleArt[item.slug].src} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" style={{ objectPosition: articleArt[item.slug].position }}/></div>
        <div className={styles.entryMain}>
          <p className={styles.tag}>{item.tag}</p>
          <h2><Link href={routes.journal + '/' + item.slug}>{item.title}</Link></h2>
          <p>{item.intro}</p>
        </div>
        <div className={styles.entrySide}>
          <p className={styles.small}>У статті:</p>
          <ul className={styles.checks}>{item.sections.map(part => <li key={part.title}><Icon name="check"/>{part.title}</li>)}</ul>
          <Action href={routes.journal + '/' + item.slug} variant="tertiary">Читати статтю</Action>
        </div>
      </article>)}
    </section>
  </>;
}

export function ArticlePage({ article }: { article: Article }) {
  const other = articles.find(item => item.slug !== article.slug);
  return <>
    <Head layout="specimen" art={articleArt[article.slug]} title={article.title} script={article.tag}
      parent={{ href: routes.journal, label: 'Корисна інформація' }} lead={article.intro}/>
    <div className={cx('wrap section', styles.articleGrid)}>
      <nav aria-label="Зміст статті" className={styles.toc}>
        <p>Зміст</p>
        <ol>{article.sections.map((part, index) => <li key={part.title}><a href={'#section-' + index}><span className="num">{index + 1}</span>{part.title}</a></li>)}</ol>
      </nav>
      <article className={styles.articleBody}>
        {article.sections.map((part, index) => <section id={'section-' + index} key={part.title}>
          <h2><span className="num">{index + 1}</span>{part.title}</h2><p>{part.text}</p>
        </section>)}
        <p className={styles.source}>Джерело: <a href={article.source.href}>{article.source.label}</a></p>
      </article>
      <aside className={styles.articleHelp} aria-labelledby="help-title">
        <h2 id="help-title">Потрібна допомога зараз?</h2>
        <p>Зателефонуйте — підкажемо, з чого почати.</p>
        <CallButton/>
      </aside>
    </div>
    {other && <nav className={cx('wrap', styles.nextArticle)} aria-label="Наступна стаття">
      <Link href={routes.journal + '/' + other.slug}><small>Наступна стаття</small><strong>{other.title}</strong><Icon name="long" size={24}/></Link>
    </nav>}
  </>;
}

export function AboutPage() {
  return <>
    <Head layout="plate" art={{ ...art.sky, position: '50% 42%' }} title="Про NEZABUVAY" script={'З ' + business.since + ' року'}
      lead="Ритуальна агенція повного циклу у Василькові. З 1998 року допомагаємо родинам підготувати документи й гідно організувати прощання.">
      <Action href={routes.services}>Наші послуги</Action>
      <Action href={routes.contact} variant="secondary">Контакти</Action>
    </Head>
    <section className={cx('wrap', styles.aboutFacts)} aria-label="Коротко про агенцію">
      <div data-reveal="rise"><strong>З {business.since} року</strong><span>працюємо у Василькові</span></div>
      <div data-reveal="rise"><strong>{business.hours}</strong><span>телефонна лінія для організації прощання</span></div>
      <div data-reveal="rise"><strong>Власне фотоательє</strong><span>портрети, реставрація знімків, прапори</span></div>
    </section>
    <section className={cx('wrap section', styles.aboutStory)} aria-labelledby="story-title">
      <figure className={styles.aboutPrint}>
        <span data-reveal="develop"><Image src={art.weeping.src} alt="" fill sizes="(max-width: 900px) 90vw, 40vw" style={{ objectPosition: '50% 30%' }}/></span>
        <figcaption className="caption">{art.weeping.caption}</figcaption>
      </figure>
      <div className={styles.prose}>
        <h2 id="story-title" data-reveal="rise">Від першої розмови до прощання</h2>
        <p className="lead">На першій консультації пояснюємо, які документи знадобляться, що входить у пакети та які послуги можна замовити окремо.</p>
        <p>Координуємо перевезення та церемонію. У фотоательє відновлюємо родинні знімки й готуємо портрети до друку.</p>
        <address className={styles.office}>
          <strong>Центральний офіс</strong>
          <span>{business.city}<br/>{business.address}<br/>{business.hours}</span>
          <Action href={business.map} variant="text" icon="diagonal">Прокласти маршрут</Action>
        </address>
      </div>
    </section>
    <Steps title="Як ми працюємо"/>
  </>;
}

/* Contacts: a whole white angel stands in the mist beside «Ми поруч»; the ways to reach us are set in the order
   people need them — the round-the-clock line for the farewell, the atelier and its messengers, the office and the route,
   then the form. Each number appears once, as its own call control. */
export function ContactPage() {
  return <>
    <header className={styles.contactHead} data-scene="">
      <div className={cx('wrap', styles.contactHeadInner)}>
        <Breadcrumb title="Контакти"/>
        <figure className={styles.contactAngel} aria-hidden="true">
          <span className="developing"><Image src={art.basel.src} alt="" fill preload sizes="(max-width: 900px) 64vw, 30vw"/></span>
          <span className="mist"/>
        </figure>
        <div className={styles.contactMain}>
          <p className={cx('script', 'script-glow', styles.contactScript)} aria-hidden="true"><span className="write">Ми поруч</span></p>
          <h1>Контакти</h1>
          <p className={cx('lead', styles.headLead)}>Зателефонуйте в будь-який час. Підкажемо, з чого почати, й відповімо на запитання.</p>
          <dl className={styles.lines}>
            <div>
              <dt><strong>Організація прощання</strong><span>Поховання, кремація, документи, транспорт — цілодобова лінія</span></dt>
              <dd><CallButton note="Цілодобово, без вихідних"/></dd>
            </div>
            <div>
              <dt><strong>Фотоательє</strong><span>Портрети, реставрація фото, прапори. Фото можна надіслати в месенджер</span></dt>
              <dd>
                <CallButton studio note="Телефон ательє"/>
                <span className={styles.channels}>{business.channels.map(channel => <Action key={channel.label} href={channel.href} variant="tertiary" icon="diagonal">{channel.label}</Action>)}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
    <section className={cx('wrap', styles.contact)} aria-label="Офіс і форма звернення">
      <address className={styles.contactOffice}>
        <h2>Офіс</h2>
        <p className={styles.officeAddress}><Icon name="pin"/><span>{business.city},<br/>{business.address}</span></p>
        <p className={styles.officeAddress}><Icon name="clock"/><span>{business.hours}</span></p>
        <Action href={business.map} variant="secondary" icon="diagonal">Прокласти маршрут</Action>
      </address>
      <div className={styles.contactForm}>
        <h2>Форма звернення</h2>
        <ContactForm/>
      </div>
    </section>
  </>;
}
