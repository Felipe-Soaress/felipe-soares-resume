import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { resolveAssetUrl } from '../../utils/assets';
import { HERO_ITEM_VARIANTS } from '../../utils/motion';
import { GitHubIcon, LinkedInIcon } from '../icons/SocialIcons';
import { HeroArtwork } from '../illustrations/HeroArtwork';
import { ExternalLink } from '../ui/ExternalLink';
import { iconActionClassName } from '../ui/IconAction';

export function Hero() {
  const { locale, t } = useLanguage();
  const resume = PROFILE.resumePdf[locale];
  const resumeHref = resolveAssetUrl(resume.file);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="studio-atmosphere relative overflow-x-clip py-12 sm:py-16 lg:py-20"
    >
      <div className="container-page relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              variants={HERO_ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-line-strong bg-[var(--bg-header)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-fg-secondary backdrop-blur-md tabular-nums"
            >
              <span className="h-2 w-2 rounded-full bg-status shadow-[0_0_8px_var(--status-dot)]" aria-hidden="true" />
              <span className="text-fg">{t.hero.badge(PROFILE.experienceYears)}</span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span>{t.hero.location}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={HERO_ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="tracking-[-0.032em]"
            >
              <span className="block text-4xl font-extrabold text-fg sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                {PROFILE.name}
              </span>
              <span className="mt-1.5 block text-2xl font-bold text-fg-secondary sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]">
                {t.hero.titleLead} <span className="text-gradient">{t.hero.titleAccent}</span>
              </span>
            </motion.h1>

            <motion.p
              variants={HERO_ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="mt-5 max-w-[50ch] text-base leading-relaxed text-fg-secondary sm:text-[17px]"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              variants={HERO_ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              custom={0.15}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="cta-primary group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold sm:px-6 sm:py-3"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                />
              </a>

              <a
                href={resumeHref}
                download={resume.downloadName}
                className="pressable inline-flex items-center gap-2 rounded-xl border border-line-strong bg-[var(--bg-header)] px-5 py-2.5 text-sm font-medium text-fg backdrop-blur-md hover:border-line-accent hover:bg-elevated-hover sm:py-3"
              >
                <Download aria-hidden="true" className="h-4 w-4 text-accent" />
                <span>{t.hero.ctaResume}</span>
              </a>

              <div className="flex items-center gap-2">
                <ExternalLink
                  href={PROFILE.github}
                  ariaLabel={t.contact.github}
                  className={iconActionClassName('md', 'rounded-xl')}
                >
                  <GitHubIcon className="h-4 w-4" />
                </ExternalLink>

                <ExternalLink
                  href={PROFILE.linkedin}
                  ariaLabel={t.contact.linkedin}
                  className={iconActionClassName('md', 'rounded-xl')}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </ExternalLink>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={HERO_ITEM_VARIANTS}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="lg:col-span-6"
          >
            <HeroArtwork />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
