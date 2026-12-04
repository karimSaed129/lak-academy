import React from 'react';
import Content from '@theme-original/DocSidebar/Desktop/Content';
import useBaseUrl from '@docusaurus/useBaseUrl';

// صندوق بحث أعلى القائمة الجانبية (يفتح صفحة البحث الموجودة)
export default function ContentWrapper(props) {
  const searchUrl = useBaseUrl('/search');
  return (
    <>
      <form className="sidebar-search" action={searchUrl} method="get" role="search">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" />
        </svg>
        <input type="search" name="q" placeholder="ابحث عن ما تريد..." aria-label="بحث" />
      </form>
      <Content {...props} />
    </>
  );
}
