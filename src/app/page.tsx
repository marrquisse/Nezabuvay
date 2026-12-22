import Image from 'next/image';
import Link from 'next/link';
import { Action, Amount, CallButton, Icon, Typeset } from '@/components/ui';
import { Comparison } from '@/components/interactive';
import { PriceTabs } from '@/components/price-tabs';
import { business, routes, services, steps } from '@/data/site';
import { articles } from '@/data/articles';
import { fareHref, faresOf, startingAmount } from '@/data/packages';
import { memorial } from '@/data/memorial';
import { startingPrices } from '@/data/pricing';
import styles from './home.module.css';

const plural = (count: number) => count % 10 === 1 && count % 100 !== 11 ? 'позиція' : [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100) ? 'позиції' : 'позицій';

/* The four ways in: what most people come for, in the order they need it */
const paths = [
  { title: 'Поховання', href: routes.burial, amount: startingAmount(routes.burial) },
  { title: 'Кремація', href: routes.cremation, amount: startingAmount(routes.cremation) },
  { title: 'Перші кроки', href: '#dopomoha', note: 'Якщо це сталося щойно' },
  { title: 'Меморіал', href: routes.memorial, note: 'Імена захисників України' },
];

const facts = [
  { title: 'Цілодобово', text: 'Відповідаємо на дзвінки вдень і вночі' },
  { title: `З ${business.since} року`, text: 'Агенція повного циклу у Василькові' },
  { title: 'Відкриті ціни', text: 'Склад і вартість кожного пакета на сайті' },
  { title: 'Власне фотоательє', text: 'Портрети, реставрація знімків, прапори' },
];

const atelier = [
  { title: 'Реставрація фото', href: routes.restoration, text: 'Подряпини, заломи, втрачені фрагменти, колір', photo: '/media/005_3.webp' },
  { title: 'Портрети для прощання', href: routes.portrait, text: 'Ретуш, друк, рамка — орієнтовно за годину', photo: '/media/portrait-2.webp' },
  { title: 'Прапори', href: routes.flags, text: 'Державні й пам’ятні, 1400 × 900 мм', photo: '/media/flag-2.webp' },
];

/* each article has its own angel: the first steps — an angel letting a rose fall; the documents — an angel holding a book */
const journalPhotos: Record<string, { src: string; position: string }> = {
  '38-vypravlennya': { src: '/images/angel-rose.webp', position: '66% 20%' },
  '36-dokumenti': { src: '/images/angel-book.webp', position: '56% 40%' },
};

