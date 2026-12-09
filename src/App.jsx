import { useState } from 'react';
import photo from './assets/lais.png';
import {
  ArrowDownRight, ArrowUpRight, Award, Bot, Boxes, BrainCircuit, Calculator, Check,
  Code2, ExternalLink, Globe2, GraduationCap, HeartHandshake, Languages, Mail,
  Building2, Menu, Network, ShieldCheck, Sparkles, Stethoscope, Waves, X
} from 'lucide-react';

const email = 'laisb.lamorim@gmail.com';

const links = {
  github: 'https://github.com/amorimlais',
  linkedin: 'https://www.linkedin.com/in/lais-amorim-6a350a303',
  email: `mailto:${email}`,
  condomanager: 'https://condo-manager-hazel.vercel.app/demo',
  vidaaquatica: 'https://vida-aaquatica.vercel.app/demo',
  veritas: 'https://front-veritas-ai.vercel.app/',
  acolher: 'https://acao-acolher.netlify.app/',
  tesla: 'https://github.com/amorimlais/site-replica-tesla',
  calculadora: 'https://github.com/amorimlais/calculadora-homem-aranha',
  odonto: 'https://github.com/amorimlais/odonto-forense-front'
};

// Links exibidos no modal de cada projeto: 'site' (demonstração) ou 'repo' (GitHub)
const projectLinks = {
  condomanager: ['site', links.condomanager],
  vidaaquatica: ['site', links.vidaaquatica],
  veritas: ['site', links.veritas],
  acolher: ['site', links.acolher],
  odonto: ['repo', links.odonto],
  calculadora: ['repo', links.calculadora],
  tesla: ['repo', links.tesla]
};

const sectionIds = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];

const courses = [
  { title: 'IA na Prática', place: 'Treina Recife', hours: '12h' },
  { title: 'Criação de Sistemas com IA (Vibe Coding)', place: 'Bruno Alcara', hours: '16h' },
  { title: 'Intensivo de Automação e Agentes de IA', place: 'Mackenzie', hours: '4h' },
  { title: 'Novas Tecnologias para a Transformação Digital', place: 'ENAP', hours: '30h' },
  { title: 'Lógica de Programação: Mergulhe em JavaScript', place: 'Alura', hours: '6h' },
  { title: 'HTML e CSS', place: 'Alura' }
];

