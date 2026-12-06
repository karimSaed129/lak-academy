// @ts-check
// ---------------------------------------------------------------
// إعدادات النشر (url و baseUrl)
// - مستودع عادي على GitHub Pages:
//     url     = https://<اسم-المستخدم>.github.io
//     baseUrl = /<اسم-المستودع>/
//   مثال: https://karimsaed129.github.io  و  /lak-academy/
// - مستودع باسم <اسم-المستخدم>.github.io أو دومين خاص (academy.lak.sa):
//     baseUrl = /
// يمكنك تغييرها من هنا أو عبر متغيرات البيئة DOCS_URL و DOCS_BASE_URL.
// ---------------------------------------------------------------
const URL_ = process.env.DOCS_URL || 'https://karimsaed129.github.io';
const BASE_URL = process.env.DOCS_BASE_URL || '/lak-academy/';
// مستودع GitHub المستخدم لزر «هل أفادتك الإجابة؟» (يفتح Issue جاهز)
const GITHUB_REPO = process.env.GITHUB_REPO || 'karimSaed129/lak-academy';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'أكاديمية لك',
  tagline: 'سؤال وجواب لكل تفصيلة في منصة لك',
  favicon: 'img/favicon.png',
  headTags: [
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#7162f8'}},
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: `${BASE_URL}img/apple-touch-icon.png`},
    },
  ],
  url: URL_,
  baseUrl: BASE_URL,
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar'],
    localeConfigs: { ar: { label: 'العربية', direction: 'rtl', htmlLang: 'ar-SA' } },
  },
  customFields: { githubRepo: GITHUB_REPO },
  presets: [
    [
      'classic',
      {
        docs: { routeBasePath: 'docs', sidebarPath: './sidebars.js', breadcrumbs: true },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['ar'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
        searchBarShortcut: false,
        searchResultLimits: 10,
      },
    ],
  ],
  themeConfig: {
    image: 'img/lak-social.png',
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    navbar: {
      title: 'أكاديمية لك',
      logo: { alt: 'أكاديمية لك', src: 'img/lak-mark.png' },
      items: [
        { to: '/docs/home', label: 'الأقسام', position: 'right' },
        { href: 'https://store.lak.sa', label: 'لوحة التحكم', position: 'left' },
      ],
    },
    footer: {
      style: 'light',
      copyright: 'أكاديمية لك. موقع ثابت بلا تتبع ولا جمع بيانات.',
    },
    docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
  },
};

module.exports = config;
