// Troca de idioma (PT/EN). A escolha fica salva no navegador.
const CHAVE = 'portfolio:idioma';

const textos = {
  pt: {
    skip: 'Pular para o conteúdo',
    'nav.about': 'Sobre', 'nav.skills': 'Habilidades', 'nav.projects': 'Projetos',
    'nav.education': 'Formação', 'nav.contact': 'Contato',
  },
  en: {
    skip: 'Skip to content',
    'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects',
    'nav.education': 'Education', 'nav.contact': 'Contact',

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

    'skills.title': 'Skills',
    'skills.back': 'Back-end', 'skills.front': 'Front-end', 'skills.other': 'Other languages and tools',

    'projects.title': 'Projects',
    'projects.more': 'See all repositories →',
    'p.code': '🔗 View code on GitHub',
    'p.med': 'Spring Boot API and installable web app (Angular) for caregivers and elderly people to manage medications, doses and stock, with email and mobile notifications, JWT authentication and integration tests.',
    'p.chat': 'Desktop AI chat app with login, saved conversations and a knowledge base the AI consults to answer with more context.',
    'p.cafe': 'Front-end-only system for coffee shops with a full products CRUD: search, filters, validation and data saved in the browser.',
    'p.cafe.alt': 'Products panel of the Coffee Lovers system',
    'p.bsb': 'Academic team project: a citizen participation portal.',
    'p.bakery.title': 'Bakery System',
    'p.bakery.status': '(In development)',
    'p.bakery.alt': 'Layered structure of the bakery system and H2 database configuration',
    'p.bakery': 'Java and Spring Boot REST API to manage a bakery: create, list, update and delete products, plus users and purchases. Organized in layers (controller, service and repository).',
    'p.qf': 'Python terminal virtual assistant: answers 450+ questions, learns new answers and runs voice commands to open websites.',

    'edu.title': '🎓 Academic Background',
    'edu.1.title': 'Systems Development Technician',
    'edu.1.place': 'Senac – Joaquim Loiola Professional Education Center',
    'edu.2.title': 'Software Engineering',
    'edu.2.place': 'Uniceplac – Central Plateau University Center',
    'edu.status': '📚 Currently studying',

    'lang.title': '🌍 Languages',
    'lang.pt': 'Portuguese', 'lang.pt.level': 'Native',
    'lang.en': 'English', 'lang.en.level': 'Basic / Intermediate',

    'contact.title': 'Contact',
    'contact.text': 'Looking for my first opportunity as a developer. Let\u2019s talk?',
  },
};

const titulos = {
  pt: 'Luiz Felipe | Desenvolvedor Full Stack em formação',
  en: 'Luiz Felipe | Full Stack Developer in training',
};

const botao = document.getElementById('lang-btn');

// Guarda o texto original (português) de cada elemento, vindo do próprio HTML.
const elementos = [...document.querySelectorAll('[data-i18n]')];
const imagens = [...document.querySelectorAll('[data-i18n-alt]')];
for (const el of elementos) textos.pt[el.dataset.i18n] ??= el.textContent;
for (const img of imagens) textos.pt[img.dataset.i18nAlt] ??= img.alt;

function aplicar(idioma) {
  const dic = textos[idioma];
  for (const el of elementos) el.textContent = dic[el.dataset.i18n] ?? textos.pt[el.dataset.i18n];
  for (const img of imagens) img.alt = dic[img.dataset.i18nAlt] ?? textos.pt[img.dataset.i18nAlt];

  document.documentElement.lang = idioma === 'en' ? 'en' : 'pt-BR';
  document.title = titulos[idioma];
  botao.textContent = idioma === 'en' ? '🇧🇷 Português' : '🇺🇸 English';
  botao.setAttribute('aria-label', idioma === 'en' ? 'Mudar idioma para português' : 'Switch language to English');
  botao.dataset.idioma = idioma;
  try { localStorage.setItem(CHAVE, idioma); } catch { /* sem armazenamento: tudo bem */ }
}

botao.addEventListener('click', () => aplicar(botao.dataset.idioma === 'en' ? 'pt' : 'en'));

let inicial = 'pt';
try { if (localStorage.getItem(CHAVE) === 'en') inicial = 'en'; } catch { /* ignora */ }
botao.dataset.idioma = 'pt';
if (inicial === 'en') aplicar('en');