const copy = {
  pt: {
    nav: ['Sobre', 'Experiência', 'Projetos', 'Conhecimentos', 'Formação', 'Contato'],
    eyebrow: 'DESENVOLVIMENTO DE SISTEMAS · IA E AUTOMAÇÃO · VIBE CODING',
    headline: <>Construindo soluções tecnológicas<br/><span className="gradient-text">com IA, desenvolvimento e inovação.</span></>,
    intro: 'Sou Laís, tecnóloga em Análise e Desenvolvimento de Sistemas. Atuo no desenvolvimento de sistemas, protótipos e documentação técnica, com foco em Inteligência Artificial, automação e integração de sistemas.',
    work: 'Explorar projetos', contact: 'Vamos conversar',
    note: 'Atualmente no IASSEPE, com desenvolvimento de sistemas e documentação.',
    location: 'RECIFE – PE, BRASIL', open: 'ABERTA A OPORTUNIDADES',
    aboutLabel: 'UM POUCO SOBRE MIM',
    aboutTitle: 'Tecnologia com propósito. Aprendizado na prática.',
    aboutText: 'Sou tecnóloga em Análise e Desenvolvimento de Sistemas pelo SENAC, com formação técnica em Desenvolvimento de Sistemas pela ETE Porto Digital. Desde 2024 atuo na área de Tecnologia da Informação no IASSEPE: comecei no suporte de TI e hoje participo do desenvolvimento de sistemas, protótipos e documentação técnica — incluindo o CicloGov, sistema de gestão de contratos.',
    aboutText2: 'Meu foco está em Inteligência Artificial, automação e integração de sistemas. Tenho conhecimentos em Python, APIs, Git/GitHub e IA Generativa, e formação em aplicação prática de IA e criação de sistemas com vibe coding (desenvolvimento assistido por IA), que aplico no dia a dia com ferramentas de IA generativa, engenharia de prompts e automação de tarefas. Na trajetória acadêmica, desenvolvi projetos de IA conversacional e de classificação de conteúdo.',
    facts: [
      ['Formação', 'Tecnóloga em ADS — SENAC (2026)'],
      ['Atuação atual', 'Desenvolvimento de Sistemas e Documentação — IASSEPE'],
      ['Foco', 'IA, automação, agentes de IA e vibe coding']
    ],
    experienceLabel: 'TRAJETÓRIA PROFISSIONAL',
    experienceTitle: 'Experiência profissional',
    experienceIntro: 'Atuação em Tecnologia da Informação no setor público, do suporte ao desenvolvimento de sistemas.',
    current: 'Atual',
    experience: [
      {
        role: 'Desenvolvimento de Sistemas e Documentação', org: 'IASSEPE',
        orgFull: 'Instituto de Assistência à Saúde dos Servidores do Estado de Pernambuco',
        period: 'fev/2026 — atual', current: true,
        items: [
          'Participação no desenvolvimento do CicloGov, sistema voltado à gestão de contratos.',
          'Apoio ao desenvolvimento e aprimoramento de sistemas, protótipos e interfaces.',
          'Elaboração e atualização de documentação técnica de sistemas e processos.'
        ]
      },
      {
        role: 'Suporte de TI', org: 'IASSEPE',
        orgFull: 'Instituto de Assistência à Saúde dos Servidores do Estado de Pernambuco',
        period: 'nov/2024 — jan/2026',
        items: [
          'Atendimento e suporte técnico a usuários, com resolução de demandas e rotinas de TI.',
          'Apoio às atividades relacionadas a sistemas e recursos de Tecnologia da Informação.'
        ]
      }
    ],
    projectsLabel: 'TRABALHOS SELECIONADOS',
    projectsTitle: 'Projetos e experiências',
    projectsIntro: 'Projetos profissionais, acadêmicos e pessoais — de sistemas institucionais a soluções com Inteligência Artificial e automação.',
    projects: [
      { id: 'ciclogov', title: 'CicloGov', type: 'Desenvolvimento de sistemas · Gestão de contratos', desc: 'Sistema de gestão de contratos do IASSEPE, com participação na criação de protótipos, no desenvolvimento e na documentação técnica.', detail: 'Participação no desenvolvimento do CicloGov, sistema voltado à gestão de contratos no IASSEPE. A atuação envolve a criação de protótipos e interfaces, o apoio ao desenvolvimento e aprimoramento do sistema e a elaboração e atualização da documentação técnica.', note: 'Por se tratar de um sistema institucional, código, telas e dados internos não são publicados.', tags: ['Desenvolvimento de sistemas', 'Prototipação', 'Documentação técnica'], icon: 'code', status: 'Experiência profissional · IASSEPE' },
      { id: 'condomanager', title: 'CondoManager', type: 'Sistema web · Gestão de condomínios', desc: 'Plataforma para administradoras gerirem vários condomínios: funcionários, escalas, férias, manutenções, financeiro, fornecedores, contratos e documentos.', detail: 'Sistema web para administradoras de condomínios, construído a partir de protótipos de interface. Reúne em um só lugar o cadastro de condomínios, funcionários com escalas de trabalho e férias pelas regras da CLT, ordens de manutenção com orçamentos, financeiro com lançamentos, contas a pagar e despesas recorrentes, fornecedores, contratos com aditivos e documentos com controle de validade. Um painel executivo e alertas automáticos apontam contratos e documentos a vencer, férias vencidas e contas atrasadas, e os relatórios exportam para Excel e CSV. A segurança foi tratada no banco de dados: cada administradora e cada condomínio têm os dados isolados por controle de acesso por linha (RLS), os arquivos ficam em armazenamento privado com links temporários, as alterações ficam registradas em auditoria e a sessão expira por inatividade. A versão de demonstração roda com dados fictícios e um PostgreSQL inteiro dentro do próprio navegador, sem acesso aos dados reais. Feito com React, Vite, Supabase (PostgreSQL) e Vercel.', tags: ['React', 'Supabase · PostgreSQL', 'Multi-condomínio (RLS)', 'Vercel'], icon: 'building', status: 'Projeto autoral · Demonstração on-line', note: 'Demonstração com dados fictícios: navegue e teste à vontade, nada é salvo.' },
      { id: 'vidaaquatica', title: 'Natação Vida Aquática', type: 'Sistema web · Gestão de escola de natação', desc: 'Sistema completo de gestão para uma escola de natação: alunos, turmas, mensalidades, frequência, pré-matrículas e portal da família.', detail: 'Sistema web de gestão desenvolvido para uma escola de natação real. Reúne cadastro de alunos e responsáveis, turmas e horários, controle de mensalidades e pagamentos, chamada e reposições, pré-matrícula on-line, relatórios, mensagens prontas para WhatsApp e um portal em que as famílias acompanham mensalidades e confirmam presença pelo celular. A segurança foi tratada desde o início: controle de acesso por linha no banco (RLS), funções protegidas, auditoria das alterações financeiras e cabeçalhos de segurança no site. A versão de demonstração roda com dados fictícios dentro do próprio navegador, sem acesso aos dados reais. Feito com React, Vite, Supabase (PostgreSQL) e Vercel.', tags: ['React', 'Supabase · PostgreSQL', 'Segurança (RLS)', 'Vercel'], icon: 'waves', status: 'Projeto real · Demonstração on-line', note: 'Demonstração com dados fictícios: navegue e teste à vontade, nada é salvo.' },
      { id: 'veritas', title: 'Veritas AI', type: 'IA · Detecção de fake news', desc: 'Plataforma para identificação e análise de informações potencialmente falsas, com Inteligência Artificial e classificação de conteúdo.', detail: 'O Veritas AI é uma plataforma de detecção de fake news voltada à identificação e análise de informações potencialmente falsas. O projeto envolveu Inteligência Artificial, classificação de conteúdo, processamento de dados e o desenvolvimento da interface digital da plataforma.', tags: ['Inteligência Artificial', 'Classificação de conteúdo', 'Processamento de dados', 'Interface digital'], icon: 'shield', status: 'Projeto acadêmico' },
      { id: 'chatbot', title: 'Chatbot para PDF e Excel', type: 'IA conversacional · Automação', desc: 'Chatbot para leitura e edição automatizada de documentos PDF e planilhas Excel (XLSX), desenvolvido em Residência Tecnológica.', detail: 'Projeto desenvolvido na Residência Tecnológica do Embarque Tecnológico, com a TPF Engenharia. A solução é um chatbot para leitura e edição automatizada de documentos PDF e planilhas Excel (XLSX), com foco em IA conversacional e automação de tarefas.', tags: ['IA conversacional', 'Automação de tarefas', 'PDF', 'Excel (XLSX)'], icon: 'bot', status: 'Residência Tecnológica · TPF Engenharia' },
      { id: 'acolher', title: 'Ação Acolher', type: 'Desenvolvimento web · Impacto social', desc: 'Website de projeto social para divulgação de ações e mobilização de voluntários.', detail: 'Website desenvolvido para comunicar a iniciativa, apresentar as ações sociais e facilitar o contato com pessoas interessadas em voluntariar. É um exemplo de como experiências digitais podem apoiar a organização e a mobilização social.', tags: ['Desenvolvimento web', 'UX', 'Impacto social'], icon: 'heart', status: 'Projeto social' },
      { id: 'robot', title: 'Hackathon de Robótica — robô NAO', type: 'Robótica · Inovação', desc: 'Configuração e utilização do robô humanoide NAO em uma solução tecnológica relacionada aos ODS, em contexto envolvendo a Prefeitura do Recife.', detail: 'Participação no Hackathon de Robótica do Embarque Digital, com ideação, configuração e utilização do robô humanoide NAO em uma solução tecnológica relacionada aos Objetivos de Desenvolvimento Sustentável (ODS), em contexto envolvendo a Prefeitura do Recife. Uma das linhas exploradas foi um assistente interativo para crianças, com atenção ao papel da tecnologia no ambiente educacional.', tags: ['Robótica', 'Robô NAO', 'ODS', 'Trabalho em equipe'], icon: 'robot', status: 'Hackathon · Embarque Digital' },
      { id: 'sap', title: 'SAP MM — Gestão de materiais', type: 'ERP · SAP', desc: 'Residência Tecnológica com foco no módulo SAP MM (Materials Management): gestão de materiais, compras e estoque.', detail: 'Residência Tecnológica realizada com a Deloitte, com foco no módulo MM (Materials Management) do SAP, abordando os processos de gestão de materiais, compras e estoque.', tags: ['SAP MM', 'Gestão de materiais', 'Compras e estoque'], icon: 'boxes', status: 'Residência Tecnológica · Deloitte' },
      { id: 'odonto', title: 'Odonto Forense — Front-end', type: 'Front-end · Projeto Integrador', desc: 'Front-end de uma plataforma de gestão de perícias odonto-legais, desenvolvido como Projeto Integrador da faculdade.', detail: 'A aplicação busca apoiar a organização de laudos periciais e o acompanhamento de perícias odonto-legais. Foi desenvolvida como Projeto Integrador da faculdade, com foco na construção da interface e dos fluxos de uso.', tags: ['Front-end', 'Projeto Integrador', 'Gestão de perícias'], icon: 'stethoscope', status: 'Projeto acadêmico' },
      { id: 'calculadora', title: 'Calculadora Homem-Aranha', type: 'Python · Interface gráfica', desc: 'Calculadora completa em Python com interface gráfica usando Tkinter, inspirada no universo do Homem-Aranha.', detail: 'Projeto pessoal que une lógica de programação e design de interface: uma calculadora funcional com interface gráfica em Tkinter e identidade visual inspirada no Homem-Aranha.', tags: ['Python', 'Tkinter', 'Interface gráfica'], icon: 'calculator', status: 'Projeto pessoal' },
      { id: 'tesla', title: 'Réplica do site da Tesla', type: 'Front-end · Prática', desc: 'Réplica do site da Tesla desenvolvida durante uma imersão de programação com Rodolfo Mori, para praticar front-end.', detail: 'Exercício de reprodução de interface web com HTML, CSS e JavaScript, realizado durante uma imersão de programação com Rodolfo Mori, para praticar layout, responsividade e estrutura de páginas.', tags: ['HTML', 'CSS', 'JavaScript'], icon: 'globe', status: 'Imersão de programação' }
    ],
    more: 'Ver projeto',
    skillsLabel: 'CONHECIMENTOS TÉCNICOS',
    skillsTitle: 'Base em desenvolvimento, com foco em IA e automação.',
    skillsIntro: 'Conhecimentos técnicos e competências que aplico no dia a dia profissional e em projetos acadêmicos.',
    skillGroups: [
      { title: 'Desenvolvimento', level: 'Base técnica', items: ['Python', 'HTML, CSS e JavaScript', 'React', 'APIs e integração de sistemas', 'Git/GitHub', 'VS Code'] },
      { title: 'IA e Automação', level: 'Foco de atuação', items: ['Inteligência Artificial e IA Generativa', 'Engenharia de prompts', 'Agentes de IA', 'Automação de tarefas com IA', 'Vibe coding (desenvolvimento assistido por IA)', 'Selenium'] },
      { title: 'Ferramentas e processos', level: 'Experiência aplicada', items: ['Documentação técnica', 'Análise de requisitos', 'Scrum', 'Jira', 'SAP MM', 'Excel'] },
      { title: 'Competências', level: 'Comportamentais', items: ['Raciocínio lógico', 'Resolução de problemas', 'Aprendizagem contínua', 'Comunicação', 'Trabalho em equipe', 'Organização', 'Inglês básico (leitura técnica)'] }
    ],
    learningLabel: 'FORMAÇÃO',
    learningTitle: 'Formação acadêmica',
    education: [
      { title: 'Análise e Desenvolvimento de Sistemas', place: 'SENAC · Graduação Tecnológica', date: 'Concluído em jun/2026' },
      { title: 'Técnico em Desenvolvimento de Sistemas', place: 'ETE Porto Digital', date: 'Concluído em 2023' }
    ],
    coursesLabel: 'CURSOS',
    coursesTitle: 'Cursos e certificações',
    contactLabel: 'CONTATO',
    contactTitle: 'Vamos construir algo útil?',
    contactText: 'Estou aberta a oportunidades na área de Tecnologia da Informação — em desenvolvimento de sistemas, Inteligência Artificial e automação — e a projetos colaborativos.',
    emailCta: 'Enviar e-mail', footer: 'Desenvolvimento de Sistemas · IA e Automação', top: 'Voltar ao topo',
    modalClose: 'Fechar', repo: 'Ver repositório no GitHub', projectSite: 'Acessar site do projeto',
    langName: 'EN'
  },
  en: {
    nav: ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'],
    eyebrow: 'SOFTWARE DEVELOPMENT · AI & AUTOMATION · VIBE CODING',
    headline: <>Software development and<br/><span className="gradient-text">Artificial Intelligence solutions.</span></>,
    intro: 'I’m Laís, a Systems Analysis and Development technologist. I work on software development, prototypes, and technical documentation, with a focus on Artificial Intelligence, automation, and systems integration.',
    work: 'Explore projects', contact: 'Let’s connect',
    note: 'Currently at IASSEPE, working on systems development and documentation.',
    location: 'RECIFE – PE, BRAZIL', open: 'OPEN TO OPPORTUNITIES',
    aboutLabel: 'A LITTLE ABOUT ME',
    aboutTitle: 'Purposeful technology. Hands-on learning.',
    aboutText: 'I hold a technology degree in Systems Analysis and Development from SENAC and a technical diploma in Systems Development from ETE Porto Digital. Since 2024 I’ve worked in Information Technology at IASSEPE: I started in IT support and now take part in systems development, prototyping, and technical documentation — including CicloGov, a contract management system.',
    aboutText2: 'My focus is Artificial Intelligence, automation, and systems integration. I have knowledge of Python, APIs, Git/GitHub, and Generative AI, and training in practical AI and building systems with vibe coding (AI-assisted development), which I apply day to day through generative AI tools, prompt engineering, and task automation. During my studies, I worked on conversational AI and content classification projects.',
    facts: [
      ['Education', 'Systems Analysis and Development — SENAC (2026)'],
      ['Current role', 'Systems Development and Documentation — IASSEPE'],
      ['Focus', 'AI, automation, AI agents, and vibe coding']
    ],
    experienceLabel: 'PROFESSIONAL JOURNEY',
    experienceTitle: 'Professional experience',
    experienceIntro: 'Information Technology work in the public sector, from IT support to systems development.',
    current: 'Current',
    experience: [
      {
        role: 'Systems Development and Documentation', org: 'IASSEPE',
        orgFull: 'Instituto de Assistência à Saúde dos Servidores do Estado de Pernambuco',
        period: 'Feb 2026 — present', current: true,
        items: [
          'Contributing to the development of CicloGov, a contract management system.',
          'Supporting the development and improvement of systems, prototypes, and interfaces.',
          'Writing and updating technical documentation for systems and processes.'
        ]
      },
      {
        role: 'IT Support', org: 'IASSEPE',
        orgFull: 'Instituto de Assistência à Saúde dos Servidores do Estado de Pernambuco',
        period: 'Nov 2024 — Jan 2026',
        items: [
          'Provided user support and technical assistance, resolving requests and handling IT routines.',
          'Supported activities related to systems and Information Technology resources.'
        ]
      }
    ],
    projectsLabel: 'SELECTED WORK',
    projectsTitle: 'Projects and experience',
    projectsIntro: 'Professional, academic, and personal projects — from institutional systems to solutions using Artificial Intelligence and automation.',
    projects: [
      { id: 'ciclogov', title: 'CicloGov', type: 'Software development · Contract management', desc: 'IASSEPE’s contract management system, where I contribute to prototyping, development, and technical documentation.', detail: 'Contribution to the development of CicloGov, a contract management system at IASSEPE. The work involves creating prototypes and interfaces, supporting the development and improvement of the system, and writing and updating its technical documentation.', note: 'As an institutional system, its code, screens, and internal data are not published.', tags: ['Software development', 'Prototyping', 'Technical documentation'], icon: 'code', status: 'Professional experience · IASSEPE' },
      { id: 'condomanager', title: 'CondoManager', type: 'Web system · Condominium management', desc: 'A platform for property management firms to run multiple condominiums: staff, shifts, vacations, maintenance, finance, suppliers, contracts and documents.', detail: 'A web system for condominium management firms, built from interface prototypes. It brings together condominium records, staff with work shifts and vacations following Brazilian labor rules (CLT), maintenance orders with quotes, finance with entries, accounts payable and recurring expenses, suppliers, contracts with amendments, and documents with expiry tracking. An executive dashboard and automatic alerts flag expiring contracts and documents, overdue vacations and late payments, and reports export to Excel and CSV. Security lives in the database: each management firm and each condominium has its data isolated by row-level access control (RLS), files are kept in private storage with temporary links, changes are recorded in an audit trail, and sessions expire after inactivity. The demo runs with fictitious data and a full PostgreSQL database inside the browser, with no access to real data. Built with React, Vite, Supabase (PostgreSQL) and Vercel.', tags: ['React', 'Supabase · PostgreSQL', 'Multi-tenant (RLS)', 'Vercel'], icon: 'building', status: 'Personal project · Live demo', note: 'Demo with fictitious data: explore freely, nothing is saved.' },
      { id: 'vidaaquatica', title: 'Natação Vida Aquática', type: 'Web system · Swim school management', desc: 'A full management system for a swim school: students, classes, monthly fees, attendance, pre-enrollment and a family portal.', detail: 'A web management system built for a real swim school. It covers students and guardians, classes and schedules, monthly fees and payments, attendance and make-up classes, online pre-enrollment, reports, ready-made WhatsApp messages, and a portal where families track fees and confirm attendance from their phones. Security was built in from the start: row-level access control in the database (RLS), protected functions, an audit trail for financial changes, and security headers on the site. The demo runs with fictitious data entirely in the browser, with no access to real data. Built with React, Vite, Supabase (PostgreSQL) and Vercel.', tags: ['React', 'Supabase · PostgreSQL', 'Security (RLS)', 'Vercel'], icon: 'waves', status: 'Real-world project · Live demo', note: 'Demo with fictitious data: explore freely, nothing is saved.' },
      { id: 'veritas', title: 'Veritas AI', type: 'AI · Fake news detection', desc: 'A platform for identifying and analyzing potentially false information, using Artificial Intelligence and content classification.', detail: 'Veritas AI is a fake news detection platform focused on identifying and analyzing potentially false information. The project involved Artificial Intelligence, content classification, data processing, and the development of the platform’s digital interface.', tags: ['Artificial Intelligence', 'Content classification', 'Data processing', 'Digital interface'], icon: 'shield', status: 'Academic project' },
      { id: 'chatbot', title: 'PDF & Excel chatbot', type: 'Conversational AI · Automation', desc: 'A chatbot for automated reading and editing of PDF documents and Excel (XLSX) spreadsheets, built during a Tech Residency.', detail: 'Project developed during the Embarque Tecnológico Tech Residency with TPF Engenharia. The solution is a chatbot for automated reading and editing of PDF documents and Excel (XLSX) spreadsheets, focused on conversational AI and task automation.', tags: ['Conversational AI', 'Task automation', 'PDF', 'Excel (XLSX)'], icon: 'bot', status: 'Tech Residency · TPF Engenharia' },
      { id: 'acolher', title: 'Ação Acolher', type: 'Web development · Social impact', desc: 'A website for a social project, promoting its initiatives and helping mobilize volunteers.', detail: 'A website built to communicate the initiative, present its social activities, and make it easier for interested people to volunteer. It shows how digital experiences can support social organization and engagement.', tags: ['Web development', 'UX', 'Social impact'], icon: 'heart', status: 'Social project' },
      { id: 'robot', title: 'Robotics Hackathon — NAO robot', type: 'Robotics · Innovation', desc: 'Setup and use of the NAO humanoid robot in a technology solution related to the SDGs, in a context involving Recife City Hall.', detail: 'Participation in the Embarque Digital Robotics Hackathon, including ideation, setup, and use of the NAO humanoid robot in a technology solution related to the Sustainable Development Goals (SDGs), in a context involving Recife City Hall. One direction explored was an interactive assistant for children, with attention to technology’s role in educational settings.', tags: ['Robotics', 'NAO robot', 'SDGs', 'Teamwork'], icon: 'robot', status: 'Hackathon · Embarque Digital' },
      { id: 'sap', title: 'SAP MM — Materials management', type: 'ERP · SAP', desc: 'Tech Residency focused on the SAP MM (Materials Management) module: materials management, purchasing, and inventory.', detail: 'Tech Residency with Deloitte, focused on SAP’s MM (Materials Management) module, covering materials management, purchasing, and inventory processes.', tags: ['SAP MM', 'Materials management', 'Purchasing & inventory'], icon: 'boxes', status: 'Tech Residency · Deloitte' },
      { id: 'odonto', title: 'Odonto Forense — Front-end', type: 'Front-end · Capstone project', desc: 'Front-end of a forensic dentistry case-management platform, built as a university capstone (Projeto Integrador).', detail: 'The application aims to support the organization of forensic reports and the tracking of forensic dentistry cases. It was built as a university capstone project, focusing on the interface and user flows.', tags: ['Front-end', 'Capstone project', 'Case management'], icon: 'stethoscope', status: 'Academic project' },
      { id: 'calculadora', title: 'Spider-Man Calculator', type: 'Python · Graphical interface', desc: 'A full-featured calculator in Python with a Tkinter graphical interface, inspired by the Spider-Man universe.', detail: 'A personal project combining programming logic and interface design: a working calculator with a Tkinter GUI and a Spider-Man-inspired visual identity.', tags: ['Python', 'Tkinter', 'GUI'], icon: 'calculator', status: 'Personal project' },
      { id: 'tesla', title: 'Tesla website replica', type: 'Front-end · Practice', desc: 'A replica of the Tesla website built during a programming immersion with Rodolfo Mori to practice front-end development.', detail: 'A web interface reproduction exercise using HTML, CSS, and JavaScript, done during a programming immersion with Rodolfo Mori to practice layout, responsiveness, and page structure.', tags: ['HTML', 'CSS', 'JavaScript'], icon: 'globe', status: 'Programming immersion' }
    ],
    more: 'View project',
    skillsLabel: 'TECHNICAL SKILLS',
    skillsTitle: 'A development foundation, focused on AI and automation.',
    skillsIntro: 'Technical knowledge and soft skills I apply in my daily work and in academic projects.',
    skillGroups: [
      { title: 'Development', level: 'Technical foundation', items: ['Python', 'HTML, CSS & JavaScript', 'React', 'APIs & systems integration', 'Git/GitHub', 'VS Code'] },
      { title: 'AI & Automation', level: 'Main focus', items: ['Artificial Intelligence & Generative AI', 'Prompt engineering', 'AI agents', 'AI task automation', 'Vibe coding (AI-assisted development)', 'Selenium'] },
      { title: 'Tools & processes', level: 'Applied experience', items: ['Technical documentation', 'Requirements analysis', 'Scrum', 'Jira', 'SAP MM', 'Excel'] },
      { title: 'Soft skills', level: 'Interpersonal', items: ['Logical reasoning', 'Problem solving', 'Continuous learning', 'Communication', 'Teamwork', 'Organization', 'Basic English (technical reading)'] }
    ],
    learningLabel: 'EDUCATION',
    learningTitle: 'Academic background',
    education: [
      { title: 'Systems Analysis and Development', place: 'SENAC · Technology degree', date: 'Completed Jun 2026' },
      { title: 'Technical Diploma in Systems Development', place: 'ETE Porto Digital', date: 'Completed 2023' }
    ],
    coursesLabel: 'COURSES',
    coursesTitle: 'Courses & certifications',
    contactLabel: 'CONTACT',
    contactTitle: 'Let’s build something useful.',
    contactText: 'I’m open to opportunities in Information Technology — in software development, Artificial Intelligence, and automation — and to collaborative projects.',
    emailCta: 'Send an email', footer: 'Software Development · AI & Automation', top: 'Back to top',
    modalClose: 'Close', repo: 'View repository on GitHub', projectSite: 'Visit project website',
    langName: 'PT'
  }
};

