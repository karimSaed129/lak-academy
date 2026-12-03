import React from 'react';

// علامة ملونة للمستوى: مبتدئ (أخضر) / متقدم (بنفسجي)
export default function LevelBadge({level}) {
  const cls = level === 'متقدم' ? 'badge badge--primary' : 'badge badge--success';
  return <span className={cls}>{level}</span>;
}
