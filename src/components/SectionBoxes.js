import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import questions from '../data/questions.json';
import groupsBySection from '../data/section-groups';
import LevelBadge from './LevelBadge';

// أيقونات بسيطة بخط واحد، بلون العنصر الحالي
const ICONS = {
  product: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8.2v7.6a2 2 0 0 1-1 1.73l-7 3.9a2 2 0 0 1-2 0l-7-3.9A2 2 0 0 1 3 15.8V8.2a2 2 0 0 1 1-1.73l7-3.9a2 2 0 0 1 2 0l7 3.9A2 2 0 0 1 21 8.2Z" />
      <path d="m3.3 7.3 8.7 4.9 8.7-4.9" />
      <path d="M12 21.2v-9" />
    </svg>
  ),
  orders: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2.8h12a1 1 0 0 1 1 1v16.4a1 1 0 0 1-1.5.87L14 18.9l-3.5 2.17a1 1 0 0 1-1 0L6 18.9l-1 .62V3.8a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 0 18 2.2 2.2 0 0 0 1.6-3.7 2.2 2.2 0 0 1 1.6-3.7H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" />
      <circle cx="8" cy="9" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  dot: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v4.5" />
      <circle cx="12" cy="15.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  ),
};

// عدّاد الأسئلة بصيغة عربية سليمة
function countLabel(n) {
  if (n === 1) return 'سؤال واحد';
  if (n === 2) return 'سؤالان';
  if (n >= 3 && n <= 10) return `${n} أسئلة`;
  return `${n} سؤالًا`;
}

// صناديق القسم: كل صندوق بيتفتح ويوري مقالاته تحته
export default function SectionBoxes({section}) {
  const groups = groupsBySection[section] || [];
  const all = questions.filter((q) => q.sectionKey === section);
  const byId = new Map(all.map((q) => [q.id, q]));

  const boxes = groups.map((g) => ({
    ...g,
    items: g.ids.map((id) => byId.get(String(id))).filter(Boolean),
  }));

  const used = new Set(boxes.flatMap((b) => b.items.map((i) => i.id)));
  const leftovers = all.filter((q) => !used.has(q.id));

  const [openKey, setOpenKey] = useState(null);
  const open = boxes.find((b) => b.key === openKey) || null;

  if (boxes.length === 0) return null;

  return (
    <div className="section-boxes-wrap">
      <div className="section-boxes">
        {boxes.map((box) => {
          const isOpen = box.key === openKey;
          return (
            <button
              key={box.key}
              type="button"
              className={'section-box' + (isOpen ? ' section-box--open' : '')}
              aria-expanded={isOpen}
              aria-controls={`section-panel-${section}-${box.key}`}
              onClick={() => setOpenKey(isOpen ? null : box.key)}
            >
              <span className="section-box__icon">{ICONS[box.icon] || ICONS.dot}</span>
              <span className="section-box__title">{box.title}</span>
              <span className="section-box__desc">{box.desc}</span>
              <span className="section-box__meta">
                <span>{countLabel(box.items.length)}</span>
                <span className="section-box__chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {open && (
        <section
          id={`section-panel-${section}-${open.key}`}
          className="section-panel"
          aria-label={open.title}
        >
          <div className="section-panel__head">
            <span className="section-panel__title">{open.title}</span>
            <button type="button" className="section-panel__close" onClick={() => setOpenKey(null)} aria-label="إغلاق">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <ul className="section-panel__list">
            {open.items.map((q) => (
              <li key={q.id}>
                <Link className="section-panel__link" to={q.path}>
                  <LevelBadge level={q.level} />
                  <span className="section-panel__q">{q.question}</span>
                  {q.review && <span className="badge badge--warning">تحتاج مراجعة</span>}
                  <span className="section-panel__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 6l-6 6 6 6" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {leftovers.length > 0 && (
        <div className="section-extra">
          <h3>أسئلة أخرى في القسم</h3>
          <ul>
            {leftovers.map((q) => (
              <li key={q.id}>
                <LevelBadge level={q.level} /> <Link to={q.path}>{q.question}</Link>
                {q.review && <span className="badge badge--warning" style={{marginInlineStart: '0.5rem'}}>تحتاج مراجعة</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
