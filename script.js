const root = document.documentElement;
const metaDescription = document.querySelector('meta[name="description"]');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const langButton = document.getElementById("lang-toggle");
const themeButton = document.getElementById("theme-toggle");

const read = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, value); } catch {}
};

// English lives in the HTML (SEO + no-JS fallback); capture it as the "en" dictionary.
const pageName = root.dataset.page;
const titleKey = pageName ? `${pageName}Title` : "title";
const descKey = pageName ? `${pageName}Description` : "description";
const en = { [titleKey]: document.title, [descKey]: metaDescription.content };
const nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach((el) => { en[el.dataset.i18n] ??= el.textContent; });
const ariaNodes = document.querySelectorAll("[data-i18n-aria]");
ariaNodes.forEach((el) => { en[el.dataset.i18nAria] ??= el.ariaLabel; });
Object.assign(en, {
  toLight: "Switch to light theme",
  toDark: "Switch to dark theme",
  toLang: "Mudar para português",
});

const ptBR = {
  title: "Otávio Augusto — Desenvolvedor Full Stack",
  description: "Portfólio de Otávio Augusto, desenvolvedor full stack (React e TypeScript) que cria produtos web acessíveis e de alta performance desde 2021.",
  aboutTitle: "Sobre — Otávio Augusto",
  aboutDescription: "Desenvolvedor full stack de Muzambinho, Brasil. Criando para a web desde 2021 com React e TypeScript: arquitetura de componentes, acessibilidade e performance.",
  ctaAbout: "Sobre mim",
  aStory: "Minha história",
  s1: "Crio para a web desde 2021. Comecei como freelancer, cresci passando por TI, automação e sistemas acadêmicos e cheguei a times de produto. Hoje sou Full Stack Engineer na HVAR, atuando no HVAR Connect, a plataforma interna da empresa.",
  s2: "Me importo com componentes que duram: padrões de composição, design atômico e TypeScript mantêm interfaces grandes sustentáveis, enquanto acessibilidade, SEO e performance as mantêm utilizáveis. Gosto de transformar processos manuais em software, de um leitor de currículos com IA a demonstrativos de pagamento automatizados.",
  aGlance: "Em resumo",
  gRole: "Cargo",
  gRoleV: "Full Stack Engineer na HVAR",
  gFocus: "Foco",
  gFocusV: "React e TypeScript, arquitetura de componentes, performance",
  gBase: "Mora em",
  gBaseV: "Muzambinho, MG, Brasil",
  gLang: "Idiomas",
  gLangV: "Português (nativo), inglês e espanhol (profissional)",
  aDo: "O que eu faço",
  do1h: "Front-end e arquitetura de componentes",
  do1: "Interfaces acessíveis e responsivas com React, TypeScript, Sass e Tailwind, estruturadas com padrões de composição e design atômico.",
  do2h: "Full stack e recursos com IA",
  do2: "Funcionalidades de ponta a ponta, incluindo áreas com controle de acesso, automação de documentos e extração de dados de currículos com IA.",
  do3h: "Pequenas ferramentas",
  do3: "Um framework CSS, um pacote npm, uma CLI e uma biblioteca de componentes, feitos para facilitar o trabalho em torno das interfaces.",
  aTools: "Ferramentas que uso",
  aTalk: "Vamos conversar",
  talk: "Aberto a novas conexões e colaborações: para trabalho, um projeto ou só para dizer oi.",
  workTitle: "Todos os projetos — Otávio Augusto",
  workDescription: "Um olhar mais de perto em cada projeto de Otávio Augusto: o que é, com o que foi feito e onde encontrar.",
  back: "← Voltar para o início",
  wEyebrow: "Trabalhos",
  wTitle: "Todos os projetos",
  wLead: "Um olhar mais de perto em cada projeto: o que é, com o que foi feito e onde encontrar.",
  k1: "Framework CSS",
  k2: "Pacote npm",
  k3: "Ferramenta CLI",
  k4: "Biblioteca de componentes",
  k5: "App web",
  k6: "Site institucional",
  built: "Feito com",
  hl: "Destaques",
  y1: "Classes utilitárias no estilo Tailwind",
  y2: "Semântica e acessibilidade no estilo Pico",
  y3: "Guiado por variáveis CSS",
  r1: "Helpers de Intersection Observer",
  r2: "Helpers de Mutation Observer",
  r3: "Lazy loading para conteúdo dinâmico",
  r4: "Publicado no npm",
  c1: "CLI interativa",
  c2: "Cria boilerplates front-end limpos",
  c3: "Arquitetura Sass 7-em-1",
  e1: "Componentes simples e sem estilo",
  e2: "Construídos com o padrão de composição",
  w1: "Componentes shadcn/ui e estilo com Tailwind",
  w2: "Formulários com react-hook-form e zod",
  w3: "Estado com zustand",
  n1: "Layout responsivo",
  n2: "Apenas HTML e Sass",
  n3: "Sem JavaScript",
  ariaProfiles: "Perfis",
  ariaProjects: "Projetos",
  ariaDetails: "Detalhes dos projetos",
  more: "Mais trabalhos",
  d7: "Um jogo de adivinhar palavras em português inspirado no Termo, com modos de vários tabuleiros e temas claro, escuro e de alto contraste.",
  d8: "Um rastreador de animes feito com Next.js.",
  d9: "Experimentos com Web Components nativos.",
  all: "Ver todos os repositórios no GitHub ↗︎",
  eyebrow: "Olá, eu sou",
  lead: "Desenvolvedor full stack com React e TypeScript. Construo interfaces acessíveis e de alta performance, além do back-end e das ferramentas por trás delas.",
  cta: "Ver meus trabalhos",
  work: "Trabalhos selecionados",
  d1: "Um framework CSS que une as classes utilitárias do TailwindCSS com a semântica e a acessibilidade do PicoCSS, guiado por variáveis CSS.",
  d2: "Helpers de Intersection e Mutation Observer para conteúdo dinâmico e lazy loading. Publicado no npm.",
  d3: "CLI interativa que cria boilerplates front-end limpos, incluindo uma arquitetura Sass 7-em-1.",
  d4: "Uma biblioteca de componentes React simples e sem estilo, construídos com o padrão de composição.",
  d5: "Um app web React usando shadcn/ui, Tailwind, react-hook-form, zod e zustand.",
  d6: "Um site de marketing responsivo feito apenas com HTML e Sass, sem JavaScript.",
  demo: "Demonstração",
  code: "Código",
  of: "de",
  for: "de",
  pkg: "pacote",
  toLight: "Mudar para o tema claro",
  toDark: "Mudar para o tema escuro",
  toLang: "Switch to English",
};

