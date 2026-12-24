import photo from '../assets/rian.webp'
import { L } from '../i18n'

/**
 * Dados pessoais e de contato.
 * Tudo o que aparece no topo, no "Sobre" e no "Contato" sai daqui.
 * Textos traduzidos usam L('português', 'english').
 */
export const profile = {
  name: 'Rian Rafael',
  firstName: 'Rian',
  lastName: 'Rafael',
  role: L('Técnico em Desenvolvimento de Sistemas', 'Systems Development Technician'),
  location: {
    city: 'Mococa',
    state: 'SP',
    timeZone: 'America/Sao_Paulo',
  },
  /** Aparece no topo da página e no contato. Ajuste quando a sua situação mudar. */
  availability: L('Aberto a estágio e primeiras oportunidades', 'Open to internships and entry-level roles'),

  heroBio: L(
    'Sou técnico em Desenvolvimento de Sistemas pelo SENAI e concluí o ensino médio no SESI. Gosto de projetos que saem do papel e resolvem um problema concreto. O maior até agora é o SICAPDA, o meu TCC.',
    'I’m a Systems Development technician, trained at SENAI, and I finished high school at SESI. I like projects that leave the drawing board and solve a concrete problem. The biggest so far is SICAPDA, my capstone project.',
  ),

  about: {
    lead: L(
      'No meu TCC, ajudei a construir um sistema que vai do cartão RFID na catraca até o gráfico de previsão no painel do gestor.',
      'For my capstone project, I helped build a system that goes from the RFID card at the turnstile to the forecast chart on the manager’s dashboard.',
    ),
    paragraphs: [
      {
        title: L('Formação', 'Education'),
        text: L(
          'Concluí o técnico em Desenvolvimento de Sistemas no SENAI, com 1.200 horas, junto com o ensino médio no SESI. Me formei com o Prêmio Roberto Mange, como melhor aluno formando dos cursos técnicos dos SENAI da região de São João da Boa Vista. No curso trabalhei com desenvolvimento web, banco de dados, integração de sistemas, interfaces e aplicativos mobile.',
          'I completed the 1,200-hour technical course in Systems Development at SENAI alongside high school at SESI, and graduated with the Roberto Mange Award as the best graduating student in the technical courses of the SENAI schools in the São João da Boa Vista region. The course covered web development, databases, systems integration, interfaces and mobile apps.',
        ),
      },
      {
        title: L('No SICAPDA', 'On SICAPDA'),
        text: L(
          'Fui Scrum Master e desenvolvedor full-stack da FLUXE, uma equipe de cinco pessoas. Além de organizar as entregas, desenvolvi no sistema web e no aplicativo.',
          'I was the Scrum Master and a full-stack developer at FLUXE, a team of five. Besides organizing deliveries, I worked on both the web system and the app.',
        ),
      },
      {
        title: L('Próximo passo', 'Next step'),
        text: L(
          'Estou estudando TypeScript e Angular e procuro a minha primeira oportunidade profissional com programação.',
          'I’m studying TypeScript and Angular and looking for my first professional opportunity in programming.',
        ),
      },
    ],
    facts: [
      { label: L('Base', 'Based in'), value: L('Mococa, SP — Brasil', 'Mococa, São Paulo — Brazil') },
      {
        label: L('Técnico', 'Technical course'),
        value: L('Desenvolvimento de Sistemas, SENAI — concluído, 1.200 h', 'Systems Development, SENAI — completed, 1,200 h'),
      },
      { label: L('Ensino médio', 'High school'), value: L('SESI — concluído', 'SESI — completed') },
      {
        label: L('Prêmio', 'Award'),
        value: L(
          'Roberto Mange 2026 — melhor aluno formando dos cursos técnicos',
          'Roberto Mange 2026 — best graduating student in the technical courses',
        ),
      },
      { label: L('Interesses', 'Interests'), value: L('Web, back-end e aplicações mobile', 'Web, back-end and mobile apps') },
      { label: L('Estudando', 'Learning'), value: L('TypeScript e Angular', 'TypeScript and Angular') },
    ],
  },

  photo: {
    src: photo,
    alt: L('Retrato de Rian Rafael, de óculos, terno e gravata', 'Portrait of Rian Rafael, wearing glasses, a suit and a tie'),
    caption: L('Rian Rafael, Mococa (SP)', 'Rian Rafael, Mococa (Brazil)'),
  },

  /**
   * E-mail de contato. Deixe vazio ('') para esconder o e-mail do site:
   * o contato continua funcionando pelo LinkedIn e pelo GitHub.
   */
  email: 'rianrafael063@gmail.com',

  links: {
    github: { label: 'GitHub', handle: '@rianzitos', url: 'https://github.com/rianzitos' },
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/rian-rafael',
      url: 'https://www.linkedin.com/in/rian-rafael-11218a41a/',
    },
  },
}

export type Profile = typeof profile
