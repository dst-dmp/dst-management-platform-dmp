import { ArrowUpRight, Heart } from 'lucide-react';
import { Brand, GithubIcon } from './Brand';
import { LINKS } from '../content';

const GROUPS = [
  {
    title: '产品',
    links: [
      { label: '核心能力', href: '#capabilities' },
      { label: '云账号', href: '#cloud' },
      { label: '在线预览', href: '#preview' },
      { label: '快速上手', href: LINKS.quickStart },
    ],
  },
  {
    title: '资源',
    links: [
      { label: '使用文档', href: LINKS.docs },
      { label: '安装指南', href: LINKS.install },
      { label: 'Docker 部署', href: LINKS.docker },
      { label: '问题反馈', href: LINKS.issues },
    ],
  },
  {
    title: '开源',
    links: [
      { label: '后端 API', href: LINKS.apiRepo },
      { label: '前端 Web', href: LINKS.webRepo },
      { label: '桌面应用', href: LINKS.desktopRepo },
      { label: '版本发布', href: LINKS.releases },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-[color-mix(in_srgb,var(--bg-soft)_60%,transparent)]">
      <div className="container-page py-14">
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-x-6">
          <div className="col-span-3 md:col-span-1">
            <Brand showName={false} />
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-muted">
              把部署、配置和运维收进一个网页。你只管开服，剩下的交给 DMP。
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={LINKS.apiRepo}
                target="_blank"
                rel="noreferrer"
                className="icon-btn !h-9 !w-9 border border-line bg-card"
                aria-label="GitHub 仓库"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={LINKS.group}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-card px-3 text-[11.5px] text-muted transition-colors hover:border-brand/35 hover:text-ink"
              >
                加群交流
                <ArrowUpRight size={12} strokeWidth={2} />
              </a>
            </div>
          </div>

          {GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-faint">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => {
                  const external = link.href.startsWith('http');
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="inline-flex items-center gap-1 py-0.5 text-[13px] text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-line bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2 text-[12px] text-faint">
            <Heart size={13} strokeWidth={2} className="text-brand" />
            感谢赞助与推广伙伴
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={LINKS.hbyun}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center"
              aria-label="汉堡云"
            >
              <img
                src="/images/hbyidc.png"
                alt="汉堡云"
                className="sponsor-logo sponsor-logo--hbyun"
                loading="lazy"
              />
            </a>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <a
              href={LINKS.taobao}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center"
              aria-label="钢铁云服"
            >
              <img
                src="/images/gangtieyunfu.png"
                alt="钢铁云服"
                className="sponsor-logo sponsor-logo--gangtie"
                loading="lazy"
              />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[12px] text-faint sm:flex-row sm:items-center">
          <p>
            © 2024–{year} 饥荒管理平台 · MIT License
          </p>
          <p className="inline-flex items-center gap-1.5">
            <a
              href="https://github.com/miracleEverywhere/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-muted transition-colors hover:text-brand"
            >
              Built with love by miracle
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
