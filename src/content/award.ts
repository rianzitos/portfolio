import certificate from '../assets/premio/premio-roberto-mange.webp'
import certificateMedium from '../assets/premio/premio-roberto-mange-1400.webp'
import { L } from '../i18n'

/**
 * Prêmio Roberto Mange: aparece no topo da página (selo abaixo da bio),
 * na seção "Prêmio", no "Sobre" e na Formação.
 * Os dados vêm do certificado entregue pela escola.
 */
export const award = {
  name: 'Prêmio Roberto Mange',
  /** Versão curta, para o selo do topo e para a Formação. */
  short: L(
    'Prêmio Roberto Mange 2026 · melhor aluno formando dos cursos técnicos',
    'Roberto Mange Award 2026 · best graduating student in the technical courses',
  ),
  title: L('Melhor aluno formando dos cursos técnicos', 'Best graduating student in the technical courses'),
  edition: L('2º semestre de 2026', '2nd semester of 2026'),
  school: L('Escola SENAI CT 5.92 – São João da Boa Vista', 'SENAI School CT 5.92 – São João da Boa Vista'),
  /** Data impressa no certificado (AAAA-MM-DD). */
  date: '2026-12-15',
  lead: L(
    'Fui o melhor aluno formando dos cursos técnicos dos SENAI da região de São João da Boa Vista no 2º semestre de 2026.',
    'I was the best graduating student in the technical courses of the SENAI schools in the São João da Boa Vista region in the 2nd semester of 2026.',
  ),
  text: L(
    'O Prêmio Roberto Mange é dado ao melhor aluno dos cursos técnicos dos SENAI da região de São João da Boa Vista. O nome lembra o engenheiro Roberto Mange, um dos fundadores do SENAI. Recebi o prêmio ao concluir o técnico em Desenvolvimento de Sistemas, curso em que o SICAPDA foi o meu projeto integrador.',
    'The Roberto Mange Award goes to the best student in the technical courses of the SENAI schools in the São João da Boa Vista region. It is named after engineer Roberto Mange, one of SENAI’s founders. I received it on completing the technical course in Systems Development, where SICAPDA was my capstone project.',
  ),
  certificate: {
    src: certificate,
    srcMedium: certificateMedium,
    width: 2400,
    height: 1697,
    alt: L(
      'Certificado do Prêmio Roberto Mange concedido a Rian Rafael Alves da Silva, melhor aluno formando dos cursos técnicos do 2º semestre de 2026, Escola SENAI CT 5.92 – São João da Boa Vista, 15 de dezembro de 2026',
      'Roberto Mange Award certificate given to Rian Rafael Alves da Silva, best graduating student in the technical courses of the 2nd semester of 2026, SENAI School CT 5.92 – São João da Boa Vista, December 15, 2026 (in Portuguese)',
    ),
  },
}
