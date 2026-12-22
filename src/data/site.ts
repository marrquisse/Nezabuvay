export const business = {
  name: 'NEZABUVAY',
  phone: '068 769 59 59',
  tel: 'tel:+380687695959',
  studioPhone: '096 273 53 02',
  studioTel: 'tel:+380962735302',
  since: 1998,
  hours: 'Цілодобово',
  city: 'Васильків, Київська область',
  address: 'просп. Київський Шлях, 6',
  map: 'https://maps.app.goo.gl/hUGB7vh5hEVqiz2C9',
  channels: [
    { label: 'Viber', href: 'viber://chat?number=%2B380962735302' },
    { label: 'Telegram', href: 'https://t.me/GromovDesign' },
    { label: 'WhatsApp', href: 'https://wa.me/380962735302' },
  ],
};

export const routes = {
  services: '/posluhy', burial: '/posluhy-pokhovannia', cremation: '/krematsiia',
  restoration: '/restavratsiia-foto', portrait: '/portreti', flags: '/tovary/prapori',
  memorial: '/memoriali', journal: '/korysnoe', about: '/pronas', contact: '/contacti',
} as const;

export const navigation = [
  { label: 'Послуги', href: routes.services },
  { label: 'Меморіал', href: routes.memorial },
  { label: 'Корисне', href: routes.journal },
  { label: 'Про нас', href: routes.about },
  { label: 'Контакти', href: routes.contact },
];

export const services = [
  { title: 'Поховання', href: routes.burial, description: 'Транспорт, ритуальна атрибутика та супровід церемонії.' },
  { title: 'Кремація', href: routes.cremation, description: 'Підготовка документів, перевезення та організація прощання.' },
  { title: 'Реставрація фото', href: routes.restoration, description: 'Відновлення пошкоджених знімків і колоризація.' },
  { title: 'Портрети', href: routes.portrait, description: 'Ретуш, підготовка та друк портретів для прощання.' },
  { title: 'Прапори', href: routes.flags, description: 'Друк державних і пам’ятних прапорів на замовлення.' },
];

const hryvnia = new Intl.NumberFormat('uk-UA');
export const amount = (value: number) => hryvnia.format(value);
export const price = (value: number) => amount(value) + ' грн';
export const media = (name: string) => '/media/' + name + '.webp';

export const steps = [
  { title: 'Розкажіть, що сталося', text: 'Зателефонуйте в будь-який час. Підкажемо, з чого почати і які документи підготувати.' },
  { title: 'Узгодимо деталі та вартість', text: 'Пояснимо, що входить у пакети, і разом визначимо, які послуги потрібні вашій родині.' },
  { title: 'Організуємо прощання', text: 'Допоможемо з документами й узгодимо транспорт, ритуальне приладдя та порядок церемонії.' },
];
