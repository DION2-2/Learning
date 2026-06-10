export type NavLink = {
  href: string;
  label: string;
};

export type CtaLink = {
  href: string;
  label: string;
  variant: 'primary' | 'secondary';
};

export type FeaturedDish = {
  name: string;
  korean: string;
  price: string;
  image: string;
  detail: string;
};

export type QuickInfoItem = {
  value: string;
  label: string;
};

export type StoryFact = {
  title: string;
  detail: string;
};

export type PartySizeOption = {
  value: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: '#menu', label: '菜单' },
  { href: '#story', label: '故事' },
  { href: '#booking', label: '预约' },
];

export const heroContent = {
  eyebrow: 'Korean Table · Grill · Shared Plates',
  title: '首尔小馆',
  description:
    '一间热气腾腾的韩餐小馆，烤肉在桌边滋滋作响，泡菜锅冒着热汤，每一桌都配齐当日现做小菜。',
  actions: [
    { href: '#booking', label: '预约晚餐', variant: 'primary' },
    { href: '#menu', label: '查看菜单', variant: 'secondary' },
  ] satisfies CtaLink[],
  openStatus: '今日营业',
  hours: '11:30 - 22:30',
  address: '朝阳区望京街 18 号 · 近地铁 C 口',
};

export const quickInfoItems: QuickInfoItem[] = [
  { value: '12 款', label: '每日手作小菜' },
  { value: '炭火', label: '桌边现烤' },
  { value: '2-8 位', label: '聚餐包间' },
];

export const featuredDishes: FeaturedDish[] = [
  {
    name: '石锅拌饭',
    korean: 'Bibimbap',
    price: '¥48',
    image:
      'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80',
    detail: '热石锅、五色蔬菜与溏心蛋，拌入手作韩式辣酱。',
  },
  {
    name: '韩式烤五花',
    korean: 'Samgyeopsal',
    price: '¥88',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Korean%20barbecue-Samgyeopsal-01.jpg?width=900',
    detail: '厚切五花肉配生菜、蒜片、青阳辣椒和包饭酱。',
  },
  {
    name: '泡菜豆腐锅',
    korean: 'Kimchi Jjigae',
    price: '¥52',
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
    detail: '老泡菜慢炖，汤底酸辣浓郁，适合配米饭。',
  },
];

export const smallPlates: string[] = ['海鲜葱饼', '辣炒年糕', '韩式炸鸡', '酱拌饭团'];

export const storyContent = {
  eyebrow: 'Our Table',
  title: '像在首尔巷口吃一顿热饭',
  description:
    '厨房每天发酵泡菜、炖牛骨汤、切配烤肉。空间不过度装饰，只保留木桌、暖光和开放式烤炉，让朋友聚餐、下班小酌都轻松自在。',
  image:
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=85',
  facts: [
    { title: '午市套餐', detail: '周一至周五 11:30 - 14:00' },
    { title: '晚市烤肉', detail: '建议提前 1 天预约靠窗桌' },
  ] satisfies StoryFact[],
};

export const bookingContent = {
  eyebrow: 'Reservation',
  title: '今晚留一张热桌',
  contact: '电话：010-8826-0917 · 微信：seoul-table',
  nameLabel: '姓名',
  namePlaceholder: '您的称呼',
  phoneLabel: '手机号',
  phonePlaceholder: '用于确认预约',
  emailLabel: '邮箱',
  emailPlaceholder: '接收预约提醒',
  partySizeLabel: '人数',
  dateLabel: '日期',
  timeLabel: '时间',
  notesLabel: '备注',
  notesPlaceholder: '例如靠窗、庆生、忌口需求',
  submitLabel: '提交预约',
  submittingLabel: '提交中...',
  successMessage: '预约已提交，我们会尽快与您确认。',
  partySizeOptions: [
    { value: '2', label: '2 位' },
    { value: '4', label: '4 位' },
    { value: '6', label: '6 位' },
    { value: '8', label: '8 位及以上' },
  ] satisfies PartySizeOption[],
};
