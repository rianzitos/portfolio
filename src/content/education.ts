import { L, type Localized, type Text } from '../i18n'
import { award } from './award'

/** Formação acadêmica. Sem datas inventadas: preencha `period` só quando tiver certeza. */
export interface EducationItem {
  title: Localized
  institution: string
  status: 'andamento' | 'concluido'
  period?: Text
  description: Localized
  /** Selo de destaque (prêmio), com link para a seção do prêmio. */
  badge?: { label: Localized; href: string }
  link?: { href: string; label: Localized }
}

export const education: EducationItem[] = [
  {
    title: L('Técnico em Desenvolvimento de Sistemas', 'Technical course in Systems Development'),
    institution: 'SENAI',
    status: 'concluido',
    period: L('2º semestre de 2026 · 1.200 horas', '2nd semester of 2026 · 1,200 hours'),
    description: L(
      'Desenvolvimento web, banco de dados, integração de sistemas, interfaces e aplicativos mobile. O projeto integrador (TCC) foi o SICAPDA. Formado como o melhor aluno dos cursos técnicos dos SENAI da região de São João da Boa Vista no semestre.',
      'Web development, databases, systems integration, interfaces and mobile apps. The capstone project was SICAPDA. Graduated as the best student in the technical courses of the SENAI schools in the São João da Boa Vista region that semester.',
    ),
    badge: { label: award.short, href: '#premio' },
    link: { href: '#sicapda', label: L('Ver o projeto integrador', 'See the capstone project') },
  },
  {
    title: L('Ensino Médio', 'High school'),
    institution: 'SESI',
    status: 'concluido',
    period: '2026',
    description: L('Cursado em paralelo ao técnico do SENAI.', 'Taken alongside the SENAI technical course.'),
  },
]
