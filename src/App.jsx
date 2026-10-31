import { useState } from 'react';
import photo from './assets/lais.png';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Calculator, Check,
  Code2, ExternalLink, Globe2, HeartHandshake, Languages,
  Menu, Network, ShieldCheck, Sparkles, Stethoscope, Workflow, X
} from 'lucide-react';

const links = {
  github: 'https://github.com/amorimlais',
  linkedin: 'https://www.linkedin.com/in/lais-amorim-6a350a303',
  veritas: 'https://front-veritas-ai.vercel.app/',
  acolher: 'https://acao-acolher.netlify.app/',
  tesla: 'https://github.com/amorimlais/site-replica-tesla',
  calculadora: 'https://github.com/amorimlais/calculadora-homem-aranha',
  odonto: 'https://github.com/amorimlais/odonto-forense-front'
};

const copy = {
  pt: {
    nav: ['Sobre', 'Projetos', 'Conhecimentos', 'Contato'],
    eyebrow: 'DESENVOLVIMENTO DE SISTEMAS · INTELIGÊNCIA ARTIFICIAL',
    headline: <>Construindo soluções tecnológicas<br/><span className="gradient-text">com IA, desenvolvimento e inovação.</span></>,
    intro: 'Sou Laís, desenvolvedora de sistemas interessada em IA aplicada, automação e produtos digitais que resolvem problemas reais.',
    work: 'Explorar projetos', contact: 'Vamos conversar',
    note: 'Em constante aprendizado, com foco em construir e evoluir.',
    aboutLabel: 'UM POUCO SOBRE MIM',
    aboutTitle: 'Tecnologia com propósito. Aprendizado na prática.',
    aboutText: 'Minha trajetória combina desenvolvimento de sistemas, participação em projetos de inovação e interesse crescente por Inteligência Artificial. Gosto de entender o problema antes de pensar na solução — e de transformar ideias em experiências digitais claras e úteis.',
    aboutText2: 'Estou aprofundando meus conhecimentos em IA aplicada e agentes inteligentes, conectando essa aprendizagem à minha base em desenvolvimento web e à experiência de construir soluções para necessidades concretas.',
    facts: [
      ['Formação', 'Análise e Desenvolvimento de Sistemas'],
      ['Foco atual', 'IA aplicada, agentes e automação'],
      ['Abordagem', 'Aprender, prototipar e iterar']
    ],
    projectsLabel: 'TRABALHOS SELECIONADOS',
    projectsTitle: 'Projetos e experiências',
    projectsIntro: 'Projetos que mostram como exploro problemas, construo soluções e aprendo ao longo do processo.',
    projects: [
      { id: 'veritas', n: '01', title: 'VeritasAI', type: 'IA · Análise de informação', desc: 'Proposta de plataforma para apoiar a identificação de notícias falsas e a análise de confiabilidade de informações.', detail: 'O projeto explora como técnicas de análise textual e classificação podem apoiar a avaliação de conteúdos. No estudo de caso, quero documentar o problema, as decisões de produto, o que foi implementado e o que ainda precisa ser validado.', tags: ['Inteligência Artificial', 'Análise textual', 'Produto digital'], icon: 'shield' , status: 'Projeto de plataforma'},
      { id: 'robot', n: '02', title: 'Robótica e interação inteligente', type: 'Robótica · Inovação', desc: 'Participação em hackathon com ideação, configuração e programação de um robô humanoide NAO para uma proposta educacional.', detail: 'A experiência envolveu pensar em uma aplicação de robótica para um desafio do contexto escolar. Uma linha explorada foi um assistente interativo para crianças, com atenção ao papel da tecnologia no ambiente educacional.', tags: ['Robótica', 'Prototipação', 'Trabalho em equipe'], icon: 'robot', status: 'Hackathon · Rec’n’Play'},
      { id: 'systems', n: '03', title: 'Sistema de gestão de processos', type: 'Desenvolvimento web · Sistemas', desc: 'Desenvolvimento de protótipos e interfaces para apoiar o registro e acompanhamento de processos administrativos.', detail: 'A experiência incluiu organização de requisitos, construção de telas, formulários, modais e fluxos de navegação. O projeto parte de necessidades operacionais reais; por confidencialidade, detalhes internos e dados institucionais não são publicados.', tags: ['HTML', 'CSS', 'JavaScript', 'React — em evolução'], icon: 'code', status: 'Experiência prática'},
      { id: 'acolher', n: '04', title: 'Ação Acolher', type: 'Tecnologia · Impacto social', desc: 'Presença digital para uma iniciativa social que mobiliza voluntariado e ações de acolhimento a crianças.', detail: 'O projeto busca comunicar a iniciativa, apresentar as ações e facilitar o contato com pessoas interessadas em voluntariar. É um exemplo de como experiências digitais podem apoiar organização e mobilização social.', tags: ['Desenvolvimento web', 'UX', 'Impacto social'], icon: 'heart', status: 'Projeto social'},
      { id: 'odonto', n: '05', title: 'Odonto Forense — Front-end', type: 'Front-end · Projeto Integrador', desc: 'Front-end de uma plataforma de gestão de perícias odonto-legais, desenvolvido como Projeto Integrador da faculdade.', detail: 'A aplicação busca apoiar a organização de laudos periciais e o acompanhamento de perícias odonto-legais. Foi desenvolvida como Projeto Integrador da faculdade, com foco na construção da interface e dos fluxos de uso.', tags: ['Front-end', 'Projeto Integrador', 'Gestão de perícias'], icon: 'stethoscope', status: 'Projeto acadêmico'},
      { id: 'calculadora', n: '06', title: 'Calculadora Homem-Aranha', type: 'Python · Interface gráfica', desc: 'Calculadora completa em Python com interface gráfica usando Tkinter, inspirada no universo do Homem-Aranha.', detail: 'Projeto pessoal que une lógica de programação e design de interface: uma calculadora funcional com interface gráfica em Tkinter e identidade visual inspirada no Homem-Aranha.', tags: ['Python', 'Tkinter', 'Interface gráfica'], icon: 'calculator', status: 'Projeto pessoal'},
      { id: 'tesla', n: '07', title: 'Réplica do site da Tesla', type: 'Front-end · Prática', desc: 'Réplica do site da Tesla desenvolvida durante uma imersão de programação com Rodolfo Mori, para praticar front-end.', detail: 'Exercício de reprodução de interface web com HTML, CSS e JavaScript, realizado durante uma imersão de programação com Rodolfo Mori, para praticar layout, responsividade e estrutura de páginas.', tags: ['HTML', 'CSS', 'JavaScript'], icon: 'globe', status: 'Imersão de programação'}
    ],
    more: 'Ver projeto', statusLabel: 'Contexto',
    skillsLabel: 'FERRAMENTAS E APRENDIZADO',
    skillsTitle: 'Uma base em desenvolvimento, com direção clara.',
    skillsIntro: 'Organizo minhas habilidades de forma transparente: o que faz parte da minha base, o que estou aprofundando e o que quero praticar em novos projetos.',
    skillGroups: [
      { title: 'Desenvolvimento', level: 'Base prática', items: ['HTML & CSS', 'JavaScript', 'React — em evolução', 'Prototipação de interfaces'] },
      { title: 'Inteligência Artificial', level: 'Em aprofundamento', items: ['IA generativa', 'Engenharia de prompts', 'Agentes de IA', 'Aplicações de IA em produtos'] },
      { title: 'Processos e colaboração', level: 'Experiência aplicada', items: ['Levantamento de requisitos', 'Organização de fluxos', 'Prototipação', 'Trabalho em equipe'] }
    ],
    learningLabel: 'FORMAÇÃO',
    learningTitle: 'Aprendizado contínuo',
    education: [
      { title: 'Análise e Desenvolvimento de Sistemas', place: 'Faculdade Senac Pernambuco', date: 'Conclusão: junho de 2026' },
      { title: 'Curso de Agente de IA', place: 'Treina Recife', date: 'Em conclusão' }
    ],
    contactLabel: 'CONTATO',
    contactTitle: 'Vamos construir algo útil?',
    contactText: 'Estou aberta a oportunidades de início de carreira, projetos colaborativos e conversas sobre desenvolvimento e Inteligência Artificial.',
    email: 'Entrar em contato', footer: 'Feito por Laís Amorim', top: 'Voltar ao topo',
    modalClose: 'Fechar', repo: 'Ver repositório no GitHub', projectSite: 'Acessar site do projeto', projectNote: 'Este resumo descreve o escopo conhecido do projeto. Tecnologias, funcionalidades e resultados devem ser detalhados somente quando confirmados.',
    langName: 'EN'
  },
  en: {
    nav: ['About', 'Projects', 'Skills', 'Contact'],
    eyebrow: 'SOFTWARE DEVELOPMENT · ARTIFICIAL INTELLIGENCE',
    headline: <>Software development and<br/><span className="gradient-text">Artificial Intelligence solutions.</span></>,
    intro: 'I’m Laís, a software developer interested in applied AI, automation, and digital products that solve real-world problems.',
    work: 'Explore projects', contact: 'Let’s connect',
    note: 'Always learning, focused on building and improving.',
    aboutLabel: 'A LITTLE ABOUT ME',
    aboutTitle: 'Purposeful technology. Hands-on learning.',
    aboutText: 'My journey combines software development, innovation projects, and a growing interest in Artificial Intelligence. I like to understand the problem before designing a solution — and turn ideas into clear, useful digital experiences.',
    aboutText2: 'I’m deepening my knowledge of applied AI and intelligent agents, connecting this learning with my web development foundation and experience building solutions for concrete needs.',
    facts: [
      ['Education', 'Systems Analysis and Development'],
      ['Current focus', 'Applied AI, agents, and automation'],
      ['Approach', 'Learn, prototype, and iterate']
    ],
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Projects and experience',
    projectsIntro: 'Projects that show how I explore problems, build solutions, and learn along the way.',
    projects: [
      { id: 'veritas', n: '01', title: 'VeritasAI', type: 'AI · Information analysis', desc: 'A platform concept designed to support fake-news identification and information credibility analysis.', detail: 'The project explores how text analysis and classification techniques can support content assessment. The case study can document the problem, product decisions, what was implemented, and what still needs validation.', tags: ['Artificial Intelligence', 'Text analysis', 'Digital product'], icon: 'shield', status: 'Platform concept'},
      { id: 'robot', n: '02', title: 'Robotics and intelligent interaction', type: 'Robotics · Innovation', desc: 'Participation in a hackathon involving ideation, setup, and programming of a NAO humanoid robot for an educational concept.', detail: 'The experience involved exploring a robotics application for a school-related challenge. One direction considered an interactive assistant for children, with attention to technology’s role in educational settings.', tags: ['Robotics', 'Prototyping', 'Teamwork'], icon: 'robot', status: 'Hackathon · Rec’n’Play'},
      { id: 'systems', n: '03', title: 'Process management system', type: 'Web development · Software', desc: 'Prototypes and interfaces to support the registration and tracking of administrative processes.', detail: 'The experience included requirements organization, screens, forms, modals, and navigation flows. The project addresses real operational needs; internal details and institutional data are not published for confidentiality.', tags: ['HTML', 'CSS', 'JavaScript', 'React — developing'], icon: 'code', status: 'Hands-on experience'},
      { id: 'acolher', n: '04', title: 'Ação Acolher', type: 'Technology · Social impact', desc: 'A digital presence for a social initiative that mobilizes volunteers and supports children.', detail: 'The project aims to communicate the initiative, present activities, and make it easier for interested people to volunteer. It shows how digital experiences can support social organization and engagement.', tags: ['Web development', 'UX', 'Social impact'], icon: 'heart', status: 'Social project'},
      { id: 'odonto', n: '05', title: 'Odonto Forense — Front-end', type: 'Front-end · Capstone project', desc: 'Front-end of a forensic dentistry case-management platform, built as a university capstone (Projeto Integrador).', detail: 'The application aims to support the organization of forensic reports and the tracking of forensic dentistry cases. It was built as a university capstone project, focusing on the interface and user flows.', tags: ['Front-end', 'Capstone project', 'Case management'], icon: 'stethoscope', status: 'Academic project'},
      { id: 'calculadora', n: '06', title: 'Spider-Man Calculator', type: 'Python · Graphical interface', desc: 'A full-featured calculator in Python with a Tkinter graphical interface, inspired by the Spider-Man universe.', detail: 'A personal project combining programming logic and interface design: a working calculator with a Tkinter GUI and a Spider-Man-inspired visual identity.', tags: ['Python', 'Tkinter', 'GUI'], icon: 'calculator', status: 'Personal project'},
      { id: 'tesla', n: '07', title: 'Tesla website replica', type: 'Front-end · Practice', desc: 'A replica of the Tesla website built during a programming immersion with Rodolfo Mori to practice front-end development.', detail: 'A web interface reproduction exercise using HTML, CSS, and JavaScript, done during a programming immersion with Rodolfo Mori to practice layout, responsiveness, and page structure.', tags: ['HTML', 'CSS', 'JavaScript'], icon: 'globe', status: 'Programming immersion'}
    ],
    more: 'View project', statusLabel: 'Context',
    skillsLabel: 'TOOLS & LEARNING',
    skillsTitle: 'A growing foundation, with a clear direction.',
    skillsIntro: 'I describe my skills transparently: what is part of my foundation, what I’m developing, and what I want to practice in future projects.',
    skillGroups: [
      { title: 'Development', level: 'Practical foundation', items: ['HTML & CSS', 'JavaScript', 'React — developing', 'Interface prototyping'] },
      { title: 'Artificial Intelligence', level: 'Currently learning', items: ['Generative AI', 'Prompt engineering', 'AI agents', 'AI applications in products'] },
      { title: 'Processes & collaboration', level: 'Applied experience', items: ['Requirements gathering', 'Workflow organization', 'Prototyping', 'Teamwork'] }
    ],
    learningLabel: 'EDUCATION',
    learningTitle: 'Continuous learning',
    education: [
      { title: 'Systems Analysis and Development', place: 'Faculdade Senac Pernambuco', date: 'Completed: June 2026' },
      { title: 'AI Agent Course', place: 'Treina Recife', date: 'Near completion' }
    ],
    contactLabel: 'CONTACT',
    contactTitle: 'Let’s build something useful.',
    contactText: 'I’m open to early-career opportunities, collaborative projects, and conversations about software development and Artificial Intelligence.',
    email: 'Get in touch', footer: 'Made by Laís Amorim', top: 'Back to top',
    modalClose: 'Close', repo: 'View repository on GitHub', projectSite: 'Visit project website', projectNote: 'This summary describes the known project scope. Technologies, features, and outcomes should only be detailed when confirmed.',
    langName: 'PT'
  }
};

