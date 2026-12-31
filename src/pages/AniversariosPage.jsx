import { useEffect, useState } from 'react';
import { Blocks, Cake, Camera, Check, Gift, Heart, Laugh, Minus, Play, Sparkles, X } from 'lucide-react';

import QuemSomos from '../components/QuemSomos';
import MotionBanner from '../components/MotionBanner';
import WhatsAppFAB from '../components/WhatsAppFAB';
import { Reveal } from '../components/ui';
import { CONFIG } from '../data/site';
import * as A from '../data/aniversarios';

/* /aniversarios — proposta para famílias. Mesma linguagem de /proposta (hero em
   vídeo, faixa, seções), toda em tom escuro. Conteúdo em data/aniversarios.js.
   noindex e prévia de link vivem em aniversarios.html. */

const embed = (id, params) =>
  `https://player.mediadelivery.net/embed/753229/${id}?${params}&responsive=true`;

const whatsapp = () =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(A.mensagemWhatsApp())}`;

const ICONES = [Heart, Gift, Blocks, Cake, Sparkles, Laugh, Camera];

/* Títulos em Plus Jakarta Sans, mais leves: esta página pede uma tipografia
   mais minimalista que a Bricolage do site. O `style` vence a regra base de h2. */
const FONTE = { fontFamily: 'var(--font-body)' };
const H2 = 'text-3xl leading-[1.15] md:text-5xl';
const TITULO = { ...FONTE, fontWeight: 500 };

function Hero() {
  const { video, titulo, subtitulo, cta } = A.HERO;
  return (
    <section data-tone="dark" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <img src={video.capa} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {/* Cobre a tela sem barras: o iframe mantém 16:9 e sobra para fora. O
          112 (em vez de 100) esconde as tarjas pretas gravadas em parte das cenas. */}
      <div className="pointer-events-none absolute inset-0 [container-type:size]" aria-hidden>
        <iframe
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
          style={{
            width: 'max(112cqw, calc(112cqh * 16 / 9))',
            height: 'max(112cqh, calc(112cqw * 9 / 16))',
          }}
          src={embed(video.id, 'autoplay=true&loop=true&muted=true&controls=false&preload=true')}
          title="Vídeo de festa ao fundo, sem som"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
        />
      </div>
      <div className="hero-scrim" />

      <div className="container-ds relative z-raised pb-14 text-center md:pb-16">
        <img src="/logo/logo-branco.png" alt="GravaMais Produções" width="360" height="120" className="mx-auto mb-8 h-9 w-auto object-contain md:h-11" />
        {A.FAMILIA.saudacao && (
          <p className="accent-on-video text-base md:text-xl">{A.FAMILIA.saudacao}</p>
        )}
        <h1
          className="mx-auto mt-3 text-white"
          style={{ ...FONTE, fontWeight: 400, fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1 }}
        >
          {titulo}
        </h1>
        <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-white/80">{subtitulo}</p>
        <div className="mt-9 flex justify-center">
          <a href="#lembranca" className="btn btn-primary btn-lg w-full sm:w-auto">{cta}</a>
        </div>
      </div>
    </section>
  );
}

/* Ícones em traço único, desenhados para esta seção. */
const TRACO = { viewBox: '0 0 48 48', fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const ICONES_PROCESSO = [
  <svg key="conversa" {...TRACO}>
    <path d="M20 6C11 6 4 12 4 20c0 4 1.600 7 4 9.500L6 36l7.500-3c2 .7 4.200 1 6.500 1 9 0 16-6 16-14S29 6 20 6Z" />
    <path d="M13 20h.01M20 20h.01M27 20h.01" strokeWidth="4" />
    <path d="M40 21c2.500 2 4 4.700 4 8 0 2.800-1 5-2.800 7L43 42l-6-2.500c-5 1.500-10.500.3-13.500-3" />
  </svg>,
  <svg key="claquete" {...TRACO}>
    <rect x="5" y="20" width="38" height="23" rx="3" />
    <path d="M5 20 4 14.500a2 2 0 0 1 1.500-2.300L38 4.500a2 2 0 0 1 2.400 1.500L41.500 11 5 20Z" />
    <path d="m21 27 8 4.500-8 4.500v-9Z" />
  </svg>,
  <svg key="filme" {...TRACO}>
    <rect x="4" y="8" width="40" height="32" rx="4" />
    <path d="M10 14h28M10 34h28" strokeDasharray="2 4.500" />
    <path d="m20 19 9 5-9 5V19Z" />
  </svg>,
];

function Processo() {
  const { sobretitulo, titulo, destaque, passos } = A.METODO;
  return (
    <section data-tone="dark" className="processo section relative overflow-hidden">
      <div className="processo-arco hidden md:block left-2 -top-24 [clip-path:inset(0_72%_0_0)]" aria-hidden />
      <div className="processo-arco hidden md:block right-2 -bottom-24 [clip-path:inset(0_0_0_72%)]" aria-hidden />
      <div className="container-ds relative">
        <div className="flex items-center justify-center gap-4 md:gap-6">
          <span className="h-px w-12 bg-gradient-to-l from-white/40 to-transparent md:w-44" aria-hidden />
          <p className="text-2xs uppercase tracking-[0.35em] text-fg-secondary md:text-sm">{sobretitulo}</p>
          <span className="h-px w-12 bg-gradient-to-r from-white/40 to-transparent md:w-44" aria-hidden />
        </div>
        <h2 className="mt-4 text-center text-4xl md:text-6xl" style={{ ...FONTE, fontWeight: 700 }}>
          {titulo} <span className="processo-ouro">{destaque}</span>
        </h2>

        <ol className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-12">
          {passos.map((passo, i) => (
            <li key={passo.quando} className="flex flex-col">
              <div className="relative z-raised -mb-4 flex items-center gap-4" aria-hidden>
                <span className="processo-linha" />
                <span className="processo-numero">{i + 1}</span>
                <span className="processo-linha -scale-x-100" />
              </div>
              <div className="processo-card flex flex-1 items-start gap-5 p-6 pt-10 xl:gap-8 xl:p-9 xl:pt-11">
                <span className="w-14 shrink-0 text-gold xl:w-16">{ICONES_PROCESSO[i]}</span>
                <div>
                  <h3 className="text-2xl" style={{ ...FONTE, fontWeight: 700 }}>{passo.quando}</h3>
                  <p className="mt-2 text-base leading-relaxed text-fg-secondary">{passo.texto}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Carrossel de deslizar no celular, mosaico a partir de md. Tocar amplia. */
function Galeria() {
  const [aberta, setAberta] = useState(null);

  useEffect(() => {
    if (!aberta) return;
    const tecla = (e) => e.key === 'Escape' && setAberta(null);
    window.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
    };
  }, [aberta]);

  return (
    <>
      <ul className="mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-4 md:mx-auto md:grid md:max-w-container md:auto-rows-[10rem] md:grid-cols-4 md:overflow-visible lg:auto-rows-[13.5rem]">
        {A.GALERIA.map((f, i) => (
          <li key={f.src} className={`w-[78%] shrink-0 snap-center md:w-auto ${f.classe}`}>
            <Reveal delay={0.04 * i} className="h-full">
              <button
                type="button"
                onClick={() => setAberta(f)}
                aria-label={`Ampliar foto: ${f.alt}`}
                className="group block aspect-[4/5] h-full w-full overflow-hidden rounded-lg md:aspect-auto"
              >
                <img src={f.src} alt={f.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-slow ease-out group-hover:scale-[1.03]" />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {aberta && (
        <div role="dialog" aria-modal="true" aria-label={aberta.alt} onClick={() => setAberta(null)} className="fixed inset-0 z-modal flex items-center justify-center bg-black/95 p-4">
          <img src={aberta.src} alt={aberta.alt} className="max-h-full max-w-full rounded-md object-contain" />
          <button type="button" autoFocus aria-label="Fechar" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white">
            <X size={24} />
          </button>
        </div>
      )}
    </>
  );
}

/* Capa até o clique. Quem controla o que está tocando é a página, então só um
   iframe existe por vez. A caixa tem a proporção do vídeo: nada é cortado. */
function Video({ video, tocando, setTocando, chave = video.id }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-bg-surface ${video.vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
      {tocando === chave ? (
        <iframe
          className="absolute inset-0 h-full w-full border-0"
          src={embed(video.id, 'autoplay=true&loop=false&muted=false&preload=true')}
          title={video.titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setTocando(chave)} aria-label={`Reproduzir: ${video.titulo}`} className="group absolute inset-0 h-full w-full">
          <img src={video.capa} alt="" loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-black/25 transition-colors duration-base group-hover:bg-black/10" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-on-brand">
            <Play size={24} fill="currentColor" className="ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}

function Legenda({ titulo, legenda, selo }) {
  return (
    <div className="mt-4 text-center">
      <h3 className="text-xl" style={TITULO}>{titulo}</h3>
      {legenda && <p className="mt-1 text-sm text-fg-muted">{legenda}</p>}
      {selo && (
        <p className="mt-3 inline-block rounded-full border border-base px-3 py-1 text-xs text-gold">{selo}</p>
      )}
    </div>
  );
}

function Portfolio() {
  const [tocando, setTocando] = useState(null);
  const p = { tocando, setTocando };
  const { filme, teaser } = A.DESTAQUE;
  const historia = A.OUTRA_HISTORIA;

  return (
      <section data-tone="dark" className="section">
        <div className="container-ds">
          <h2 className={`${H2} text-center`} style={TITULO}>{A.DESTAQUE.titulo}</h2>

          {/* Colunas na razão das proporções (16/9 e 9/16) = mesma altura. */}
          <div className="mt-12 grid items-start gap-12 md:grid-cols-[256fr_81fr] md:gap-6">
            <div>
              <Video video={filme} {...p} />
              <Legenda {...filme} />
            </div>
            <div className="mx-auto w-full max-w-[calc(70svh*9/16)] md:max-w-none">
              <Video video={teaser} {...p} />
              <Legenda {...teaser} />
            </div>
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-2 md:gap-6">
            {A.OUTRAS_FESTAS.map((v) => (
              <div key={v.id}>
                <Video video={v} {...p} />
                <Legenda {...v} />
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-4xl">
            <Video video={historia} {...p} />
            <Legenda {...historia} />
          </div>
        </div>
      </section>
  );
}

function Pacotes() {
  const { titulo, emTodos, planos, linhas } = A.PACOTES;
  return (
    <section id="pacotes" data-tone="dark" className="section">
      <div className="container-ds">
        <h2 className={`${H2} text-center`} style={TITULO}>{titulo}</h2>

        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="font-mono text-2xs uppercase tracking-[0.2em] text-gold">Em todos os pacotes</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {emTodos.map((i) => (
              <li key={i} className="rounded-full border border-base px-3 py-1.5 text-sm text-fg-secondary">{i}</li>
            ))}
          </ul>
        </div>

        <ul className="pacotes mt-16 grid gap-8 md:grid-cols-3 md:gap-4 lg:gap-6">
          {planos.map((plano) => (
            <li
              key={plano.nome}
              className={`relative flex flex-col rounded-xl border p-6 lg:p-8 ${plano.recomendado ? 'pacote-ouro' : 'border-base bg-bg-surface'}`}
            >
              {plano.recomendado && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-bold text-on-brand">Recomendado</span>
              )}
              <h3 className="text-2xl" style={TITULO}>{plano.nome}</h3>
              {/* altura mínima alinha os preços entre os três cartões */}
              <p className="mt-2 text-sm leading-relaxed text-fg-muted md:min-h-[6rem] lg:min-h-[4.5rem]">{plano.frase}</p>
              <p className="mt-4 text-4xl font-semibold tracking-tight text-fg-primary">{plano.valor}</p>
              <ul className="mt-6 space-y-3 border-t border-subtle pt-6">
                {plano.itens.map((item, i) => (
                  <li key={linhas[i]} className={`flex gap-3 text-sm ${item ? 'text-fg-secondary' : 'text-fg-muted'}`}>
                    {item ? (
                      <Check size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                    ) : (
                      <Minus size={18} className="mt-0.5 shrink-0" aria-hidden />
                    )}
                    <span>{item || <><span className="line-through">{linhas[i]}</span><span className="sr-only"> não incluso</span></>}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-20 max-w-4xl">
          <h3 className="text-center text-xl" style={TITULO}>Pagamento e entrega</h3>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {A.PAGAMENTO.map((t) => (
              <li key={t} className="border-b border-subtle py-3 text-sm">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Adicionais() {
  return (
    <section data-tone="dark" className="section border-t border-subtle">
      <div className="container-ds">
        <h2 className={`${H2} text-center`} style={TITULO}>Adicionais</h2>
        <dl className="mx-auto mt-10 max-w-2xl">
          {A.ADICIONAIS.map(([nome, valor]) => (
            <div key={nome} className="flex justify-between gap-4 border-b border-subtle py-4 text-base">
              <dt>{nome}</dt>
              <dd className="whitespace-nowrap font-semibold text-fg-primary">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function AniversariosPage() {
  const href = whatsapp();

  return (
    <>
      <main>
        <Hero />
        <MotionBanner variante="outline" itens={A.FAIXA.map((texto, i) => ({ texto, icone: ICONES[i % ICONES.length] }))} />

        <section id="lembranca" data-tone="dark" className="section overflow-hidden">
          <div className="container-ds">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className={H2} style={TITULO}>
                  <span className="block">{A.ABERTURA.titulo[0]}</span>
                  <span className="block text-gold">{A.ABERTURA.titulo[1]}</span>
                </h2>
                <p className="lead mx-auto mt-6">{A.ABERTURA.texto}</p>
              </div>
            </Reveal>
          </div>
          <Galeria />
        </section>

        <Processo />

        <Portfolio />

        <QuemSomos servicos={A.SERVICOS} paragrafos={A.QUEM_SOMOS} caixa="" />

        <Pacotes />
        <Adicionais />

        <section data-tone="dark" className="relative flex min-h-[80svh] flex-col justify-end overflow-hidden">
          <img src={A.FECHO.foto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-scrim" />
          <div className="container-ds relative z-raised pb-16 text-center">
            <h2 className={`${H2} text-white`} style={TITULO}>{A.FECHO.titulo}</h2>
            <div className="mt-8 flex justify-center">
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg w-full sm:w-auto">
                {A.FECHO.cta}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé próprio: o da LP fala de empresas e linka âncoras que aqui não existem. */}
      <footer data-tone="dark" className="border-t border-subtle pb-24 pt-10">
        <div className="container-ds flex flex-col items-center gap-2 text-sm">
          <img src="/logo/logo-branco.png" alt="GravaMais Produções" className="h-10 w-auto" />
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">(11) 93367-3894</a>
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">@gravamaisproducoes</a>
        </div>
      </footer>
      <WhatsAppFAB href={href} />
    </>
  );
}
