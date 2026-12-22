import { articles } from './articles';
import { memorial } from './memorial';
import { fareHref, fares, fareTitle } from './packages';
import { routes } from './site';

export const mainPages = {
  [routes.services]: 'Послуги',
  [routes.burial]: 'Поховання',
  [routes.cremation]: 'Кремація',
  [routes.restoration]: 'Реставрація фотографій',
  [routes.portrait]: 'Портрети для прощання',
  [routes.flags]: 'Пам’ятні та державні прапори',
  [routes.memorial]: 'Меморіал',
  [routes.journal]: 'Корисна інформація',
  [routes.about]: 'Про нас',
  [routes.contact]: 'Контакти',
};

export const pageIndex = {
  ...mainPages,
  ...Object.fromEntries(fares.map(fare => [fareHref(fare), fareTitle(fare)])),
  ...Object.fromEntries(articles.map(article => [routes.journal + '/' + article.slug, article.title])),
  ...Object.fromEntries(memorial.map(record => [routes.memorial + '/' + record.slug, record.name])),
} as Record<string, string>;
