
(function(){
  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);
  document.querySelectorAll('[data-role=theme-toggle]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const t = (document.documentElement.classList.contains('light')) ? 'dark' : 'light';
      setTheme(t);
    });
  });
  function setTheme(t){
    document.documentElement.classList.toggle('light', t==='light');
    document.body.classList.toggle('light', t==='light');
    localStorage.setItem('theme', t);
  }
  // Simple i18n
  const lang = localStorage.getItem('lang') || 'ru';
  setLang(lang);
  document.querySelectorAll('[data-role=lang-toggle]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const l = (localStorage.getItem('lang') === 'ru') ? 'en' : 'ru';
      setLang(l);
    });
  });
  function setLang(l){
    localStorage.setItem('lang', l);
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      el.textContent = dict[l][key] || el.textContent;
    });
    document.documentElement.setAttribute('lang', l);
  }
  window.dict = {
    ru: {
      brand: "Портфолио системного аналитика",
      hero_title: "Юлия Березовская — системный аналитик",
      hero_sub: "Готова к роли Junior/Junior+ System Analyst. Делаю требования понятными, процессы — прозрачными, решения — измеримыми.",
      cta_resume: "Скачать резюме (PDF)",
      cta_email: "Написать",
      sec_projects: "Ключевые кейсы",
      sec_skills: "Навыки и инструменты",
      sec_artifacts: "Артефакты",
      sec_contacts: "Контакты",
      kpi1: "проектов",
      kpi2: "BPMN/диаграмм",
      kpi3: "BRD/SRS",
      skills_note: "Отмечено то, что пригодится на старте в роли системного аналитика.",
      artifacts_note: "Набор шаблонов и реальных артефактов из учебных и pet-проектов.",
      contact_note: "Открыта к стажировке и junior-ролям. Новосибирск / удалённо."
    },
    en: {
      brand: "System Analyst Portfolio",
      hero_title: "Julia Berezovskaya — System Analyst",
      hero_sub: "Open to Junior/Junior+ SA roles. I make requirements clear, processes transparent, and solutions measurable.",
      cta_resume: "Download CV (PDF)",
      cta_email: "Email me",
      sec_projects: "Key Case Studies",
      sec_skills: "Skills & Tools",
      sec_artifacts: "Artifacts",
      sec_contacts: "Contacts",
      kpi1: "projects",
      kpi2: "BPMN/diagrams",
      kpi3: "BRD/SRS",
      skills_note: "Focused on what matters for a System Analyst role.",
      artifacts_note: "Templates and real artifacts from study and pet projects.",
      contact_note: "Open to internships and junior roles. Novosibirsk / remote."
    }
  };
})();