function ProjectIcon({ name, size = 22 }) {
  if (name === 'shield') return <ShieldCheck size={size}/>;
  if (name === 'waves') return <Waves size={size}/>;
  if (name === 'building') return <Building2 size={size}/>;
  if (name === 'robot') return <BrainCircuit size={size}/>;
  if (name === 'heart') return <HeartHandshake size={size}/>;
  if (name === 'stethoscope') return <Stethoscope size={size}/>;
  if (name === 'calculator') return <Calculator size={size}/>;
  if (name === 'globe') return <Globe2 size={size}/>;
  if (name === 'bot') return <Bot size={size}/>;
  if (name === 'boxes') return <Boxes size={size}/>;
  return <Code2 size={size}/>;
}

const pad = (n) => String(n).padStart(2, '0');

export default function App() {
  const [language, setLanguage] = useState('pt');
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  // Mantém o modal sincronizado com o idioma atual
  const selectedProject = selected && t.projects.find(p => p.id === selected);
  const selectedIndex = selectedProject ? t.projects.indexOf(selectedProject) : -1;
  const selectedLink = selectedProject && projectLinks[selectedProject.id];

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
          {t.nav.map((item, i) => <button key={item} onClick={() => goTo(sectionIds[i])}>{item}</button>)}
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
            <div className="floating-label label-b"><Network size={13}/> VIBE CODING</div>
          </div>
          <div className="hero-bottom">
            <span>{t.location}</span><span className="bottom-line"/><span>{t.open}</span>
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

        <section className="experience section-wrap section-block" id="experience">
          <div className="section-kicker"><span>02</span> {t.experienceLabel}</div>
          <div className="section-heading"><div><h2>{t.experienceTitle}</h2><p>{t.experienceIntro}</p></div></div>
          <div className="experience-list">
            {t.experience.map(job => <article className="experience-item" key={job.role}>
              <div className="experience-period">
                <span>{job.period}</span>
                {job.current && <span className="experience-badge"><span className="status-dot"/>{t.current}</span>}
              </div>
              <div className="experience-main">
                <h3>{job.role}</h3>
                <div className="experience-org">{job.org}<span>{job.orgFull}</span></div>
                <ul>{job.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-kicker"><span>03</span> {t.projectsLabel}</div>
          <div className="section-heading"><div><h2>{t.projectsTitle}</h2><p>{t.projectsIntro}</p></div></div>
          <div className="project-list">
            {t.projects.map((project, i) => <button className={`project-row project-${project.id}`} key={project.id} onClick={() => setSelected(project.id)} aria-label={`${t.more}: ${project.title}`}>
              <span className="row-number">{pad(i + 1)}</span>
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
          <div className="section-kicker"><span>04</span> {t.skillsLabel}</div>
          <div className="section-heading"><div><h2>{t.skillsTitle}</h2><p>{t.skillsIntro}</p></div></div>
          <div className="skills-grid">
            {t.skillGroups.map((group, i) => <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span className="skill-index">0{i+1}</span><span className="skill-level">{group.level}</span></div>
              <h3>{group.title}</h3>
              <ul>{group.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
            </article>)}
          </div>
        </section>

        <section className="education-section section-wrap section-block" id="education">
          <div className="section-kicker"><span>05</span> {t.learningLabel}</div>
          <div className="education education-first">
            <div className="education-heading"><h3>{t.learningTitle}</h3></div>
            <div className="education-list">{t.education.map(item => <div className="education-item" key={item.title}><div className="education-symbol"><GraduationCap size={18}/></div><div className="education-main"><strong>{item.title}</strong><span>{item.place}</span></div><span className="education-date">{item.date}</span></div>)}</div>
          </div>
          <div className="education">
            <div className="education-heading"><span className="section-kicker"><span>+</span> {t.coursesLabel}</span><h3>{t.coursesTitle}</h3></div>
            <div className="education-list">{courses.map(item => <div className="education-item" key={item.title}><div className="education-symbol"><Award size={18}/></div><div className="education-main"><strong>{item.title}</strong><span>{item.place}</span></div>{item.hours && <span className="education-date">{item.hours}</span>}</div>)}</div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <img className="contact-photo" src={photo} alt="" />
            <div className="section-kicker"><span>06</span> {t.contactLabel}</div>
            <h2>{t.contactTitle}</h2><p>{t.contactText}</p>
            <a className="button button-light" href={links.email}>{t.emailCta}<Mail size={16}/></a>
            <div className="contact-socials">
              <a href={links.email}><Mail size={18}/> {email}</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><Globe2 size={18}/> LinkedIn <ExternalLink size={13}/></a>
              <a href={links.github} target="_blank" rel="noreferrer"><Globe2 size={18}/> GitHub <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home"><img className="brand-photo" src={photo} alt="" /><span>Laís Amorim<span className="brand-dot">.</span></span></a>
        <span>© {new Date().getFullYear()} Laís Amorim · {t.footer}</span>
        <button onClick={() => goTo('home')}>{t.top}<ArrowUpRight size={14}/></button>
      </footer>

      {selectedProject && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setSelected(null)} aria-label={t.modalClose}><X size={20}/></button>
          <span className="project-number">{pad(selectedIndex + 1)} / {pad(t.projects.length)}</span>
          <div className="modal-icon"><ProjectIcon name={selectedProject.icon} size={28}/></div>
          <span className="project-type">{selectedProject.type}</span>
          <h2 id="modal-title">{selectedProject.title}</h2>
          <p>{selectedProject.detail}</p>
          <div className="tag-list">{selectedProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          {(selectedLink || selectedProject.note) && <div className="modal-note">
            {selectedLink && <a href={selectedLink[1]} target="_blank" rel="noreferrer">{selectedLink[0] === 'site' ? t.projectSite : t.repo} <ArrowUpRight size={14}/></a>}
            {selectedProject.note && <span>{selectedProject.note}</span>}
          </div>}
          <button className="button button-primary modal-done" onClick={() => setSelected(null)}>{t.modalClose}<X size={15}/></button>
        </section>
      </div>}
    </div>
  );
}