export default function Home() {
  const [firstSteps] = articles;
  return <>
    {/* ---------- The cover: «Не забувай» is written across the morning mist in the client's hand; a marble angel stands
         beside the words, one swash of the last letter passing behind its wing. The headline below says what we do. ---------- */}
    <section className={styles.cover} aria-labelledby="hero-title" data-scene="" data-scroll="leave">
      <div className={styles.coverArt} aria-hidden="true">
        <span className={styles.sun} data-ambient=""/>
        <span className={styles.rays} data-ambient=""/>
        <span className={'mist ' + styles.mistFar}/>
        <p className={'script script-glow ' + styles.coverScript}><span className="write"><span className={styles.scriptNe}>Не</span> <span className={styles.scriptWord}>забувай</span></span></p>
        <span className={'mist ' + styles.mistVeil}/>
        <Image className={styles.coverAngel} src="/images/angel-pantheon.webp" width={2200} height={1737} preload
          sizes="(orientation: landscape) and (min-width: 700px) 52vw, 100vw" alt=""/>
        <span className={'mist ' + styles.mistNear}/>
      </div>

      <div className={'wrap ' + styles.coverCopy}>
        <h1 id="hero-title">Допоможемо гідно попрощатися</h1>
        <p className={'lead ' + styles.coverLead}>Ритуальна агенція у Василькові. Організовуємо поховання й кремацію, допомагаємо з документами та супроводжуємо родину — цілодобово, з {business.since} року.</p>
        <div className={styles.coverActions}>
          <CallButton note="Зателефонувати цілодобово"/>
          <Action href="#tsiny" variant="secondary" icon="down">Пакети та ціни</Action>
        </div>
      </div>
    </section>

    {/* ---------- The way in: four lines, like the contents of a book ---------- */}
    <nav className={'wrap ' + styles.paths} aria-label="Головне на сайті">
      {paths.map(item => <Link key={item.href} href={item.href} className={styles.path}>
        <span className={styles.pathTitle}>{item.title}</span>
        <span className={styles.pathNote}>{item.amount ? <Amount from value={item.amount}/> : item.note}</span>
        <Icon name={item.href.startsWith('#') ? 'down' : 'long'} size={item.href.startsWith('#') ? 20 : 16}/>
      </Link>)}
    </nav>

    {/* ---------- If it has just happened: an angel among ferns, and what to do now ---------- */}
    <section className={styles.help} id="dopomoha" aria-labelledby="help-title">
      <figure className={styles.helpPlate}>
        <span data-reveal="develop"><Image src="/images/angel-ferns.webp" alt="" fill sizes="(max-width: 900px) 100vw, 46vw" style={{ objectPosition: '30% 30%' }}/></span>
        <figcaption className="caption">Янгол у саду медитації</figcaption>
      </figure>
      <div className={styles.helpBody}>
        <h2 id="help-title" data-reveal="rise">Якщо це сталося щойно</h2>
        <p className="lead" data-reveal="rise">Вам не потрібно знати все наперед. Оберіть свою ситуацію — або просто зателефонуйте, і ми підкажемо, що робити, крок за кроком.</p>
        <div className={styles.accordion}>
          {firstSteps.sections.map((item, index) => <details key={item.title} name="first-steps" open={index === 0}>
            <summary><span>{item.title}</span><i aria-hidden="true"/></summary>
            <div className={styles.answer}><p>{item.text}</p></div>
          </details>)}
        </div>
        <p className={styles.urgent}>Якщо ви сумніваєтеся, чи людина жива, — одразу телефонуйте <a href="tel:103" className="num">103</a>.</p>
        <div className={styles.helpActions}>
          <CallButton/>
          <Action href={routes.journal + '/' + firstSteps.slug} variant="text">Докладно про документи</Action>
        </div>
      </div>
    </section>

    {/* ---------- Burial and cremation: an asymmetric spread; the titles cross the edges of the prints ---------- */}
    <section className={'wrap ' + styles.spread} aria-labelledby="farewell-title">
      <header className={styles.spreadHead}>
        <h2 id="farewell-title" data-reveal="rise">Організація прощання</h2>
        <p className="lead" data-reveal="rise">Від першого дзвінка до церемонії: документи, транспорт, приладдя й люди, які все узгодять.</p>
      </header>
      <article className={styles.burial}>
        <Link href={routes.burial} className={styles.spreadLink}>
          <span className={styles.spreadPlate} data-reveal="develop">
            <Image src="/images/angel-wreath.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: '50% 36%' }}/>
          </span>
          <span className={styles.spreadText}>
            <span className={styles.spreadTitle}>Поховання</span>
            <span>Документи, транспорт і катафалк, ритуальне приладдя, бригада носіїв і супровід церемонії.</span>
            <Amount from value={startingAmount(routes.burial)} className={styles.spreadPrice}/>
            <span className={styles.spreadMore}>Пакети та склад<Icon name="long" size={16}/></span>
          </span>
        </Link>
      </article>
      <article className={styles.cremation}>
        <Link href={routes.cremation} className={styles.spreadLink}>
          <span className={styles.spreadPlate} data-reveal="develop">
            <Image src="/images/urn-mist.webp" alt="" fill sizes="(max-width: 900px) 100vw, 34vw"/>
          </span>
          <span className={styles.spreadText}>
            <span className={styles.spreadTitle}>Кремація</span>
            <span>Підготовка документів, перевезення, зал прощання й урна для праху — на кожному етапі поруч.</span>
            <Amount from value={startingAmount(routes.cremation)} className={styles.spreadPrice}/>
            <span className={styles.spreadMore}>Пакети та склад<Icon name="long" size={16}/></span>
          </span>
        </Link>
      </article>
    </section>

    {/* ---------- How we work: three real steps on one line ---------- */}
    <section className={'wrap ' + styles.process} aria-labelledby="process-title">
      <div className={styles.processHead}>
        <h2 id="process-title" data-reveal="rise">Комплексний супровід</h2>
        <p className="lead" data-reveal="rise">Беремо на себе організаційні турботи, щоб ви могли зосередитися на головному — пам’яті про рідну людину.</p>
      </div>
      <figure className={styles.processAngel}>
        <span data-reveal="develop"><Image src="/images/angel-guide.webp" alt="" fill sizes="(max-width: 760px) 60vw, 28vw"/></span>
        <figcaption className="caption">Надгробний янгол на цвинтарі Святої Анни, Дрезден</figcaption>
      </figure>
      <ol className={styles.steps}>
        {steps.map((item, index) => <li key={item.title} data-reveal="rise">
          <span className={styles.stepNum} aria-hidden="true">{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>)}
      </ol>
    </section>

    {/* ---------- Packages and prices: a ledger, every package on one line with the same weight ---------- */}
    <section className={styles.prices} id="tsiny" aria-labelledby="prices-title" data-scene="">
      <span className="mist" aria-hidden="true"/>
      <div className="wrap">
        <div className={styles.pricesHead}>
          <h2 id="prices-title" data-reveal="rise">Пакети та ціни</h2>
          <p className="lead" data-reveal="rise">Кожен пакет — готовий перелік послуг і зрозуміла початкова вартість. Пакети різняться складом і оформленням, а не мірою уваги до родини.</p>
        </div>
        <PriceTabs className={styles.tabs} listClass={styles.tabList} tabClass={styles.tab}
          tabs={[routes.burial, routes.cremation].map((parent, index) => ({
            label: services[index].title,
            note: <>від <span className="num">{startingAmount(parent).toLocaleString('uk-UA')}</span> грн</>,
            panel: <>
              <ol className={styles.ledger}>
                {faresOf(parent).map(fare => <li key={fare.slug}>
                  <Link href={fareHref(fare)} data-light="">
                    <span className={styles.ledgerName}><Typeset>{fare.name}</Typeset></span>
                    <span className={styles.ledgerText}>{fare.summary}</span>
                    <span className={styles.ledgerCount}><span className="num">{fare.included.length}</span> {plural(fare.included.length)} у складі</span>
                    <Amount from value={fare.amount} className={styles.ledgerPrice}/>
                    <span className={styles.ledgerArrow}><Icon name="long" size={16}/></span>
                  </Link>
                </li>)}
              </ol>
              <Action href={parent} variant="text">Усе про {index ? 'кремацію' : 'поховання'}</Action>
            </>,
          }))}/>
        <p className={styles.pricesNote}>Остаточну суму узгоджуємо до замовлення. На неї впливають вибір приладдя та відстань перевезення.</p>
      </div>
    </section>

    {/* ---------- Support: a living photograph — a guardian angel leans over a tomb with its wing raised, the mist drifting in front;
         «Ми поруч» is written across the haze beside it ---------- */}
    <section className={styles.support} aria-labelledby="support-title" data-scene="">
      <div className={styles.supportPlate}>
        <span className={styles.supportPhoto} data-reveal="develop"><Image src="/images/angel-custode.webp" alt="" fill sizes="(max-width: 900px) 100vw, 64vw"/></span>
        <span className={'mist ' + styles.supportMist}/>
      </div>
      <p className={'script script-glow ' + styles.supportScript} aria-hidden="true"><span data-reveal="ink">Ми поруч</span></p>
      <div className={'wrap ' + styles.supportBody}>
        <h2 id="support-title" data-reveal="rise">Підтримка, на яку можна покластися</h2>
        <p className="lead" data-reveal="rise">Говоримо спокійно і по суті. Пояснюємо кожен крок, називаємо вартість до замовлення й залишаємося на зв’язку до кінця церемонії.</p>
        <ul className={styles.facts}>
          {facts.map(fact => <li key={fact.title} data-reveal="rise"><strong>{fact.title}</strong><span>{fact.text}</span></li>)}
        </ul>
      </div>
    </section>

    {/* ---------- Atelier: real work of the studio ---------- */}
    <section className={'wrap section ' + styles.atelier} aria-labelledby="atelier-title">
      <div className={styles.atelierCompare} data-reveal="rise">
        <Comparison single example={2}/>
        <p className="caption">Справжня робота ательє. Перетягніть лінію, щоб порівняти знімок до і після реставрації.</p>
      </div>
      <div className={styles.atelierText}>
        <h2 id="atelier-title" data-reveal="rise">Фотоательє</h2>
        <p className="lead">Відновлюємо пошкоджені родинні знімки, готуємо й друкуємо портрети для прощання, виготовляємо прапори.</p>
        <ul className={styles.atelierLinks}>
          {atelier.map(item => <li key={item.href}><Link href={item.href}>
            <span className={styles.atelierThumb}><Image src={item.photo} alt="" fill sizes="88px"/></span>
            <span className={styles.atelierName}><strong>{item.title}</strong><small>{item.text}</small></span>
            <span className={styles.atelierPrice}><Amount from value={startingPrices[item.href].amount}/><small>{startingPrices[item.href].unit}</small></span>
          </Link></li>)}
        </ul>
        <CallButton studio/>
      </div>
    </section>

    {/* ---------- Memorial: the real portraits, untouched, under a line of calligraphy ---------- */}
    <section className={styles.memorial} aria-labelledby="memorial-title">
      <div className={'wrap ' + styles.memorialInner}>
        <div className={styles.memorialHead}>
          <h2 id="memorial-title" data-reveal="rise">Меморіал</h2>
          <p className={'script ' + styles.memorialScript} aria-hidden="true"><span data-reveal="ink">Пам’ятаємо кожного</span></p>
          <p className="lead" data-reveal="rise">Імена й історії людей, які загинули або зникли безвісти, захищаючи Україну.</p>
          <Action href={routes.memorial} variant="tertiary">Усі імена та історії</Action>
        </div>
        <ol className={styles.portraits}>
          {memorial.map(record => <li key={record.slug} data-reveal="rise">
            <Link href={routes.memorial + '/' + record.slug}>
              <span className={styles.portrait}><Image src={'/media/' + record.slug + '.jpeg'} alt="" fill sizes="(max-width: 760px) 40vw, 14vw" unoptimized/></span>
              <span className={styles.recordName}>{record.name}</span>
              <span className={styles.recordDates + ' num'}>{record.dates}</span>
            </Link>
          </li>)}
        </ol>
      </div>
    </section>

    {/* ---------- Articles ---------- */}
    <section className={'wrap section ' + styles.journal} aria-labelledby="journal-title">
      <div className={styles.journalHead}>
        <h2 id="journal-title" data-reveal="rise">Корисно знати</h2>
        <Action href={routes.journal} variant="tertiary">Усі статті</Action>
      </div>
      <div className={styles.journalList}>
        {articles.map(item => <Link key={item.slug} href={routes.journal + '/' + item.slug} className={styles.entry} data-reveal="rise">
          <span className={styles.entryPhoto} data-reveal="develop"><Image src={journalPhotos[item.slug].src} alt="" fill sizes="(max-width: 760px) 100vw, 22vw" style={{ objectPosition: journalPhotos[item.slug].position }}/></span>
          <span className={styles.entryBody}>
            <span className={styles.entryTag}>{item.tag}</span>
            <strong>{item.title}</strong>
            <span className={styles.entryIntro}>{item.intro}</span>
            <span className={styles.entryMore}>Читати статтю<Icon name="long" size={16}/></span>
          </span>
        </Link>)}
      </div>
    </section>
  </>;
}
