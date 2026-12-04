import React, {useEffect, useRef, useState} from 'react';
import scrollToOpened from './scrollToOpened';
import Link from '@docusaurus/Link';
import questions from '../data/questions.json';
import groupsBySection from '../data/section-groups';
import SECTIONS from '../data/sections';
import LevelBadge from './LevelBadge';

const TABS = [
  ['all', 'كل الأسئلة', 'M4 6h16M4 12h16M4 18h10'],
  ['مبتدئ', 'للمبتدئين', 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3z'],
  ['متقدم', 'للمتقدمين', 'M13 2 4 14h7l-1 8 9-12h-7l1-8z'],
];

const Icon = ({d}) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function ArticleLink({q}) {
  return (
    <li>
      <Link to={q.path} className="hc-link">
        <span>{q.question}</span>
        {q.review && <span className="badge badge--warning">تحتاج مراجعة</span>}
      </Link>
    </li>
  );
}

// الرئيسية بنفس فكرة مركز المساعدة: تبويبات + أقسام قابلة للفتح، وتحت كل قسم مجموعاته ومقالاته
export default function HelpHome() {
  const [tab, setTab] = useState('all');
  const [open, setOpen] = useState(() => new Set(['home']));

  const sectionRefs = useRef({});
  const [justOpened, setJustOpened] = useState(null);
  const toggle = (key) => {
    const next = new Set(open);
    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
      setJustOpened({key, n: Date.now()});
    }
    setOpen(next);
  };
  useEffect(() => {
    if (!justOpened) return undefined;
    const t = setTimeout(() => scrollToOpened(sectionRefs.current[justOpened.key]), 30);
    return () => clearTimeout(t);
  }, [justOpened]);

  const sections = SECTIONS.map(([key, name, desc]) => {
    const all = questions.filter((q) => q.sectionKey === key && (tab === 'all' || q.level === tab));
    const byId = new Map(all.map((q) => [q.id, q]));
    const groups = (groupsBySection[key] || [])
      .map((g) => ({key: g.key, title: g.title, items: g.ids.map((id) => byId.get(String(id))).filter(Boolean)}))
      .filter((g) => g.items.length > 0);
    const used = new Set(groups.flatMap((g) => g.items.map((i) => i.id)));
    const rest = all.filter((q) => !used.has(q.id));
    return {key, name, desc, count: all.length, groups, rest};
  }).filter((s) => s.count > 0);

  return (
    <div className="hc">
      <div className="hc-tabs" role="tablist" aria-label="تصفية الأسئلة">
        {TABS.map(([key, label, icon]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key}
            className={'hc-tab' + (tab === key ? ' hc-tab--active' : '')} onClick={() => setTab(key)}>
            <Icon d={icon} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="hc-tree">
        {sections.length === 0 && <p className="hc-empty">لا توجد أسئلة بهذا المستوى بعد.</p>}
        {sections.map((s) => {
          const isOpen = open.has(s.key);
          return (
            <section key={s.key} ref={(el) => { sectionRefs.current[s.key] = el; }} className={'hc-section' + (isOpen ? ' hc-section--open' : '')}>
              <button type="button" className="hc-section__head" aria-expanded={isOpen}
                aria-controls={`hc-panel-${s.key}`} onClick={() => toggle(s.key)}>
                <span className="hc-section__text">
                  <span className="hc-section__title">{s.name}</span>
                  <span className="hc-section__desc">{s.desc}</span>
                </span>
                <span className="hc-section__count">{s.count}</span>
                <span className="hc-toggle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M5 12h14" />
                    {!isOpen && <path d="M12 5v14" />}
                  </svg>
                </span>
              </button>
              {isOpen && (
                <div id={`hc-panel-${s.key}`} className="hc-section__body">
                  {s.groups.map((g) => (
                    <div key={g.key} className="hc-group">
                      <div className="hc-group__title">{g.title}</div>
                      <ul>{g.items.map((q) => <ArticleLink key={q.id} q={q} />)}</ul>
                    </div>
                  ))}
                  {s.rest.length > 0 && (
                    <div className="hc-group">
                      {s.groups.length > 0 && <div className="hc-group__title">أسئلة أخرى</div>}
                      <ul>{s.rest.map((q) => <ArticleLink key={q.id} q={q} />)}</ul>
                    </div>
                  )}
                  <Link to={`/docs/${s.key}`} className="hc-all">
                    كل أسئلة «{s.name}»
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 6l-6 6 6 6" /></svg>
                  </Link>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
