import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Download,
  Globe,
  Instagram,
  MapPin,
  Monitor,
  X,
} from 'lucide-react';
import { bioConfig, buildWhatsAppLink, downloadFreeEbookGuide } from '../config/bioConfig';
import { EbookCover } from './EbookCover';
import { WhatsAppIcon } from './WhatsAppIcon';

export type ActiveModal = 'booking' | 'ebook' | 'website' | null;

interface BioModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const sheetVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 340, damping: 30 },
  },
  exit: {
    opacity: 0,
    y: 28,
    scale: 0.98,
    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] as const },
  },
};

export function BioModals({ activeModal, onClose }: BioModalsProps) {
  const [modality, setModality] = useState<'presencial' | 'online'>('presencial');
  const [selectedGoalId, setSelectedGoalId] = useState<string>(bioConfig.consultationGoals[0].id);
  const [visitorName, setVisitorName] = useState('');
  const [ebookDownloaded, setEbookDownloaded] = useState(false);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, onClose]);

  useEffect(() => {
    if (activeModal === 'ebook') {
      setEbookDownloaded(false);
    }
  }, [activeModal]);

  const selectedGoal =
    bioConfig.consultationGoals.find((g) => g.id === selectedGoalId) ??
    bioConfig.consultationGoals[0];

  const modalityLabel = modality === 'presencial' ? 'Presencial em Maricá/RJ' : 'On-line';

  const bookingMessage = [
    `Olá Valéria! Vim pelo seu link da bio e gostaria de agendar uma consulta.`,
    visitorName.trim() ? `Meu nome é ${visitorName.trim()}.` : '',
    `Modalidade: ${modalityLabel}.`,
    `Objetivo principal: ${selectedGoal.label}.`,
  ]
    .filter(Boolean)
    .join(' ');

  const ebookWhatsAppMessage =
    'Olá Valéria! Vim pelo seu link da bio e gostaria de receber o seu e-book gratuito de alimentação saudável.';

  const handleDownloadEbook = () => {
    downloadFreeEbookGuide();
    setEbookDownloaded(true);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          key="modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1D2820]/45 backdrop-blur-sm p-0 sm:p-5"
        >
          <motion.div
            key={activeModal}
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={
              activeModal === 'booking'
                ? 'Agendar consulta'
                : activeModal === 'ebook'
                  ? 'Baixar e-book gratuito'
                  : 'Sobre Valéria Veiga e site oficial'
            }
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-[460px] max-h-[90dvh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#F7F4EE] border border-[#DDD7CA] shadow-[0_28px_70px_-18px_rgba(24,36,27,0.35)] px-6 pt-4 pb-7 sm:p-7"
          >
            {/* Mobile grab indicator */}
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-[#CFC9BC] mx-auto mb-4" />

            {/* Close button */}
            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Fechar janela"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#5F665D] hover:text-[#27382B] hover:bg-[#EAE5DA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354C3C]"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {activeModal === 'booking' && (
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#5F665D]">
                  Agendamento rápido · WhatsApp
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#27382B] pr-10">
                  Agende sua consulta
                </h2>
                <p className="mt-1.5 text-sm text-[#5F665D] leading-relaxed">
                  Escolha como prefere ser atendido e seu objetivo para iniciar a conversa já com tudo pronto.
                </p>

                {/* Modality segmented control */}
                <div className="mt-5">
                  <span className="block text-xs font-medium text-[#5F665D] mb-2">
                    Modalidade do atendimento
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#EAE6DC]">
                    <button
                      type="button"
                      onClick={() => setModality('presencial')}
                      className={`relative min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                        modality === 'presencial'
                          ? 'text-[#27382B]'
                          : 'text-[#5F665D] hover:text-[#27382B]'
                      }`}
                    >
                      {modality === 'presencial' && (
                        <motion.span
                          layoutId="modalityIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#F7F4EE] shadow-sm"
                        />
                      )}
                      <MapPin className="relative z-10 w-4 h-4 shrink-0" />
                      <span className="relative z-10">Maricá/RJ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setModality('online')}
                      className={`relative min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                        modality === 'online'
                          ? 'text-[#27382B]'
                          : 'text-[#5F665D] hover:text-[#27382B]'
                      }`}
                    >
                      {modality === 'online' && (
                        <motion.span
                          layoutId="modalityIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#F7F4EE] shadow-sm"
                        />
                      )}
                      <Monitor className="relative z-10 w-4 h-4 shrink-0" />
                      <span className="relative z-10">On-line</span>
                    </button>
                  </div>
                </div>

                {/* Goal Selection */}
                <div className="mt-5">
                  <span className="block text-xs font-medium text-[#5F665D] mb-2">
                    Qual é o seu principal objetivo?
                  </span>
                  <div className="space-y-2">
                    {bioConfig.consultationGoals.map((goal) => {
                      const active = goal.id === selectedGoalId;
                      return (
                        <motion.button
                          key={goal.id}
                          type="button"
                          onClick={() => setSelectedGoalId(goal.id)}
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.99 }}
                          className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                            active
                              ? 'bg-[#EAE6DC]/90 border-[#354C3C] text-[#27382B]'
                              : 'bg-[#F7F4EE] border-[#DCD7CC] text-[#27382B] hover:border-[#B6C0B2]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold leading-snug">{goal.label}</p>
                            <p className="text-xs text-[#5F665D] mt-0.5">{goal.summary}</p>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              active
                                ? 'bg-[#354C3C] border-[#354C3C] text-white'
                                : 'border-[#C5C0B4]'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 stroke-[2.5]" />}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional name */}
                <div className="mt-4">
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#5F665D] mb-1.5"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Como prefere ser chamado(a)?"
                    className="w-full h-11 px-3.5 rounded-xl bg-white/75 border border-[#DCD7CC] text-sm text-[#27382B] placeholder:text-[#8E938B] focus:outline-none focus:border-[#354C3C] transition-colors"
                  />
                </div>

                {/* Primary WhatsApp CTA */}
                <motion.a
                  href={buildWhatsAppLink(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  className="mt-6 w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#354C3C] hover:bg-[#2C4032] text-[#FAF8F4] font-display font-semibold text-sm flex items-center justify-center gap-2.5 shadow-[0_12px_28px_-10px_rgba(39,56,43,0.45)] transition-colors"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Confirmar horário pelo WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </motion.a>
              </div>
            )}

            {activeModal === 'ebook' && (
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#5F665D]">
                  {bioConfig.ebook.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#27382B] pr-10">
                  {bioConfig.ebook.title}
                </h2>

                <div className="mt-5 flex items-center gap-4">
                  <EbookCover size="compact" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#27382B] leading-snug">
                      Refeições Saudáveis sem Dietas Restritivas
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5F665D] leading-relaxed">
                      Material prático preparado por Valéria Veiga para seguidores que querem resultados reais no dia a dia.
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E2DDD2] divide-y divide-[#E7E2D8]">
                  {bioConfig.ebook.chapters.map((chapter, index) => (
                    <motion.div
                      key={chapter.number}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * index, duration: 0.28 }}
                      className="py-3 flex items-start gap-3"
                    >
                      <span className="font-display text-xs font-bold text-[#354C3C] tabular-nums pt-0.5 shrink-0">
                        {chapter.number}.
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#27382B] leading-snug">
                          {chapter.title}
                        </p>
                        <p className="text-xs text-[#5F665D] mt-0.5 leading-relaxed">
                          {chapter.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 space-y-2.5">
                  {bioConfig.ebookExternalUrl ? (
                    <motion.a
                      href={bioConfig.ebookExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#354C3C] hover:bg-[#2C4032] text-[#FAF8F4] font-display font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Abrir e baixar e-book grátis</span>
                    </motion.a>
                  ) : (
                    <motion.button
                      type="button"
                      onClick={handleDownloadEbook}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#354C3C] hover:bg-[#2C4032] text-[#FAF8F4] font-display font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_12px_28px_-10px_rgba(39,56,43,0.42)]"
                    >
                      {ebookDownloaded ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>E-book baixado! Clique para baixar novamente</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 shrink-0" />
                          <span>Baixar e-book gratuito agora</span>
                        </>
                      )}
                    </motion.button>
                  )}

                  <motion.a
                    href={buildWhatsAppLink(ebookWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-[#DCD7CC] bg-[#F7F4EE] hover:bg-white/80 text-[#27382B] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-[18px] h-[18px] text-[#354C3C] shrink-0" />
                    <span>Pedir o PDF também pelo WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            )}

            {activeModal === 'website' && (
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#5F665D]">
                  {bioConfig.name} · {bioConfig.award}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#27382B] pr-10">
                  Conheça meu trabalho
                </h2>
                <p className="mt-1.5 text-sm text-[#5F665D] leading-relaxed">
                  Acompanhamento nutricional individualizado focado em saúde, estética e performance — sem dietas restritivas.
                </p>

                <div className="mt-5 border-t border-[#E2DDD2] divide-y divide-[#E7E2D8]">
                  {bioConfig.specialties.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * index, duration: 0.28 }}
                      className="py-3.5"
                    >
                      <h3 className="font-display text-sm font-bold text-[#27382B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#5F665D] leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#5F665D]">
                  Atendimento presencial em Maricá/RJ e consultas on-line para todo o Brasil.
                </p>

                <div className="mt-5 space-y-2.5">
                  <motion.a
                    href={bioConfig.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#354C3C] hover:bg-[#2C4032] text-[#FAF8F4] font-display font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_12px_28px_-10px_rgba(39,56,43,0.42)] transition-colors"
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>Acessar site ({bioConfig.websiteDisplay})</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </motion.a>

                  <motion.a
                    href={bioConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-[#DCD7CC] bg-[#F7F4EE] hover:bg-white/80 text-[#27382B] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#354C3C] shrink-0" />
                    <span>Ver perfil no Instagram ({bioConfig.handle})</span>
                  </motion.a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
