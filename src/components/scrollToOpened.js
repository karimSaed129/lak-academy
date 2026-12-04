// يمرّر الصفحة بسلاسة لحد المحتوى اللي اتفتح، مع حساب ارتفاع شريط التنقل الثابت
export default function scrollToOpened(el, extra = 12) {
  if (!el || typeof window === 'undefined') return;
  const nav = document.querySelector('.navbar');
  const navH = nav ? nav.getBoundingClientRect().height : 0;
  const top = el.getBoundingClientRect().top + window.scrollY - navH - extra;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth'});
}
