import React, {useEffect, useRef, useState} from 'react';
import scrollToOpened from './scrollToOpened';
import Link from '@docusaurus/Link';
import questions from '../data/questions.json';
import groupsBySection from '../data/section-groups';
import LevelBadge from './LevelBadge';
import QuestionList from './QuestionList';

// أيقونات بسيطة بخط واحد، بلون العنصر الحالي
const svg = (children) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS = {
  start: svg(<><path d="M6 21V3.8" /><path d="M6 4.5h12.2l-2.4 3.9 2.4 3.9H6" /></>),
  gauge: svg(<><path d="M4.2 18.5a9 9 0 1 1 15.6 0" /><path d="M12 14.5 15.8 10" /><circle cx="12" cy="15" r="1.4" /></>),
  product: svg(<><path d="M21 8.2v7.6a2 2 0 0 1-1 1.73l-7 3.9a2 2 0 0 1-2 0l-7-3.9A2 2 0 0 1 3 15.8V8.2a2 2 0 0 1 1-1.73l7-3.9a2 2 0 0 1 2 0l7 3.9A2 2 0 0 1 21 8.2Z" /><path d="m3.3 7.3 8.7 4.9 8.7-4.9" /><path d="M12 21.2v-9" /></>),
  orders: svg(<><path d="M6 2.8h12a1 1 0 0 1 1 1v16.4a1 1 0 0 1-1.5.87L14 18.9l-3.5 2.17a1 1 0 0 1-1 0L6 18.9l-1 .62V3.8a1 1 0 0 1 1-1Z" /><path d="M9 8h6" /><path d="M9 12h6" /></>),
  design: svg(<><path d="M12 3a9 9 0 1 0 0 18 2.2 2.2 0 0 0 1.6-3.7 2.2 2.2 0 0 1 1.6-3.7H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" /><circle cx="8" cy="9" r="1.1" fill="currentColor" stroke="none" /><circle cx="12" cy="7" r="1.1" fill="currentColor" stroke="none" /><circle cx="16" cy="9.5" r="1.1" fill="currentColor" stroke="none" /></>),
  ticket: svg(<><path d="M3 9.2V6.6A1.6 1.6 0 0 1 4.6 5h14.8A1.6 1.6 0 0 1 21 6.6v2.6a2.9 2.9 0 0 0 0 5.6v2.6a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 17.4v-2.6a2.9 2.9 0 0 0 0-5.6Z" /><path d="M9.5 5v14" strokeDasharray="2 2.4" /></>),
  cart: svg(<><path d="M2.8 4.2h2.3l2.4 9.9a1.6 1.6 0 0 0 1.55 1.2h7.4a1.6 1.6 0 0 0 1.55-1.2L20 7.2H6" /><circle cx="9.4" cy="19" r="1.35" /><circle cx="17" cy="19" r="1.35" /></>),
  plan: svg(<><path d="M12 3.2 3 8l9 4.8L21 8l-9-4.8Z" /><path d="m3 12.4 9 4.8 9-4.8" /><path d="m3 16.6 9 4.8 9-4.8" /></>),
  wallet: svg(<><path d="M3.2 8.6A2.6 2.6 0 0 1 5.8 6h12.4a2 2 0 0 1 2 2v9.2a2 2 0 0 1-2 2H5.8a2.6 2.6 0 0 1-2.6-2.6V8.6Z" /><path d="M3.2 9.4h13" /><circle cx="16.6" cy="13.4" r="1.1" fill="currentColor" stroke="none" /></>),
  sparkle: svg(<><path d="M12 3.4l1.85 4.95 4.95 1.85-4.95 1.85L12 17l-1.85-4.95L5.2 10.2l4.95-1.85L12 3.4Z" /><path d="M18.6 16.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7.7-1.9Z" /></>),
  chart: svg(<><path d="M3.4 20.2h17.2" /><path d="M7 20.2v-6.4" /><path d="M12 20.2V5.6" /><path d="M17 20.2v-9.6" /></>),
  globe: svg(<><circle cx="12" cy="12" r="8.6" /><path d="M3.6 9.2h16.8" /><path d="M3.6 14.8h16.8" /><path d="M12 3.4c2.3 2.4 3.4 5.4 3.4 8.6s-1.1 6.2-3.4 8.6c-2.3-2.4-3.4-5.4-3.4-8.6S9.7 5.8 12 3.4Z" /></>),
  card: svg(<><path d="M3 7.6A2.6 2.6 0 0 1 5.6 5h12.8A2.6 2.6 0 0 1 21 7.6v8.8A2.6 2.6 0 0 1 18.4 19H5.6A2.6 2.6 0 0 1 3 16.4V7.6Z" /><path d="M3 10.2h18" /><path d="M6.6 14.6h3.2" /></>),
  truck: svg(<><path d="M2.8 6.6h10.4v9.2H2.8z" /><path d="M13.2 9.6h3.4l3.4 3.2v3H13.2" /><circle cx="7" cy="18" r="1.5" /><circle cx="16.6" cy="18" r="1.5" /></>),
  dot: svg(<><circle cx="12" cy="12" r="8.5" /><path d="M12 8v4.5" /><circle cx="12" cy="15.8" r="0.6" fill="currentColor" stroke="none" /></>),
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
  const panelRef = useRef(null);
  useEffect(() => {
    if (!openKey) return undefined;
    const t = setTimeout(() => scrollToOpened(panelRef.current), 30);
    return () => clearTimeout(t);
  }, [openKey]);

  // قسم لسه مالوش صناديق: نرجّع قايمة الأسئلة العادية
  if (boxes.length === 0) return <QuestionList section={section} />;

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
          ref={panelRef}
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
          <ol className="section-panel__list">
            {open.items.map((q, i) => (
              <li key={q.id}>
                <Link className="section-panel__link" to={q.path}>
                  <span className="section-panel__num" aria-hidden="true">{i + 1}</span>
                  <span className="section-panel__body">
                    <span className="section-panel__q">{q.question}</span>
                    {q.excerpt && <span className="section-panel__excerpt">{q.excerpt}</span>}
                    <span className="section-panel__tags">
                      <LevelBadge level={q.level} />
                      {q.review && <span className="badge badge--warning">تحتاج مراجعة</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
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
