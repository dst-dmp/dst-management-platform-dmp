import { ArrowUpRight, Play } from 'lucide-react';
import { Swirl } from '@paper-design/shaders-react';
import { LINKS } from '../content';
import { PREVIEW_SWIRL } from '../shaders';
import { useTheme } from '../theme';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useShaderSupport } from '../hooks/useShader';
import { ThemedImage } from './ThemedImage';

export function PreviewStage() {
  const { resolved } = useTheme();
  const shaderOk = useShaderSupport();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const reduceMotion = usePrefersReducedMotion();
  const swirl = PREVIEW_SWIRL[resolved];

  return (
    <section id="preview" className="preview-band" aria-labelledby="preview-title">
      <div className="preview-bg" aria-hidden="true">
        {shaderOk && isDesktop && (
          <Swirl
            colorBack={swirl.back}
            colors={swirl.colors}
            bandCount={5}
            twist={0.42}
            center={0.52}
            proportion={0.55}
            softness={0.65}
            noiseFrequency={0.45}
            noise={0.22}
            speed={reduceMotion ? 0 : 0.1}
            maxPixelCount={1_800_000}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          />
        )}
        <div className="preview-veil" />
      </div>

      <div className="container-page preview-inner">
        <div className="preview-head">
          <div>
            <span className="eyebrow">05 / 在线预览</span>
            <h2 id="preview-title" className="display h2 mt-5 text-ink">
              先看看，<span className="text-gradient">再决定。</span>
            </h2>
          </div>
          <p>
            用演示账号直接进入管理平台。房间、世界、模组与备份都能点开看，
            演示数据会定期重置，请别上传真实存档。
          </p>
        </div>

        <div className="preview-frame">
          <div className="preview-chrome">
            <span className="preview-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="preview-url">
              <span className="preview-lock" aria-hidden="true" />
              demo.miraclesses.top
            </span>
            <a href={LINKS.demo} target="_blank" rel="noreferrer" className="preview-open">
              打开
              <ArrowUpRight size={12} strokeWidth={2.1} />
            </a>
          </div>

          <div className="preview-screen">
            <ThemedImage
              light="/images/hero-light.svg"
              dark="/images/hero-dark.svg"
              alt="DMP 控制面板预览"
              width={720}
              height={500}
              className="preview-shot"
            />
            <div className="preview-screen-veil" aria-hidden="true" />
            <div className="preview-cta">
              <a href={LINKS.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Play size={14} strokeWidth={2.1} className="fill-current" />
                打开在线预览
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
