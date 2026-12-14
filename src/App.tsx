import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ChevronRight,
  Download,
  Globe,
  Instagram,
  Share2,
} from 'lucide-react';
import { bioConfig, buildWhatsAppLink } from './config/bioConfig';
import { EbookCover } from './components/EbookCover';
import { ActiveModal, BioModals } from './components/BioModals';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const smoothEase = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.14,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: smoothEase,
    },
  },
};

const headlineWords = ['Resultados', 'reais', 'sem', 'dietas', 'restritivas.'];

export default function App() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = currentUrl;
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = currentUrl;
  }, []);

  const directWhatsAppUrl = buildWhatsAppLink(
    'Olá Valéria! Vim pelo seu link da bio e gostaria de tirar uma dúvida sobre o atendimento.'
  );

  const handleCopyShareLink = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${bioConfig.name} — Nutricionista Esportiva e Estética`,
          text: 'Especialista em Ortomolecular e Fitoterapia. Agende sua consulta (Maricá/RJ e on-line) ou baixe o e-book grátis:',
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2400);
      } catch {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2400);
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full bg-botanical-canvas text-[#27382B] overflow-x-hidden flex items-center justify-center sm:py-8 sm:px-5 lg:py-10 lg:px-8">
        {/* Soft ambient floating organic forms in desktop background */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full bg-[#354C3C]/[0.05] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -16, 0], y: [0, 16, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none fixed -bottom-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#9BB094]/[0.12] blur-3xl"
        />

        {/* Main Link-in-Bio Frame: 1:1 vertical card on mobile, balanced 2-column editorial studio on desktop */}
        <motion.main
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="relative z-10 w-full max-w-[440px] lg:max-w-[960px] min-h-dvh sm:min-h-0 bg-[#F7F4EE] sm:rounded-[34px] sm:border sm:border-[#DDD7CA] sm:shadow-[0_28px_72px_-28px_rgba(39,56,43,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* LEFT / TOP HERO PORTRAIT */}
          <motion.section
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="relative lg:col-span-5 px-3.5 pt-3.5 lg:p-4 flex flex-col"
          >
            <div className="relative w-full aspect-[4/3.65] sm:aspect-[4/3.5] lg:aspect-auto lg:h-full lg:min-h-[640px] rounded-[24px] overflow-hidden bg-[#E6E0D4] group">
              {!photoError ? (
                <motion.img
                  src={bioConfig.photoUrl}
                  alt={bioConfig.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.05, ease: smoothEase }}
                  className="w-full h-full object-cover object-[center_16%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#DCE5D5] to-[#C8D4BF] text-[#27382B] p-6 text-center">
                  <span className="font-display text-2xl font-bold">{bioConfig.name}</span>
                  <span className="mt-1 text-sm text-[#4F5D51]">{bioConfig.profession}</span>
                </div>
              )}

              {/* Subtle entrance light sheen across portrait */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-120%', opacity: 0.6 }}
                animate={{ x: '160%', opacity: 0 }}
                transition={{ duration: 1.35, delay: 0.35, ease: smoothEase }}
                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              />

              {/* Subtle share link button (top right corner) */}
              <motion.button
                type="button"
                onClick={handleCopyShareLink}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Compartilhar link da bio"
                className="absolute top-3 right-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#F7F4EE]/85 backdrop-blur-md text-[#27382B] border border-white/60 shadow-sm hover:bg-[#F7F4EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedLink ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      <Check className="w-4 h-4 text-[#354C3C] stroke-[2.5]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="share"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      <Share2 className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Copied link inline feedback toast */}
              <AnimatePresence>
                {copiedLink && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-3.5 right-16 px-3 py-2 rounded-xl bg-[#27382B]/90 backdrop-blur-md text-[#F7F4EE] text-xs font-medium shadow-md whitespace-nowrap"
                  >
                    Link copiado
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Measured bottom scrim with identity details on desktop editorial column */}
              <div className="hidden lg:flex absolute inset-x-0 bottom-0 pt-20 pb-5 px-5 bg-gradient-to-t from-[#1B281F]/85 via-[#1B281F]/40 to-transparent flex-col justify-end text-[#FAF8F4]">
                <p className="font-display text-lg font-bold tracking-tight">
                  {bioConfig.name}
                </p>
                <p className="mt-0.5 text-xs text-[#E7EAE3]/90">
                  {bioConfig.handle} · {bioConfig.award}
                </p>
              </div>
            </div>
          </motion.section>

          {/* RIGHT / MAIN BIO CONTENT & LINKS */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 px-5 pt-5 pb-7 sm:px-7 sm:pt-6 sm:pb-8 lg:px-9 lg:py-8 flex flex-col justify-between"
          >
            <div>
              {/* Kicker metadata (clean unboxed text with subtle separators) */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-[11.5px] sm:text-xs font-medium tracking-[0.07em] text-[#555E53]"
              >
                {bioConfig.kickerItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span>{item}</span>
                    {idx < bioConfig.kickerItems.length - 1 && (
                      <span aria-hidden="true" className="text-[#9BA396]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </motion.div>

              {/* Editorial Display Headline with word-by-word masked animation */}
              <motion.h1
                variants={itemVariants}
                className="mt-2.5 text-center lg:text-left font-display text-[29px] sm:text-[32px] lg:text-[34px] font-bold tracking-[-0.025em] leading-[1.14] text-[#27382B] text-balance"
              >
                {headlineWords.map((word, index) => (
                  <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom mr-[0.24em] last:mr-0">
                    <motion.span
                      className="inline-block"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.22 + index * 0.055,
                        ease: smoothEase,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="mt-2.5 text-center lg:text-left text-[14.5px] sm:text-[15px] leading-[1.55] text-[#5F665D] max-w-[38ch] mx-auto lg:mx-0"
              >
                {bioConfig.subtitle}
              </motion.p>

              {/* LINKS STACK */}
              <div className="mt-6 space-y-3.5">
                {/* 1. PRIMARY CTA: Agende sua consulta */}
                <motion.div variants={itemVariants}>
                  <motion.button
                    type="button"
                    onClick={() => setActiveModal('booking')}
                    whileHover="hover"
                    whileTap={{ scale: 0.985 }}
                    initial="rest"
                    animate="rest"
                    className="group relative w-full min-h-[76px] px-5 py-4 rounded-[22px] bg-[#354C3C] hover:bg-[#2C4032] text-[#FAF8F4] text-left flex items-center gap-4 overflow-hidden shadow-[0_14px_30px_-14px_rgba(39,56,43,0.48)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                  >
                    {/* Periodic subtle light sweep across primary CTA */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: '-130%' }}
                      animate={{ x: '230%' }}
                      transition={{
                        repeat: Infinity,
                        repeatDelay: 4.8,
                        duration: 1.4,
                        ease: smoothEase,
                      }}
                      className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/14 to-transparent -skew-x-12"
                    />

                    <motion.span
                      variants={{
                        rest: { rotate: 0, scale: 1 },
                        hover: { rotate: -6, scale: 1.08 },
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0"
                    >
                      <CalendarCheck className="w-5 h-5 text-[#FAF8F4]" />
                    </motion.span>

                    <span className="flex-1 min-w-0">
                      <span className="block font-display text-[17px] font-bold tracking-[-0.01em] leading-snug text-white">
                        Agende sua consulta
                      </span>
                      <span className="block text-[13px] text-[#DCE4DC] mt-0.5 truncate">
                        Vamos cuidar da sua saúde? · {bioConfig.locations}
                      </span>
                    </span>

                    <motion.span
                      variants={{
                        rest: { x: 0, y: 0 },
                        hover: { x: 3, y: -3 },
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="shrink-0 text-[#E6ECE5]"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </motion.div>

                {/* 2. FEATURED E-BOOK CARD */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: smoothEase }}
                  className="rounded-[24px] bg-[#E8E5DC] p-4 sm:p-[18px] border border-[#DFDBD0]/80"
                >
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveModal('ebook')}
                      aria-label="Abrir prévia do e-book gratuito"
                      className="shrink-0 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                    >
                      <EbookCover />
                    </button>

                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold tracking-[0.08em] text-[#5B6459]">
                        {bioConfig.ebook.eyebrow}
                      </p>
                      <h2 className="mt-1 font-display text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] leading-tight text-[#27382B]">
                        {bioConfig.ebook.title}
                      </h2>
                      <p className="mt-1.5 text-[13.5px] leading-[1.45] text-[#5B6259]">
                        {bioConfig.ebook.description}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => setActiveModal('ebook')}
                    whileHover="hover"
                    whileTap={{ scale: 0.985 }}
                    initial="rest"
                    animate="rest"
                    className="mt-3.5 w-full min-h-[46px] px-4 py-2.5 rounded-[14px] bg-[#F7F4EE] hover:bg-white text-[#27382B] font-display text-[14.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_2px_10px_-4px_rgba(39,56,43,0.12)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                  >
                    <motion.span
                      variants={{
                        rest: { y: 0 },
                        hover: { y: 2 },
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                      className="inline-flex"
                    >
                      <Download className="w-4 h-4 text-[#354C3C]" />
                    </motion.span>
                    <span>{bioConfig.ebook.ctaLabel}</span>
                  </motion.button>
                </motion.div>

                {/* 3. SECONDARY LINK: Fale comigo no WhatsApp */}
                <motion.div variants={itemVariants}>
                  <motion.a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover="hover"
                    whileTap={{ scale: 0.985 }}
                    initial="rest"
                    animate="rest"
                    className="w-full min-h-[68px] px-5 py-3.5 rounded-[20px] bg-[#F7F4EE] hover:bg-[#FCFBF8] border border-[#DCD7CC] hover:border-[#BFC7BA] text-[#27382B] flex items-center gap-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                  >
                    <motion.span
                      variants={{
                        rest: { scale: 1, rotate: 0 },
                        hover: { scale: 1.1, rotate: -6 },
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="w-9 h-9 rounded-full bg-[#ECE8DE] flex items-center justify-center shrink-0 text-[#354C3C]"
                    >
                      <WhatsAppIcon className="w-[19px] h-[19px]" />
                    </motion.span>

                    <span className="flex-1 min-w-0">
                      <span className="block font-display text-[15.5px] font-semibold leading-snug text-[#27382B]">
                        Fale comigo no WhatsApp
                      </span>
                      <span className="block text-[13px] text-[#666D64] mt-0.5">
                        Informações e dúvidas
                      </span>
                    </span>

                    <motion.span
                      variants={{
                        rest: { x: 0 },
                        hover: { x: 4 },
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="shrink-0 text-[#5F665D]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.span>
                  </motion.a>
                </motion.div>

                {/* 4. SECONDARY LINK: Conheça meu site / trabalho */}
                <motion.div variants={itemVariants}>
                  <motion.button
                    type="button"
                    onClick={() => setActiveModal('website')}
                    whileHover="hover"
                    whileTap={{ scale: 0.985 }}
                    initial="rest"
                    animate="rest"
                    className="w-full min-h-[64px] px-5 py-3.5 rounded-[20px] bg-[#F7F4EE] hover:bg-[#FCFBF8] border border-[#DCD7CC] hover:border-[#BFC7BA] text-[#27382B] text-left flex items-center gap-4 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                  >
                    <motion.span
                      variants={{
                        rest: { scale: 1, rotate: 0 },
                        hover: { scale: 1.1, rotate: 12 },
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                      className="w-9 h-9 rounded-full bg-[#ECE8DE] flex items-center justify-center shrink-0 text-[#354C3C]"
                    >
                      <Globe className="w-[18px] h-[18px]" />
                    </motion.span>

                    <span className="flex-1 min-w-0">
                      <span className="block font-display text-[15.5px] font-semibold leading-snug text-[#27382B]">
                        Conheça meu site
                      </span>
                      <span className="block text-[13px] text-[#666D64] mt-0.5">
                        Especialidades e atendimento
                      </span>
                    </span>

                    <motion.span
                      variants={{
                        rest: { x: 0 },
                        hover: { x: 4 },
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="shrink-0 text-[#5F665D]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </motion.div>
              </div>
            </div>

            {/* FOOTER: Social icon bar & quiet credentials */}
            <motion.footer
              variants={itemVariants}
              className="mt-7 pt-4 border-t border-[#E6E1D6] flex flex-col items-center lg:flex-row lg:justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <motion.a
                  href={bioConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${bioConfig.handle}`}
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#354C3C] hover:bg-[#E8E5DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                >
                  <Instagram className="w-[21px] h-[21px]" />
                </motion.a>

                <motion.a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar no WhatsApp"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#354C3C] hover:bg-[#E8E5DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                >
                  <WhatsAppIcon className="w-[22px] h-[22px]" />
                </motion.a>

                <motion.a
                  href={bioConfig.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Acessar site oficial"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#354C3C] hover:bg-[#E8E5DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
                >
                  <Globe className="w-[21px] h-[21px]" />
                </motion.a>
              </div>

              <p className="text-center lg:text-right text-[12.5px] text-[#757C73]">
                <span>{bioConfig.name}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span>{bioConfig.profession}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span>{bioConfig.award}</span>
              </p>
            </motion.footer>
          </motion.section>
        </motion.main>

        {/* Interactive Animated Sheets */}
        <BioModals activeModal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
