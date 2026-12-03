import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import questions from '../data/questions.json';
import LevelBadge from './LevelBadge';

// قائمة أسئلة قسم مع فلتر حسب المستوى
export default function QuestionList({section}) {
  const [level, setLevel] = useState('الكل');
  const items = questions.filter((q) => q.sectionKey === section && (level === 'الكل' || q.level === level));
  return (
    <div>
      <div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap'}}>
        {['الكل', 'مبتدئ', 'متقدم'].map((l) => (
          <button key={l} onClick={() => setLevel(l)}
            className={'button button--sm ' + (level === l ? 'button--primary' : 'button--outline button--primary')}>
            {l}
          </button>
        ))}
      </div>
      {items.length === 0 && <p>لا توجد أسئلة بهذا المستوى بعد.</p>}
      <ul style={{listStyle: 'none', padding: 0}}>
        {items.map((q) => (
          <li key={q.id} style={{padding: '0.6rem 0', borderBottom: '1px solid var(--ifm-color-emphasis-200)'}}>
            <LevelBadge level={q.level} />{' '}
            <Link to={q.path}>{q.question}</Link>
            {q.review && <span className="badge badge--warning" style={{marginInlineStart: '0.5rem'}}>تحتاج مراجعة</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
