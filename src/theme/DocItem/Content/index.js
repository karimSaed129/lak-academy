import React from 'react';
import Content from '@theme-original/DocItem/Content';
import Link from '@docusaurus/Link';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import questions from '@site/src/data/questions.json';
import LevelBadge from '@site/src/components/LevelBadge';
import SECTIONS from '@site/src/data/sections';

// يضيف علامة المستوى، وقسم «أسئلة ذات صلة»، وزر «هل أفادتك الإجابة؟» لصفحات الأسئلة فقط
export default function ContentWrapper(props) {
  const {frontMatter, metadata} = useDoc();
  const {siteConfig} = useDocusaurusContext();

  // صفحة قسم: بطاقة عنوان بنفس شكل مركز المساعدة (قسم، العنوان، الوصف، عدد الأسئلة)
  if (!frontMatter.question) {
    const key = metadata.permalink.replace(/\/$/, '').split('/').pop();
    const sec = SECTIONS.find((s) => s[0] === key);
    const count = questions.filter((q) => q.sectionKey === key).length;
    return (
      <div className="lak-section-page">
        {sec && (
          <header className="lak-section-head">
            <span className="lak-section-head__label">قسم</span>
            <h1>{sec[1]}</h1>
            <p>{sec[2]}</p>
            <span className="lak-section-head__count">{count} {count === 1 ? 'سؤال' : count === 2 ? 'سؤالان' : count <= 10 ? 'أسئلة' : 'سؤالًا'}</span>
          </header>
        )}
        <Content {...props} />
      </div>
    );
  }

  const related = (frontMatter.related || [])
    .map((id) => questions.find((q) => q.id === String(id)))
    .filter(Boolean);
  const repo = siteConfig.customFields.githubRepo;
  const title = encodeURIComponent(`ملاحظة على السؤال ${frontMatter.id}`);
  const body = encodeURIComponent(`السؤال: ${frontMatter.question}\n\nملاحظتي:\n`);
  const issueUrl = `https://github.com/${repo}/issues/new?title=${title}&body=${body}`;

  return (
    <div className="lak-doc-card">
      <p className="lak-doc-meta"><LevelBadge level={frontMatter.level} /> <span>{frontMatter.section}</span></p>
      <Content {...props} />
      {related.length > 0 && (
        <>
          <h2>أسئلة ذات صلة</h2>
          <ul>
            {related.map((q) => (
              <li key={q.id}><Link to={q.path}>{q.question}</Link></li>
            ))}
          </ul>
        </>
      )}
      <div style={{margin: '2rem 0'}}>
        <strong>هل أفادتك الإجابة؟</strong>{' '}
        <a className="button button--outline button--primary button--sm" href={issueUrl} target="_blank" rel="noopener noreferrer">
          أرسل ملاحظتك على GitHub
        </a>
      </div>
    </div>
  );
}
