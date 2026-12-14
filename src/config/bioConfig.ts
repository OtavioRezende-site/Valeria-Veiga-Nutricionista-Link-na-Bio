export interface ConsultationGoal {
  id: string;
  label: string;
  summary: string;
}

export interface SpecialtyItem {
  title: string;
  description: string;
}

export const bioConfig = {
  // Identidade e foto oficial enviada pela cliente
  name: 'Valéria Veiga',
  handle: '@valnutriveiga',
  profession: 'Nutricionista',
  award: 'Destaque Maricá 2025',
  photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/file_000000007a6c820e979b23d404539e5c_bc3ae7c7.png`,
  photoAlt: 'Valéria Veiga, nutricionista esportiva e estética, segurando uma tigela de frutas frescas',

  // Textos principais da página /bio
  kickerItems: ['Esportiva', 'Estética', 'Ortomolecular', 'Fitoterapia'],
  headline: 'Resultados reais sem dietas restritivas.',
  subtitle:
    'Uma alimentação que respeita sua rotina, seus objetivos e sua individualidade — atendimento em Maricá/RJ e on-line.',
  locations: 'Maricá/RJ e On-line',

  // Links oficiais (edite websiteUrl e ebookPdfUrl quando subir no domínio final)
  whatsappNumber: '5521983970778',
  whatsappBaseUrl: 'https://wa.me/5521983970778',
  instagramUrl: 'https://www.instagram.com/valnutriveiga/',
  websiteUrl: 'https://valnutriveiga.com.br',
  websiteDisplay: 'valnutriveiga.com.br',
  /**
   * Caso já tenha o link direto de um PDF hospedado (Google Drive, Hotmart, domínio próprio),
   * basta preencher abaixo. Quando vazio, o botão gera e baixa o guia gratuito em HTML pronto para leitura/impressão.
   */
  ebookExternalUrl: '',

  // Informações do e-book gratuito
  ebook: {
    eyebrow: 'Presente para você',
    title: 'Meu e-book gratuito',
    description: 'Seu primeiro passo para uma alimentação mais saudável e sem restrições.',
    ctaLabel: 'Baixar e-book grátis',
    coverTitle: 'REFEIÇÕES SAUDÁVEIS',
    coverAuthor: 'POR VALÉRIA VEIGA',
    coverEdition: 'GUIA PRÁTICO · VOL. 1',
    chapters: [
      {
        number: '01',
        title: 'Base de uma rotina sem dietas restritivas',
        detail: 'Como montar pratos equilibrados que geram saciedade, energia e constância.',
      },
      {
        number: '02',
        title: 'Combinações inteligentes para treino e estética',
        detail: 'Opções práticas de café da manhã, almoço, lanches e pré-treino com alimentos reais.',
      },
      {
        number: '03',
        title: 'Fitoterapia e hábitos que potencializam resultados',
        detail: 'Chás, hidratação estratégica e ajustes simples que respeitam seu metabolismo.',
      },
      {
        number: '04',
        title: 'Lista de compras descomplicada',
        detail: 'Guia rápido de mercado para economizar tempo e manter a semana organizada.',
      },
    ],
  },

  // Especialidades apresentadas na bio e no modal "Conheça meu site"
  specialties: [
    {
      title: 'Nutrição Esportiva',
      description: 'Estratégias nutricionais para ganho de massa, performance, recuperação e composição corporal.',
    },
    {
      title: 'Nutrição Estética',
      description: 'Cuidado de dentro para fora para saúde da pele, redução de inflamação e bem-estar duradouro.',
    },
    {
      title: 'Ortomolecular & Fitoterapia',
      description: 'Suplementação individualizada e ativos naturais alinhados à sua bioquímica e rotina.',
    },
  ] as SpecialtyItem[],

  // Opções para o agendamento rápido integrado ao WhatsApp
  consultationGoals: [
    {
      id: 'esportiva',
      label: 'Nutrição Esportiva',
      summary: 'Performance, hipertrofia e definição',
    },
    {
      id: 'estetica',
      label: 'Nutrição Estética',
      summary: 'Emagrecimento leve, pele e desinflamação',
    },
    {
      id: 'ortomolecular',
      label: 'Ortomolecular & Fitoterapia',
      summary: 'Equilíbrio metabólico, disposição e saúde integral',
    },
    {
      id: 'reeducacao',
      label: 'Alimentação sem restrições',
      summary: 'Rotina saudável, prática e sustentável',
    },
  ] as ConsultationGoal[],
};

export function buildWhatsAppLink(message: string): string {
  return `${bioConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function downloadFreeEbookGuide(): void {
  const htmlContent = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Refeições Saudáveis — Guia Prático | Valéria Veiga Nutricionista</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #F7F4EE; color: #27382B; margin: 0; padding: 40px 20px; line-height: 1.65; }
    .container { max-width: 700px; margin: 0 auto; background: #FFFFFF; border: 1px solid #DCD7CC; border-radius: 24px; padding: 40px; }
    .kicker { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #5F665D; margin-bottom: 8px; }
    h1 { font-size: 30px; margin: 0 0 12px; color: #27382B; }
    .lead { color: #5F665D; font-size: 16px; margin-bottom: 32px; }
    .chapter { border-top: 1px solid #ECE7DC; padding: 20px 0; }
    .chapter h2 { font-size: 18px; margin: 0 0 8px; color: #354C3C; }
    .chapter p { margin: 0; color: #4A5449; font-size: 15px; }
    .tip { background: #F7F4EE; border-radius: 16px; padding: 18px 20px; margin-top: 24px; font-size: 14px; color: #354C3C; }
    .footer { margin-top: 32px; padding-top: 20px; border-top: 1px solid #ECE7DC; font-size: 13px; color: #5F665D; }
    a { color: #354C3C; font-weight: 600; }
  </style>
</head>
<body>
  <main class="container">
    <div class="kicker">Presente exclusivo para seguidores · @valnutriveiga</div>
    <h1>Refeições Saudáveis sem Dietas Restritivas</h1>
    <p class="lead">Por Valéria Veiga — Nutricionista Esportiva e Estética · Especialista em Ortomolecular e Fitoterapia (Maricá/RJ e On-line).</p>

    <section class="chapter">
      <h2>01. A base de resultados reais</h2>
      <p>Resultados sustentáveis nascem da constância, não do radicalismo. Combine em cada refeição principal uma fonte de proteína de qualidade, carboidratos naturais ajustados à sua rotina, gorduras boas e fibras coloridas.</p>
    </section>

    <section class="chapter">
      <h2>02. Combinações inteligentes para o dia a dia</h2>
      <p><strong>Café da manhã:</strong> Iogurte natural ou ovos mexidos + frutas frescas (morango, kiwi ou manga) + sementes de chia ou aveia.<br/>
      <strong>Almoço e jantar:</strong> Metade do prato em vegetais variados, um quarto em proteína magra (frango, peixe, carne magra ou leguminosas) e um quarto em carboidrato complexo.<br/>
      <strong>Lanches práticos:</strong> Fruta com castanhas, sanduíche natural rico em proteínas ou vitamina funcional no pré/pós-treino.</p>
    </section>

    <section class="chapter">
      <h2>03. Fitoterapia e hidratação estratégica</h2>
      <p>Calcule aproximadamente 35 ml de água por quilo de peso ao dia. Infusões naturais como hortelã, camomila, gengibre ou hibisco (avaliados de forma individualizada) ajudam na digestão, no conforto intestinal e na disposição diária.</p>
    </section>

    <section class="chapter">
      <h2>04. Lista de compras descomplicada</h2>
      <p>Mantenha sempre em casa 3 tipos de frutas da estação, 3 opções de vegetais fáceis de preparar, ovos, proteínas já porcionadas, azeite extravirgem, aveia e temperos naturais (cúrcuma, orégano, alecrim, alho e limão).</p>
    </section>

    <div class="tip">
      <strong>Quer um plano alimentar 100% personalizado para seus exames, treinos e objetivos?</strong><br/>
      Agende sua consulta presencial em Maricá/RJ ou on-line pelo WhatsApp:
      <a href="${bioConfig.whatsappBaseUrl}">wa.me/5521983970778</a>
    </div>

    <div class="footer">
      Valéria Veiga · Nutricionista · Destaque Maricá 2025 · Instagram: ${bioConfig.handle}
    </div>
  </main>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Ebook-Gratuito-Valeria-Veiga-Nutricionista.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
