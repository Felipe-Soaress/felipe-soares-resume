import type { Locale } from '../i18n/types';

export interface ResumePdf {
  /** File name inside `public/`, resolved with resolveAssetUrl(). */
  file: string;
  /** Name suggested to the browser when downloading. */
  downloadName: string;
}

export const PROFILE = {
  name: 'Felipe Soares',
  fullName: 'Felipe Soares da Silva',
  email: 'felipe.2013@alunos.utfpr.edu.br',
  linkedin: 'https://www.linkedin.com/in/felipe-soares-dev/',
  github: 'https://github.com/Felipe-Soaress',
  experienceYears: 8,
  commitsCount: 2500,
  reposCount: 30,
  /** Localized PDFs in `public/` served according to the active locale. */
  resumePdf: {
    'en-US': { file: 'felipe-soares-resume-en.pdf', downloadName: 'Felipe-Soares-Resume.pdf' },
    'pt-BR': { file: 'felipe-soares-resume-pt.pdf', downloadName: 'Felipe-Soares-Curriculo.pdf' },
  } satisfies Record<Locale, ResumePdf>,
} as const;
