import { useRef, type CSSProperties, type RefObject } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Dithering, MeshGradient } from '@paper-design/shaders-react';
import { CAPABILITIES } from '../content';
import { CAPABILITY_MESH, DITHER_ACCENTS, DITHER_SHAPES } from '../shaders';
import { useTheme } from '../theme';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useActiveStep, useShaderSupport } from '../hooks/useShader';

const SCENES = CAPABILITIES.map((item, index) => ({
  ...item,
  index,
  code: ['run.sh', 'rooms', 'modoverrides', 'players', 'backup', 'map'][index],
  tags: [
    ['run.sh', 'Docker', 'Github Actions'],
    ['地面', '洞穴', '多存档'],
    ['世界规则', '模组', '端口'],
    ['管理员', '预留位', '黑名单'],
    ['定时任务', '回档', 'SSE日志'],
    ['实时地图', '控制台', '定时任务'],
  ][index],
}));

function useScrollToStep(
  ref: RefObject<HTMLElement | null>,
  count: number,
) {
  return (index: number) => {
    const element = ref.current;
    if (!element) return;
    const total = element.offsetHeight - window.innerHeight;
    const top = element.getBoundingClientRect().top + window.scrollY;
    const target = index === 0 ? top : top + ((index + 0.2) / count) * total;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };
}

export function CapabilityScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const active = useActiveStep(sectionRef, SCENES.length);
  const goToStep = useScrollToStep(sectionRef, SCENES.length);
  const { resolved } = useTheme();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reduceMotion = usePrefersReducedMotion();
  const shaderOk = useShaderSupport();

  const scene = SCENES[active] ?? SCENES[0];
  const Icon = scene.icon;
  const accent = DITHER_ACCENTS[resolved][active] ?? DITHER_ACCENTS[resolved][0];
  const ditherBack = resolved === 'dark' ? '#100d18' : '#ffffff';

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="cap-scene"
      style={{ '--steps': SCENES.length } as CSSProperties}
      aria-labelledby="capabilities-title"
    >
      {isDesktop ? (
        <div className="cap-sticky">
          <div className="cap-bg" aria-hidden="true">
            {shaderOk && (
              <MeshGradient
                className="cap-bg-shader"
                colors={CAPABILITY_MESH[resolved]}
                speed={reduceMotion ? 0 : 0.1}
                distortion={0.9}
                swirl={0.55}
                grainMixer={0.2}
                grainOverlay={resolved === 'dark' ? 0.28 : 0.08}
                maxPixelCount={2_000_000}
                style={{
                  width: '100%',
                  height: '100%',
                  transform: `scale(${1.05 + active * 0.018}) rotate(${active * 0.35}deg)`,
                }}
              />
            )}
            <div className="cap-bg-veil" />
          </div>

          <div className="container-page cap-grid">
            <div className="cap-copy">
              <span className="eyebrow">02 / 核心能力</span>
              <h2 id="capabilities-title" className="cap-title display">
                开服之后，
                <br />
                <span className="text-gradient">才是日常。</span>
              </h2>

              <ol className="cap-list">
                {SCENES.map((item) => (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => goToStep(item.index)}
                      className={`cap-item ${active === item.index ? 'is-active' : ''}`}
                      aria-current={active === item.index ? 'step' : undefined}
                    >
                      <span className="cap-item-num">0{item.index + 1}</span>
                      <span className="cap-item-title">{item.title}</span>
                      <span className="cap-item-line" aria-hidden="true" />
                      <ArrowUpRight size={15} strokeWidth={1.9} className="cap-item-arrow" />
                    </button>
                  </li>
                ))}
              </ol>

              <div className="cap-progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${(active + 1) / SCENES.length})` }} />
              </div>
            </div>

            <div className="cap-specimen">
              <div className="cap-specimen-visual">
                {shaderOk && (
                  <Dithering
                    colorBack={ditherBack}
                    colorFront={accent}
                    shape={DITHER_SHAPES[active] ?? 'sphere'}
                    type="4x4"
                    size={2}
                    scale={0.95}
                    speed={reduceMotion ? 0 : 0.18}
                    maxPixelCount={380_000}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  />
                )}
                <div className="cap-specimen-shade" aria-hidden="true" />
                <div className="cap-specimen-top">
                  <span className="font-mono text-[10.5px] tracking-[0.14em] text-white/75">
                    CAP / 0{active + 1}
                  </span>
                  <span className="cap-specimen-icon">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                </div>
                <span className="cap-specimen-code">{scene.code}</span>
              </div>

              <div className="cap-specimen-body" key={active}>
                <h3>{scene.title}</h3>
                <p>{scene.description}</p>
                <div className="cap-tags">
                  {scene.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="cap-mobile">
          <div className="cap-mobile-bg" aria-hidden="true">
            {shaderOk && (
              <MeshGradient
                colors={CAPABILITY_MESH[resolved]}
                speed={reduceMotion ? 0 : 0.12}
                distortion={0.9}
                swirl={0.55}
                grainMixer={0.2}
                grainOverlay={resolved === 'dark' ? 0.28 : 0.08}
                maxPixelCount={800_000}
                style={{ width: '100%', height: '100%' }}
              />
            )}
            <div className="cap-bg-veil" />
          </div>

          <div className="container-page cap-mobile-inner">
            <span className="eyebrow">02 / 核心能力</span>
            <h2 id="capabilities-title" className="cap-title display">
              开服之后，
              <br />
              <span className="text-gradient">才是日常。</span>
            </h2>

            <ol className="cap-mobile-list">
              {SCENES.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <li key={item.title} className="cap-mobile-item">
                    <span className="cap-item-num">0{item.index + 1}</span>
                    <div>
                      <div className="cap-mobile-item-head">
                        <ItemIcon size={18} strokeWidth={1.8} className="text-brand" />
                        <h3>{item.title}</h3>
                      </div>
                      <p>{item.description}</p>
                      <div className="cap-tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
