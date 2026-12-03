import React from 'react';
import Content from '@theme-original/DocItem/Content';
import Link from '@docusaurus/Link';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import questions from '@site/src/data/questions.json';
import LevelBadge from '@site/src/components/LevelBadge';

// يضيف علامة المستوى، وقسم «أسئلة ذات صلة»، وزر «هل أفادتك الإجابة؟» لصفحات الأسئلة فقط
export default function ContentWrapper(props) {
  const {frontMatter} = useDoc();
  const {siteConfig} = useDocusaurusContext();
  if (!frontMatter.question) return <Content {...props} />;

  const related = (frontMatter.related || [])
    .map((id) => questions.find((q) => q.id === String(id)))
    .filter(Boolean);
  const repo = siteConfig.customFields.githubRepo;
  const title = encodeURIComponent(`ملاحظة على السؤال ${frontMatter.id}`);
  const body = encodeURIComponent(`السؤال: ${frontMatter.question}\n\nملاحظتي:\n`);
  const issueUrl = `https://github.com/${repo}/issues/new?title=${title}&body=${body}`;

  return (
    <>
      <p><LevelBadge level={frontMatter.level} /> <span style={{opacity: 0.7}}>{frontMatter.section}</span></p>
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
    </>
  );
}