function ProjectIcon({ name, size = 22 }) {
  if (name === 'shield') return <ShieldCheck size={size}/>;
  if (name === 'robot') return <BrainCircuit size={size}/>;
  if (name === 'heart') return <HeartHandshake size={size}/>;
  if (name === 'stethoscope') return <Stethoscope size={size}/>;
  if (name === 'calculator') return <Calculator size={size}/>;
  if (name === 'globe') return <Globe2 size={size}/>;
  return <Code2 size={size}/>;
}

export default function App() {
  const [language, setLanguage] = useState('pt');
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Laís Amorim home">
          <img className="brand-photo" src={photo} alt="" />
          <span>Laís Amorim<span className="brand-dot">.</span></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {t.nav.map((item, i) => <button key={item} onClick={() => goTo(['about','projects','skills','contact'][i])}>{item}</button>)}
        </nav>
        <div className="top-actions">
          <button className="language-switch" onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')} aria-label="Switch language">
            <Languages size={16}/><span>{t.langName}</span>
          </button>
          <a className="nav-cta" href={links.linkedin} target="_blank" rel="noreferrer">{t.contact} <ArrowUpRight size={15}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div>
            <h1>{t.headline}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => goTo('projects')}>{t.work}<ArrowDownRight size={17}/></button>
              <button className="button button-secondary" onClick={() => goTo('contact')}>{t.contact}<ArrowUpRight size={16}/></button>
            </div>
            <div className="hero-note"><span className="status-dot"/>{t.note}</div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame"><img src={photo} alt="Laís Amorim" width="400" height="400" /></div>
            <div className="floating-label label-a"><Sparkles size={13}/> AI / IA</div>
            <div className="floating-label label-b"><Network size={13}/> BUILD & LEARN</div>
          </div>
          <div className="hero-bottom">
            <span>RECIFE, BRASIL</span><span className="bottom-line"/><span>OPEN TO OPPORTUNITIES</span>
          </div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-kicker"><span>01</span> {t.aboutLabel}</div>
          <div className="about-grid">
            <h2>{t.aboutTitle}</h2>
            <div className="about-copy"><p>{t.aboutText}</p><p>{t.aboutText2}</p></div>
          </div>
          <div className="fact-grid">
            {t.facts.map(([label, value], i) => <div className="fact" key={label}><span className="fact-number">0{i+1}</span><div><span className="fact-label">{label}</span><strong>{value}</strong></div></div>)}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-kicker"><span>02</span> {t.projectsLabel}</div>
          <div className="section-heading"><div><h2>{t.projectsTitle}</h2><p>{t.projectsIntro}</p></div></div>
          <div className="project-list">
            {t.projects.map((project) => <button className={`project-row project-${project.id}`} key={project.id} onClick={() => setSelected(project)} aria-label={`${t.more}: ${project.title}`}>
              <span className="row-number">{project.n}</span>
              <span className="row-main">
                <span className="project-type">{project.type}</span>
                <span className="row-title">{project.title}</span>
                <span className="row-status">{project.status}</span>
              </span>
              <span className="row-body">
                <span className="row-desc">{project.desc}</span>
                <span className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</span>
              </span>
              <span className="row-go"><span className="project-icon"><ProjectIcon name={project.icon} size={20}/></span><ArrowUpRight size={22}/></span>
            </button>)}
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-kicker"><span>03</span> {t.skillsLabel}</div>
          <div className="section-heading"><div><h2>{t.skillsTitle}</h2><p>{t.skillsIntro}</p></div></div>
          <div className="skills-grid">
            {t.skillGroups.map((group, i) => <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span className="skill-index">0{i+1}</span><span className="skill-level">{group.level}</span></div>
              <h3>{group.title}</h3>
              <ul>{group.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
            </article>)}
          </div>
          <div className="education">
            <div className="education-heading"><span className="section-kicker"><span>+</span> {t.learningLabel}</span><h3>{t.learningTitle}</h3></div>
            <div className="education-list">{t.education.map(item => <div className="education-item" key={item.title}><div className="education-symbol"><Globe2 size={18}/></div><div className="education-main"><strong>{item.title}</strong><span>{item.place}</span></div><span className="education-date">{item.date}</span></div>)}</div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <img className="contact-photo" src={photo} alt="" />
            <div className="section-kicker"><span>04</span> {t.contactLabel}</div>
            <h2>{t.contactTitle}</h2><p>{t.contactText}</p>
            <a className="button button-light" href={links.linkedin} target="_blank" rel="noreferrer">{t.email}<ArrowUpRight size={16}/></a>
            <div className="contact-socials">
              <a href={links.github} target="_blank" rel="noreferrer"><Globe2 size={18}/> GitHub <ExternalLink size={13}/></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><Globe2 size={18}/> LinkedIn <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home"><img className="brand-photo" src={photo} alt="" /><span>Laís Amorim<span className="brand-dot">.</span></span></a>
        <span>© {new Date().getFullYear()} Laís Amorim{t.footer}.</span>
        <button onClick={() => goTo('home')}>{t.top}<ArrowUpRight size={14}/></button>
      </footer>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setSelected(null)} aria-label={t.modalClose}><X size={20}/></button>
          <span className="project-number">{selected.n} / {String(t.projects.length).padStart(2,'0')}</span>
          <div className="modal-icon"><ProjectIcon name={selected.icon} size={28}/></div>
          <span className="project-type">{selected.type}</span>
          <h2 id="modal-title">{selected.title}</h2>
          <p>{selected.detail}</p>
          <div className="tag-list">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="modal-note">
            {selected.id === 'veritas' && <a href={links.veritas} target="_blank" rel="noreferrer">Abrir projeto VeritasAI <ArrowUpRight size={14}/></a>}
            {selected.id === 'acolher' && <a href={links.acolher} target="_blank" rel="noreferrer">{t.projectSite} <ArrowUpRight size={14}/></a>}
            {selected.id === 'odonto' && <a href={links.odonto} target="_blank" rel="noreferrer">{t.repo} <ArrowUpRight size={14}/></a>}
            {selected.id === 'calculadora' && <a href={links.calculadora} target="_blank" rel="noreferrer">{t.repo} <ArrowUpRight size={14}/></a>}
            {selected.id === 'tesla' && <a href={links.tesla} target="_blank" rel="noreferrer">{t.repo} <ArrowUpRight size={14}/></a>}
            <span>{t.projectNote}</span>
          </div>
          <button className="button button-primary modal-done" onClick={() => setSelected(null)}>{t.modalClose}<X size={15}/></button>
        </section>
      </div>}
    </div>
  );
}
