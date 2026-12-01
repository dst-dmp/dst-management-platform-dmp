import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Laptop,
  Monitor,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { MeshGradient } from '@paper-design/shaders-react';
import { HERO_MESH } from '../shaders';
import { LINKS, INSTALL_COMMAND, PLATFORMS } from '../content';
import { useTheme } from '../theme';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useShaderSupport } from '../hooks/useShader';
import { useCopy } from '../hooks/useCopy';
import { HeroArt } from './HeroArt';

const NOTICE_KEY = 'dmp-notice-cloud-dismissed';

const PLATFORM_ICONS = [Terminal, Laptop, Monitor];

function NoticePill() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(NOTICE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="notice-pill">
      <span className="notice-pill-icon">
        <Sparkles size={14} strokeWidth={2} />
      </span>
      <span className="min-w-0 truncate">
        <span className="sm:hidden">云账号已上线，免费云同步</span>
        <span className="hidden sm:inline">
          饥荒管理平台云账号功能已上线，提供免费云同步能力
        </span>
      </span>
      <a href={LINKS.cloud} target="_blank" rel="noreferrer" className="notice-pill-link">
        查看详情
        <ArrowUpRight size={12} strokeWidth={2.2} />
      </a>
      <button type="button" onClick={dismiss} className="notice-pill-close" aria-label="关闭公告">
        <X size={13} strokeWidth={2} />
      </button>
    </div>
  );
}

function HeroArtPanel() {
  const { copied, copy } = useCopy();

  return (
    <div className="hero-art-wrap">
      <HeroArt />
      <div className="hero-art-command">
        <span>
          <span className="prompt">$</span> ./run.sh
        </span>
        <button type="button" onClick={() => copy(INSTALL_COMMAND)} className="hero-art-copy">
          {copied ? (
            <Check size={12} strokeWidth={2.4} className="text-emerald-500" />
          ) : (
            <Copy size={12} strokeWidth={2} />
          )}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
    </div>
  );
}

export function HeroStage() {
  const { resolved } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const shaderOk = useShaderSupport();

  return (
    <section className="hero-stage" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        {shaderOk && (
          <MeshGradient
            colors={HERO_MESH[resolved]}
            speed={reduceMotion ? 0 : 0.12}
            distortion={0.92}
            swirl={0.62}
            grainMixer={0.18}
            grainOverlay={resolved === 'dark' ? 0.3 : 0.1}
            minPixelRatio={1}
            maxPixelCount={isMobile ? 900_000 : 2_400_000}
            style={{ width: '100%', height: '100%' }}
          />
        )}
        <div className="hero-bg-veil" />
        <div className="hero-bg-grid" />
      </div>

      <div className="hero-giant" aria-hidden="true">
        DMP
      </div>

      <div className="container-page hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="dot" />
            开源 · MIT · 自托管
          </div>

          <h1 id="hero-title" className="hero-title">
            饥荒联机，
            <br />
            <span className="text-gradient">从未如此简单。</span>
          </h1>

          <p className="hero-sub">
            优雅的饥荒专用服务器管理方案。一键部署，智能运维，让你专注于游戏本身。
          </p>

          <div className="hero-actions">
            <a href={LINKS.install} target="_blank" className="btn btn-primary">
              完整版
              <ArrowRight size={16} strokeWidth={2.1} className="arrow" />
            </a>
            <a href={LINKS.lite} target="_blank" rel="noreferrer" className="btn btn-ghost">
              轻量版
              <ArrowRight size={16} strokeWidth={2.1} className="arrow" />
            </a>
          </div>

          <div className="hero-platforms">
            {PLATFORMS.map((platform, index) => {
              const Icon = PLATFORM_ICONS[index];
              return (
                <span key={platform.name} className="hero-platform">
                  <Icon size={14} strokeWidth={1.8} />
                  <strong>{platform.name}</strong>
                  <span>{platform.note}</span>
                </span>
              );
            })}
            <span className="hero-platform-sep" aria-hidden="true" />
            <span className="hero-platform-note">一条命令 · 浏览器里开服</span>
          </div>
        </div>

        <div className="hero-art-slot">
          <HeroArtPanel />
        </div>
      </div>

      <div className="container-page hero-foot">
        <NoticePill />
        <a href="#capabilities" className="scroll-cue">
          向下滚动
          <span className="scroll-cue-line" aria-hidden="true" />
          <ArrowDown size={14} strokeWidth={1.8} />
        </a>
      </div>
    </section>
  );
}
