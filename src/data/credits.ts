/* Photographs of real angel sculpture, white flowers and an urn used on the site, with their authors and licences.
   All of them were cropped and toned for the site in one treatment: lifted tones, softened colour, cool shadows and warm light;
   around the sculptures the background was blurred and dissolved into drawn fog, and some figures were cut from their background.
   Where a licence is CC BY-SA, the changed versions are shared under the same licence.
   None of them shows the agency's own work, premises or ceremonies. The fog textures are drawn for the site. */
export type Credit = { file: string; subject: string; author: string; license: string; licenseUrl?: string; source: string };

const by2 = 'https://creativecommons.org/licenses/by/2.0/';
const bySa2 = 'https://creativecommons.org/licenses/by-sa/2.0/';
const bySa3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
const bySa4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const commons = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_')).replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')');

export const credits: Credit[] = [
  { file: 'angel-pantheon', subject: 'Мармуровий янгол зі схрещеними руками, Пантеон у Римі — вирізано з тла для першого екрана', author: 'Wilfredo Rodríguez (Wilfredor)', license: 'CC0', licenseUrl: cc0, source: 'https://commons.wikimedia.org/wiki/File:Marble_angel_with_crossed_arms,_Pantheon,_Rome_(original_raw).tif' },
  { file: 'angel-custode', subject: 'Франческо Бардзагі, «Янгол-охоронець», Монументальний цвинтар у Мілані', author: 'Malcv', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Francesco Barzaghi, Angelo custode (dopo il 1881), per la tomba della famiglia Basevi nel Cimitero Monumentale di Milano.jpg') },
  { file: 'angel-basel', subject: 'Ізидор Рафаель Пеллегріні, надгробний янгол, цвинтар Вольфготтесакер у Базелі — вирізано з тла', author: 'EinDao', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Grabskulptur von Isodor Raphael Pellegrini (1871–1954) für das Familengrab, Schetty-Haas, Resch-Haas. Friedhof Wolfgottesacker, Basel.jpg') },
  { file: 'angel-rose', subject: 'Янгол із трояндою, цвинтар Стальєно в Генуї', author: 'Vassil', license: 'CC0', licenseUrl: cc0, source: commons('Cimitero di Staglieno Angel Rose 30072015 2.jpg') },
  { file: 'angel-book', subject: 'Янгол із книгою, собор Святого Мела в Лонгфорді', author: 'Andreas F. Borchert', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons("Longford St. Mel's Cathedral Angel holding a book 2019 08 23.jpg") },
  { file: 'angel-ferns', subject: 'Янгол у саду медитації', author: 'Rae K. Hauck', license: 'CC BY-SA 3.0', licenseUrl: bySa3, source: commons('Angel Praying in a Meditation Garden.jpg') },
  { file: 'angel-kneeling', subject: 'Надгробний янгол, цвинтар Оттакрінг у Відні — вирізано з тла', author: 'Herzi Pinki', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Grabengel, Ottakringer Friedhof 01.jpg') },
  { file: 'angel-guide', subject: 'Надгробний янгол, цвинтар Святої Анни в Дрездені', author: 'SchiDD', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('DD-Annenfriedhof-Grabengel.jpg') },
  { file: 'angel-wreath', subject: 'Надгробний янгол Фердинанда Гартцера', author: 'Rhenensius', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Ferdinand Hartzers Grabengel.jpg') },
  { file: 'angel-face', subject: 'Янгол на надгробку', author: 'Xapaxava', license: 'CC BY-SA 3.0', licenseUrl: bySa3, source: commons('Angel statue on a tomb.jpg') },
  { file: 'angel-sky', subject: 'Скульптура янгола під хмарним небом', author: 'Karina Cubillo', license: 'CC0', licenseUrl: cc0, source: commons('Angel statue under cloudy sky.jpg') },
  { file: 'angel-cherubs', subject: 'Сплячий янгол', author: 'Silar', license: 'CC BY-SA 3.0', licenseUrl: bySa3, source: commons('02014 Schlafender Engel.JPG') },
  { file: 'angel-grief', subject: '«Янгол скорботи» Вільяма Ветмора Сторі, Некатолицький цвинтар у Римі', author: 'Thomas Oboe Lee', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Emelyn Story @ Cimitero acattolico 08.jpg') },
  { file: 'angel-weeping', subject: 'Скорботний янгол на могилі родини Пейдро, муніципальний цвинтар Алькала-де-Енарес', author: 'Raimundo Pastor', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Cementerio Municipal de Alcalá de Henares (RPS 04-08-2022) ángel doliente en la tumba de la familia Peydró.png') },
  { file: 'angel-standing', subject: 'Скульптура янгола — вирізано з тла', author: 'Magnus Hagdorn', license: 'CC BY-SA 2.0', licenseUrl: bySa2, source: commons('Angel (6808042631).jpg') },
  { file: 'roses', subject: 'Букет білих троянд', author: 'Ruth Hartnup', license: 'CC BY 2.0', licenseUrl: by2, source: commons('Bouquet of white roses (2486808368).jpg') },
  { file: 'calla-vase', subject: 'Калли й орнітогалум у вазі Анни Вестерлунд, Лісабон', author: 'Jules Verne Times Two', license: 'CC BY-SA 4.0', licenseUrl: bySa4, source: commons('Anna Westerlund vase with calla lilies (Zantedeschia aethiopica) and Arabian starflowers (Ornithogalum arabicum), Lisbon, Portugal (approx. GPS location) julesvernex2.jpg') },
  { file: 'lily', subject: 'Біла лілія', author: 'Estitxu Carton', license: 'CC BY-SA 2.0', licenseUrl: bySa2, source: commons('Estambres (2686843256).jpg') },
  { file: 'urn-mist', subject: 'Урна для праху, Японія, період Хейан, Музей мистецтв Клівленда', author: 'Cleveland Museum of Art', license: 'CC0', licenseUrl: cc0, source: 'https://commons.wikimedia.org/wiki/File:Japan,_Heian_Period_-_Cinerary_Urn-_Sueki_Ware_-_1993.131_-_Cleveland_Museum_of_Art.tif' },
];
