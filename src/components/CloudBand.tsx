import { ArrowUpRight, Check, Cloud, ShieldCheck } from 'lucide-react';
import { SmokeRing } from '@paper-design/shaders-react';
import { CLOUD_FEATURES, LINKS } from '../content';
import { CLOUD_RING } from '../shaders';
import { useTheme } from '../theme';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useShaderSupport } from '../hooks/useShader';

export function CloudBand() {
  const { resolved } = useTheme();
  const shaderOk = useShaderSupport();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const reduceMotion = usePrefersReducedMotion();
  const ring = CLOUD_RING[resolved];

  return (
    <section id="cloud" className="cloud-band" aria-labelledby="cloud-title">
      <div className="cloud-bg" aria-hidden="true">
        {shaderOk && isDesktop && (
          <SmokeRing
            colorBack={ring.back}
            colors={ring.colors}
            noiseScale={2.6}
            noiseIterations={6}
            radius={0.34}
            thickness={0.55}
            innerShape={0.62}
            scale={0.92}
            speed={reduceMotion ? 0 : 0.08}
            maxPixelCount={1_600_000}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          />
        )}
        <div className="cloud-veil" />
      </div>

      <div className="container-page cloud-inner">
        <div className="cloud-copy">
          <span className="eyebrow">03 / 云账号</span>
          <h2 id="cloud-title" className="display h2 mt-5 text-ink">
            换台机器，
            <br />
            <span className="text-gradient">世界还在。</span>
          </h2>
          <p className="mt-5 max-w-lg text-[14.5px] leading-8 text-muted">
            绑定 DMP 云账号后，房间收藏、游戏令牌、管理员名单和完整存档都会在云端留一份。
            重装、迁移、误删，登录后都能取回。
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={LINKS.cloudRegister}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              注册云账号
              <ArrowUpRight size={15} strokeWidth={2} />
            </a>
            <a href={LINKS.cloudLogin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              去登录
            </a>
          </div>

          <p className="mt-5 inline-flex items-start gap-2 text-[11.5px] leading-5 text-faint">
            <ShieldCheck size={14} strokeWidth={1.9} className="mt-0.5 shrink-0 text-brand" />
            不绑定也能用：DMP 可以完全离线运行，云服务不可用时照常用本地账号登录。
          </p>
        </div>

        <div className="sync-card">
          <div className="sync-head">
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-faint">
              CLOUD / SYNC
            </span>
            <span className="sync-status">
              <i />
              数据已同步
            </span>
          </div>

          <div className="sync-body">
            {CLOUD_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div className="sync-row" key={feature.title}>
                  <span className="sync-row-icon">
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong>{feature.title}</strong>
                    <p>{feature.description}</p>
                  </div>
                  <Check size={15} strokeWidth={2.2} className="mt-1 shrink-0 text-emerald-500" />
                </div>
              );
            })}
          </div>

          <div className="sync-foot">
            <span className="inline-flex items-center gap-1.5">
              <Cloud size={13} strokeWidth={1.9} />
              最近同步 · 今天 09:12
            </span>
            <span className="font-mono text-[10px] text-faint">2 DATA POINTS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
