import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import HelpHome from '../components/HelpHome';

export default function Home() {
  const searchUrl = useBaseUrl('/search');
  return (
    <Layout title="أكاديمية لك" description="سؤال وجواب لكل تفصيلة في منصة لك">
      <main className="container hc-page">
        <header className="hero-lak">
          <h1>كيف نقدر نساعدك النهارده؟</h1>
          <p>سؤال وجواب لكل تفصيلة في منصة لك، للتجار الجدد والمتقدمين</p>
          <form className="search-big" action={searchUrl} method="get" role="search">
            <svg className="search-big__icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" />
            </svg>
            <input type="search" name="q" placeholder="ابحث عن سؤال، مثلاً: عدد الزيارات" aria-label="بحث" />
            <button type="submit">بحث</button>
          </form>
        </header>
        <HelpHome />
      </main>
    </Layout>
  );
}
