import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AboutPage, ArticlePage, ContactPage, FarePage, FlagsPage, JournalPage,
  MemorialPage, MemorialPageEntry, PortraitPage, RestorationPage, ServicePage, ServicesPage,
} from '@/components/pages';
import { articles } from '@/data/articles';
import { memorial } from '@/data/memorial';
import { pageIndex } from '@/data/page-index';
import { fareHref, fares } from '@/data/packages';
import { routes } from '@/data/site';

type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pageIndex).map(path => ({ path: path.slice(1).split('/') }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const address = '/' + (await params).path.join('/');
  const title = pageIndex[address];
  if (!title) return {};
  const record = memorial.find(item => address === routes.memorial + '/' + item.slug);
  const article = articles.find(item => address === routes.journal + '/' + item.slug);
  const fare = fares.find(item => fareHref(item) === address);
  const description = article?.intro ?? fare?.summary ?? record?.status ?? title + ' · NEZABUVAY, Васильків';
  return {
    title, description, alternates: { canonical: address },
    openGraph: { title, description, url: address, images: [record ? '/media/' + record.slug + '.jpeg' : '/images/angel-pantheon.webp'] },
  };
}

export default async function Interior({ params }: Props) {
  const address = '/' + (await params).path.join('/');

  switch (address) {
    case routes.services: return <ServicesPage/>;
    case routes.burial: return <ServicePage cremation={false}/>;
    case routes.cremation: return <ServicePage cremation/>;
    case routes.restoration: return <RestorationPage/>;
    case routes.portrait: return <PortraitPage/>;
    case routes.flags: return <FlagsPage/>;
    case routes.memorial: return <MemorialPage/>;
    case routes.journal: return <JournalPage/>;
    case routes.about: return <AboutPage/>;
    case routes.contact: return <ContactPage/>;
  }

  const fare = fares.find(item => fareHref(item) === address);
  if (fare) return <FarePage fare={fare}/>;
  const article = articles.find(item => address === routes.journal + '/' + item.slug);
  if (article) return <ArticlePage article={article}/>;
  const record = memorial.find(item => address === routes.memorial + '/' + item.slug);
  if (record) return <MemorialPageEntry record={record}/>;

  notFound();
}