const dictionaries = { en, "pt-BR": ptBR };
const otherLang = { en: "pt-BR", "pt-BR": "en" };
const langBadge = { en: "PT", "pt-BR": "EN" };

let lang = read("lang");
if (!(lang in dictionaries)) {
  lang = navigator.language?.toLowerCase().startsWith("pt") ? "pt-BR" : "en";
}

const getTheme = () => root.dataset.theme;

function renderTheme() {
  const theme = getTheme();
  const t = dictionaries[lang];
  themeButton.setAttribute("aria-label", theme === "dark" ? t.toLight : t.toDark);
  metaTheme.content = getComputedStyle(root).getPropertyValue("--bg").trim();
}

function renderLang() {
  const t = dictionaries[lang];
  root.lang = lang;
  document.title = t[titleKey];
  metaDescription.content = t[descKey];
  nodes.forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  ariaNodes.forEach((el) => { el.ariaLabel = t[el.dataset.i18nAria]; });
  langButton.textContent = langBadge[lang];
  langButton.lang = otherLang[lang];
  langButton.setAttribute("aria-label", t.toLang);
  renderTheme();
}

langButton.addEventListener("click", () => {
  lang = otherLang[lang];
  write("lang", lang);
  renderLang();
});

themeButton.addEventListener("click", () => {
  root.dataset.theme = getTheme() === "dark" ? "light" : "dark";
  write("theme", getTheme());
  renderTheme();
});

matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  if (read("theme")) return;
  root.dataset.theme = e.matches ? "light" : "dark";
  renderTheme();
});

renderLang();

const page = document.querySelector(".pf");
page.addEventListener("pointermove", (e) => {
  const r = page.getBoundingClientRect();
  page.style.setProperty("--mx", `${e.clientX - r.left}px`);
  page.style.setProperty("--my", `${e.clientY - r.top}px`);
});
page.addEventListener("pointerleave", () => {
  page.style.setProperty("--mx", "-999px");
  page.style.setProperty("--my", "-999px");
});
