import React, {useEffect, useState} from 'react';
import quizzes from '../data/quizzes.json';
import styles from './Quiz.module.css';

// اختبار سريع يعمل بالكامل في المتصفح. النتيجة تُحفظ في localStorage فقط (لا تُرسل لأي مكان).
export default function Quiz({section}) {
  const questions = quizzes[section] || [];
  const key = `lak-quiz-${section}`;
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setSaved(JSON.parse(raw));
    } catch (e) {}
  }, [key]);

  if (questions.length === 0) {
    return (
      <div className={styles.box}>
        <h3>اختبار سريع</h3>
        <p>الاختبار سيُضاف بعد كتابة أسئلة هذا القسم ومراجعتها. <span className="badge badge--warning">تحتاج مراجعة</span></p>
      </div>
    );
  }

  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const submit = () => {
    setSubmitted(true);
    const result = {score, total: questions.length, date: new Date().toISOString().slice(0, 10)};
    setSaved(result);
    try { window.localStorage.setItem(key, JSON.stringify(result)); } catch (e) {}
  };
  const reset = () => { setAnswers({}); setSubmitted(false); };

  return (
    <div className={styles.box}>
      <h3>اختبار سريع</h3>
      <p className={styles.note}>الأسئلة هنا تحتاج مراجعة من فريق لك. نتيجتك تُحفظ على جهازك فقط.</p>
      {saved && !submitted && (
        <p className={styles.note}>آخر نتيجة لك: {saved.score} من {saved.total} ({saved.date})</p>
      )}
      {questions.map((q, i) => (
        <fieldset key={i} className={styles.q}>
          <legend>{i + 1}. {q.q}</legend>
          {q.options.map((opt, j) => {
            let cls = styles.opt;
            if (submitted && j === q.answer) cls += ' ' + styles.correct;
            else if (submitted && answers[i] === j) cls += ' ' + styles.wrong;
            return (
              <label key={j} className={cls}>
                <input type="radio" name={`${key}-${i}`} disabled={submitted}
                  checked={answers[i] === j}
                  onChange={() => setAnswers({...answers, [i]: j})} />
                {' '}{opt}
              </label>
            );
          })}
        </fieldset>
      ))}
      {!submitted ? (
        <button className="button button--primary" disabled={Object.keys(answers).length < questions.length} onClick={submit}>
          عرض النتيجة
        </button>
      ) : (
        <div>
          <p><strong>نتيجتك: {score} من {questions.length}</strong></p>
          <button className="button button--secondary" onClick={reset}>إعادة الاختبار</button>
        </div>
      )}
    </div>
  );
}
