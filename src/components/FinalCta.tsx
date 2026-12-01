import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { GrainGradient } from '@paper-design/shaders-react';
import { LINKS } from '../content';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useShaderSupport } from '../hooks/useShader';
import { CTA_GRAIN } from '../shaders';
import { useTheme } from '../theme';

export function FinalCta() {
  const { resolved } = useTheme();
  const shaderOk = useShaderSupport();
  const reduceMotion = usePrefersReducedMotion();
  const grain = CTA_GRAIN[resolved];

  return (
    <section id="docs" className="final-cta" aria-labelledby="final-cta-title">
      <div className="cta-bg" aria-hidden="true">
        {shaderOk && (
          <GrainGradient
            colorBack={grain.back}
            colors={grain.colors}
            shape="wave"
            softness={0.82}
            intensity={0.34}
            noise={0.18}
            speed={reduceMotion ? 0 : 0.5}
            maxPixelCount={1_600_000}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          />
        )}
        <div className="cta-veil" />
      </div>

      <div className="container-page cta-inner">
        <span className="eyebrow">06 / 文档</span>
        <h2 id="final-cta-title" className="cta-title display">
          下一步，
          <br />
          把饥荒世界
          <span className="text-gradient">点亮</span>
          。
        </h2>
        <p>
          从服务器选购、环境准备，到房间配置与模组调优，完整文档覆盖每一步。
          也可以加群或在 GitHub 留 Issue。
        </p>

        <div className="cta-actions">
          <a href={LINKS.docs} target="_blank" rel="noreferrer" className="btn btn-primary">
            <BookOpen size={16} strokeWidth={2} />
            查看文档
            <ArrowRight size={15} strokeWidth={2.1} className="arrow" />
          </a>
          <a href={LINKS.quickStart} target="_blank" rel="noreferrer" className="btn btn-ghost">
            快速上手
            <ArrowUpRight size={15} strokeWidth={2.1} />
          </a>
        </div>

        <p className="cta-meta">Linux · macOS · Windows</p>
      </div>
    </section>
  );
}
