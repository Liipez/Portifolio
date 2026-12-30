// Troca de idioma (PT/EN), menu com seção ativa e foto opcional.
const CHAVE = 'portfolio:idioma';

const textos = {
  pt: {},
  en: {
    skip: 'Skip to content',
    'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects',
    'nav.education': 'Education', 'nav.contact': 'Contact',

    'hero.badge': 'Looking for my first opportunity',
    'hero.hello': "Hi, I'm",
    'hero.subtitle': 'Software Engineering Student | Full Stack Developer',
    'hero.summary': 'Software Engineering student focused on Java and Spring Boot, looking for my first opportunity in tech.',
    'hero.cta': 'View projects',
    'hero.email': 'Email',

    'about.title': 'About me',
    'about.p1': '💻 Software Engineering student and aspiring Full Stack Developer, looking for my first opportunity in tech. I am currently studying Java with Object-Oriented Programming (OOP) and the Spring ecosystem, focused on Spring Boot to build robust backend applications.',
    'about.p2': '🚀 I have hands-on experience building backend systems with Java and Spring Boot, using databases such as MySQL and H2 for testing. I also know Python, C#, HTML, CSS and JavaScript, broadening my view as a growing full stack developer.',
    'about.p3': '🔎 I am constantly improving my knowledge of programming logic, algorithms, Git, GitHub and good development practices.',
    'about.p4': '🎯 My goal is to land my first developer role and keep growing in software.',
    'facts.focus': 'Focus', 'facts.focus.v': 'Java and Spring Boot',
    'facts.study': 'Studying', 'facts.study.v': 'Software Engineering',
    'facts.langs': 'Languages', 'facts.langs.v': 'Portuguese, English and Spanish',
    'facts.where': 'Location', 'facts.where.v': 'Brazil',

    'skills.title': 'Skills',
    'skills.back': 'Back-end', 'skills.front': 'Front-end', 'skills.other': 'Other languages and tools',

    'projects.title': 'Projects',
    'projects.more': 'See all repositories →',
    'p.code': '🔗 View code on GitHub',
    'p.med': 'Spring Boot API and installable web app (Angular) for caregivers and elderly people to manage medications, doses and stock, with email and mobile notifications, JWT authentication and integration tests.',
    'p.chat': 'Desktop AI chat app with login, saved conversations and a knowledge base the AI consults to answer with more context.',
    'p.bsb': 'Academic team project: a citizen participation portal.',

    'edu.title': 'Education and languages',
    'edu.sub': '🎓 Academic Background',
    'edu.1.title': 'Systems Development Technician',
    'edu.1.place': 'Senac – Joaquim Loiola Professional Education Center',
    'edu.2.title': 'Software Engineering',
    'edu.2.place': 'Uniceplac – Central Plateau University Center',
    'edu.done': '✅ Completed',
    'edu.status': '📚 Currently studying',

    'lang.title': '🌍 Languages',
    'lang.pt': 'Portuguese', 'lang.pt.level': 'Native',
    'lang.en': 'English', 'lang.en.level': 'Basic / Intermediate',
    'lang.es': 'Spanish', 'lang.es.level': 'Basic',

    'contact.title': 'Contact',
    'contact.text': 'Looking for my first opportunity as a developer. Let\u2019s talk?',
  },
};

const titulos = {
  pt: 'Luiz Felipe | Desenvolvedor Full Stack em formação',
  en: 'Luiz Felipe | Full Stack Developer in training',
};

const botao = document.getElementById('lang-btn');
const elementos = [...document.querySelectorAll('[data-i18n]')];

// O texto original (português) vem do próprio HTML.
for (const el of elementos) textos.pt[el.dataset.i18n] ??= el.textContent;

function aplicar(idioma) {
  const dic = textos[idioma];
  for (const el of elementos) el.textContent = dic[el.dataset.i18n] ?? textos.pt[el.dataset.i18n];

  document.documentElement.lang = idioma === 'en' ? 'en' : 'pt-BR';
  document.title = titulos[idioma];
  botao.innerHTML = idioma === 'en' ? '<b>PT</b> Português' : '<b>EN</b> English';
  botao.setAttribute('aria-label', idioma === 'en' ? 'Mudar idioma para português' : 'Switch language to English');
  botao.dataset.idioma = idioma;
  try { localStorage.setItem(CHAVE, idioma); } catch { /* sem armazenamento: tudo bem */ }
}

botao.addEventListener('click', () => aplicar(botao.dataset.idioma === 'en' ? 'pt' : 'en'));

botao.dataset.idioma = 'pt';
try { if (localStorage.getItem(CHAVE) === 'en') aplicar('en'); } catch { /* ignora */ }

// Destaca no menu a seção que está na tela.
const links = [...document.querySelectorAll('#menu a')];
const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      for (const a of links) {
        if (a.getAttribute('href') === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((s) => observador.observe(s));
}

// Foto opcional: se existir assets/foto.jpg, ela aparece no lugar das iniciais.
const foto = document.getElementById('foto');
const teste = new Image();
teste.onload = () => { foto.src = teste.src; foto.hidden = false; foto.closest('.avatar').classList.add('com-foto'); };
teste.src = 'assets/foto.jpg';
