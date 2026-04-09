import { useEffect, useRef, useState } from 'react';
import { GLSLHills } from '@/components/ui/glsl-hills';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

function useScrollInView(threshold = 0.2) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

const pillars = [
  {
    number: '01',
    title: 'Infraestrutura de IA',
    description: 'Arquitetura robusta, bancos de dados otimizados e orquestração de modelos para sistemas que escalam sem atrito.',
    tags: ['Arquitetura', 'Banco de dados', 'Orquestração'],
  },
  {
    number: '02',
    title: 'Agentes Inteligentes',
    description: 'Agentes que operam de forma autônoma — atendimento ao cliente, qualificação de leads e suporte técnico 24/7.',
    tags: ['Atendimento', 'Vendas', 'Suporte'],
  },
  {
    number: '03',
    title: 'Automação',
    description: 'Eliminação de processos manuais e integração entre sistemas legados e plataformas modernas.',
    tags: ['Processos internos', 'Integração de sistemas'],
  },
  {
    number: '04',
    title: 'Produtos & SaaS',
    description: 'Desenvolvimento de produtos próprios e white-label. Do concept ao deploy em produção.',
    tags: ['Barber PRO', 'APP AG LABS'],
  },
];

const steps = [
  {
    step: '01',
    title: 'Diagnóstico do negócio',
    description: 'Mapeamos processos, gargalos e oportunidades. Entendemos antes de propor.',
  },
  {
    step: '02',
    title: 'Arquitetura da solução',
    description: 'Desenhamos a solução técnica mais adequada para a sua realidade e escala.',
  },
  {
    step: '03',
    title: 'Implementação',
    description: 'Construímos, testamos e fazemos o deploy. Velocidade sem abrir mão da qualidade.',
  },
  {
    step: '04',
    title: 'Operação e evolução',
    description: 'Monitoramos, otimizamos e evoluímos continuamente. A solução cresce com o negócio.',
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const heroText = useScrollInView(0.1);
  const pillarsSection = useScrollInView(0.1);
  const processSection = useScrollInView(0.1);
  const ctaSection = useScrollInView(0.2);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050508] text-white overflow-x-hidden">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050508]/90 backdrop-blur border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[#2196F3] font-bold text-lg tracking-tight font-[Space_Grotesk]">AG</span>
            <span className="text-white/80 font-semibold text-lg tracking-widest font-[Space_Grotesk]">LABS</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/50">
            <a href="#pillars" className="hover:text-white transition-colors">Soluções</a>
            <a href="#process" className="hover:text-white transition-colors">Processo</a>
            <a href="#contact" className="hover:text-white transition-colors">Contato</a>
          </nav>
          <a
            href="#contact"
            data-testid="button-nav-cta"
            className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full border border-[#2196F3]/40 text-[#2196F3] text-sm font-medium hover:bg-[#2196F3]/10 transition-all"
          >
            Falar com a AG LABS
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <GLSLHills width="100%" height="100%" speed={0.4} />
        </div>
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#050508]/60 via-transparent to-[#050508]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 z-[2] bg-gradient-to-t from-[#050508] to-transparent" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto" ref={heroText.ref}>
          <motion.div
            initial="hidden"
            animate={heroText.inView ? 'visible' : 'hidden'}
            variants={fadeIn}
          >
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[#2196F3] text-xs tracking-[0.3em] uppercase font-medium mb-6"
            >
              Infraestrutura de IA
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Sistemas de IA que automatizam,{' '}
              <span className="text-[#2196F3]">escalam</span> e operam negócios
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Automações, agentes inteligentes, SaaS e sistemas sob medida para empresas
              que querem crescer com eficiência.
            </motion.p>
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 items-center justify-center"
            >
              <a
                href="#contact"
                data-testid="button-hero-cta"
                className="px-8 py-3.5 bg-[#2196F3] text-white rounded-full font-semibold text-sm hover:bg-[#1976D2] transition-all shadow-lg shadow-[#2196F3]/20 hover:shadow-[#2196F3]/40"
              >
                Falar com a AG LABS
              </a>
              <a
                href="#pillars"
                data-testid="button-hero-learn"
                className="px-8 py-3.5 border border-white/10 text-white/70 rounded-full font-medium text-sm hover:border-white/30 hover:text-white transition-all"
              >
                Ver soluções
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/20 animate-pulse" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '4', label: 'Verticais de atuação' },
            { value: '100%', label: 'Sistemas sob medida' },
            { value: '24/7', label: 'Agentes em operação' },
            { value: 'v0→prod', label: 'Velocidade de entrega' },
          ].map((stat) => (
            <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.replace(/\s+/g, '-').toLowerCase()}`}>
              <div className="text-2xl md:text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {stat.value}
              </div>
              <div className="text-white/40 text-xs tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section id="pillars" className="py-28 px-6 max-w-7xl mx-auto" ref={pillarsSection.ref}>
        <motion.div
          initial="hidden"
          animate={pillarsSection.inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="mb-16"
        >
          <p className="text-[#2196F3] text-xs tracking-[0.3em] uppercase font-medium mb-4">O que construímos</p>
          <h2
            className="text-3xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Construímos a infraestrutura de IA<br />
            <span className="text-white/40">por trás de empresas modernas</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              custom={i}
              initial="hidden"
              animate={pillarsSection.inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              data-testid={`pillar-${pillar.number}`}
              className="bg-[#050508] p-8 lg:p-10 hover:bg-white/[0.03] transition-colors group"
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="text-[#2196F3]/30 text-sm font-mono font-medium">{pillar.number}</span>
                <div className="w-5 h-5 rounded-full border border-[#2196F3]/30 group-hover:border-[#2196F3]/60 transition-colors mt-0.5 flex-shrink-0" />
              </div>
              <h3
                className="text-xl lg:text-2xl font-semibold text-white mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {pillar.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed mb-6">{pillar.description}</p>
              <div className="flex flex-wrap gap-2">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/8 text-white/50 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-28 bg-white/[0.015] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12" ref={processSection.ref}>
          <motion.div
            initial="hidden"
            animate={processSection.inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="mb-16"
          >
            <p className="text-[#2196F3] text-xs tracking-[0.3em] uppercase font-medium mb-4">Como funciona</p>
            <h2
              className="text-3xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Do diagnóstico <span className="text-white/40">à operação</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#2196F3]/20 via-[#2196F3]/40 to-[#2196F3]/20" />
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i}
                initial="hidden"
                animate={processSection.inView ? 'visible' : 'hidden'}
                variants={fadeUp}
                data-testid={`step-${step.step}`}
                className="relative"
              >
                <div className="w-14 h-14 rounded-full bg-[#2196F3]/10 border border-[#2196F3]/30 flex items-center justify-center mb-6 relative z-10">
                  <span className="text-[#2196F3] font-mono font-semibold text-sm">{step.step}</span>
                </div>
                <h3
                  className="text-lg font-semibold text-white mb-3"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {step.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS HIGHLIGHT */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              label: 'Produto',
              name: 'Barber PRO',
              description: 'Sistema de gestão e automação para barbearias. Agendamento, CRM, fidelização e operação toda no automático.',
              accent: '#2196F3',
            },
            {
              label: 'Em breve',
              name: 'APP AG LABS',
              description: 'Plataforma de mídia generativa. Criação de conteúdo, automação de marketing e inteligência criativa em escala.',
              accent: '#00E5FF',
            },
          ].map((product, i) => (
            <motion.div
              key={product.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              data-testid={`product-${product.name.replace(/\s+/g, '-').toLowerCase()}`}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-8 lg:p-10 hover:border-white/15 transition-all group relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at top left, ${product.accent}08 0%, transparent 60%)` }}
              />
              <span className="text-xs font-medium tracking-widest uppercase text-white/30 mb-4 block">
                {product.label}
              </span>
              <h3
                className="text-2xl lg:text-3xl font-bold text-white mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif', color: product.accent }}
              >
                {product.name}
              </h3>
              <p className="text-white/50 leading-relaxed">{product.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-32 px-6" ref={ctaSection.ref}>
        <motion.div
          initial="hidden"
          animate={ctaSection.inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-[#2196F3] text-xs tracking-[0.3em] uppercase font-medium mb-6">Pronto para começar</p>
          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Seu negócio opera com<br />
            <span className="text-[#2196F3]">inteligência artificial</span>
          </h2>
          <p className="text-white/40 text-lg mb-12 leading-relaxed">
            Fale com a AG LABS. Diagnóstico gratuito, sem compromisso.
          </p>
          <a
            href="mailto:contato@aglabs.com.br"
            data-testid="button-cta-contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#2196F3] text-white rounded-full font-semibold text-base hover:bg-[#1976D2] transition-all shadow-2xl shadow-[#2196F3]/30 hover:shadow-[#2196F3]/50 hover:scale-[1.02]"
          >
            Falar com a AG LABS
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-[#2196F3] font-bold text-base tracking-tight font-[Space_Grotesk]">AG</span>
            <span className="text-white/60 font-semibold text-base tracking-widest font-[Space_Grotesk]">LABS</span>
          </div>
          <p className="text-white/25 text-xs text-center">
            Infraestrutura de IA para empresas que operam no futuro.
          </p>
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} AG LABS
          </p>
        </div>
      </footer>
    </div>
  );
}
