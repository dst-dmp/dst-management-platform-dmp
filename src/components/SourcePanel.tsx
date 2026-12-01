import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { Dithering } from '@paper-design/shaders-react';
import { LINKS, REPOS } from '../content';
import { SOURCE_DITHER } from '../shaders';
import { useTheme } from '../theme';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useShaderSupport } from '../hooks/useShader';

export function SourcePanel() {
  const { resolved } = useTheme();
  const shaderOk = useShaderSupport();
  const reduceMotion = usePrefersReducedMotion();
  const dither = SOURCE_DITHER[resolved];

  return (
    <section id="source" className="section source-section" aria-labelledby="source-title">
      <div className="container-page">
        <div className="source-head">
          <div>
            <span className="eyebrow">04 / 开源</span>
            <h2 id="source-title" className="display h2 mt-5 text-ink">
              代码是公开的，
              <br />
              <span className="text-gradient">服务器是你的。</span>
            </h2>
          </div>
          <p>
            前后端分离，三个独立仓库。MIT 协议，任意修改，允许商用。
            <br/ >
            安装包由 GitHub Actions 自动构建，源码与产物都可审计。
          </p>
        </div>

        <div className="source-panel">
          <div className="source-bg" aria-hidden="true">
            {shaderOk && (
              <Dithering
                colorBack={dither.back}
                colorFront={dither.front}
                shape="wave"
                type="4x4"
                size={5}
                scale={0.9}
                speed={reduceMotion ? 0 : 0.08}
                maxPixelCount={900_000}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              />
            )}
            <div className="source-veil" />
          </div>

          <div className="source-inner">
            <div className="source-mit">
              <span className="eyebrow">LICENSE</span>
              <div className="mit-mark">MIT</div>
              <p>任意修改、分发与商用，不需要授权，也不收费用。</p>
              <a href={LINKS.releases} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <Download size={14} strokeWidth={2} />
                下载最新版本
              </a>
              <p className="source-meta">
                <ShieldCheck size={13} strokeWidth={1.9} />
                GitHub Actions 构建
              </p>
            </div>

            <ul className="repo-list">
              {REPOS.map((repo, index) => {
                const Icon = repo.icon;
                return (
                  <li key={repo.name}>
                    <a href={repo.href} target="_blank" rel="noreferrer" className="repo-row">
                      <span className="repo-num">0{index + 1}</span>
                      <span className="repo-icon">
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <span className="repo-main">
                        <span className="repo-name">
                          {repo.name}
                          <span className="repo-tech">{repo.tech}</span>
                        </span>
                        <span className="repo-desc">{repo.description}</span>
                      </span>
                      <ArrowUpRight size={18} strokeWidth={1.8} className="repo-arrow" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
