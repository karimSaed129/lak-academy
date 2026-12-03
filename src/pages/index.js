import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import questions from '../data/questions.json';
import LevelBadge from '../components/LevelBadge';

const SECTIONS = [
  ['home', 'الرئيسية', 'فهم لوحة المؤشرات'],
  ['store-management', 'إدارة المتجر', 'المنتجات، الطلبات، التصميم'],
  ['growth', 'النمو والتسويق', 'الكوبونات، العروض، التسويق'],
  ['finance', 'المالية', 'المدفوعات والتسويات'],
  ['services', 'الخدمات', 'الخدمات الإضافية'],
  ['reports', 'التقارير', 'قراءة التقارير واتخاذ القرار'],
  ['system', 'النظام', 'إعدادات المتجر'],
  ['admin', 'الإدارة', 'الموظفين والصلاحيات'],
];

export default function Home() {
  const searchUrl = useBaseUrl('/search');
  // «الأكثر شيوعًا»: أسئلة قسم الرئيسية الحالية (عدّلي القائمة هنا عند وجود بيانات استخدام حقيقية)
  const popular = questions.filter((q) => q.sectionKey === 'home').slice(0, 6);
  return (
    <Layout title="أكاديمية لك" description="سؤال وجواب لكل تفصيلة في منصة لك">
      <header className="hero-lak">
        <h1>أكاديمية لك</h1>
        <p>سؤال وجواب لكل تفصيلة في منصة لك، للتجار الجدد والمتقدمين</p>
        <form className="search-big" action={searchUrl} method="get" role="search">
          <input type="search" name="q" placeholder="ابحث عن سؤال، مثلاً: عدد الزيارات" aria-label="بحث" />
          <button type="submit">بحث</button>
        </form>
      </header>
      <main className="container" style={{padding: '1rem 0 3rem'}}>
        <h2>الأقسام</h2>
        <div className="cards-lak">
          {SECTIONS.map(([key, name, desc]) => (
            <Link key={key} to={`/docs/${key}`} className="card-lak">
              <h3>{name}</h3>
              <p>{desc}</p>
            </Link>
          ))}
        </div>
        <h2>أكثر الأسئلة شيوعًا</h2>
        <ul style={{listStyle: 'none', padding: 0}}>
          {popular.map((q) => (
            <li key={q.id} style={{padding: '0.6rem 0', borderBottom: '1px solid var(--ifm-color-emphasis-200)'}}>
              <LevelBadge level={q.level} /> <Link to={q.path}>{q.question}</Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
