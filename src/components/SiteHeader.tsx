import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand, GithubIcon } from './Brand';
import { ThemeToggle } from './ThemeToggle';
import { LINKS } from '../content';

const NAV_LINKS = [
  { label: '能力', href: '#capabilities' },
  { label: '云账号', href: '#cloud' },
  { label: '开源', href: '#source' },
  { label: '预览', href: '#preview' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        const current = sections.find((section) => visible.has(section));
        setActive(current ? `#${current.id}` : null);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container-page site-header-inner">
          <Brand />

          <nav className="site-nav hidden lg:flex" aria-label="主导航">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${active === link.href ? 'is-active' : ''}`}
                aria-current={active === link.href ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-actions">
            <a
              href={LINKS.apiRepo}
              target="_blank"
              rel="noreferrer"
              className="icon-btn hidden sm:inline-flex"
              aria-label="在 GitHub 查看 DMP"
              title="GitHub"
            >
              <GithubIcon className="h-[17px] w-[17px]" />
            </a>

            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <a href={LINKS.docs} className="btn btn-ghost btn-sm hidden sm:inline-flex">
              文档
            </a>

            <span className="md:hidden">
              <ThemeToggle variant="compact" />
            </span>

            <button
              type="button"
              className="icon-btn lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? '关闭菜单' : '打开菜单'}
            >
              {open ? <X size={20} strokeWidth={1.9} /> : <Menu size={20} strokeWidth={1.9} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="mobile-menu lg:hidden"
        data-open={open}
        aria-hidden={!open}
      >
        <div className="mobile-menu-panel mx-auto flex h-full w-full max-w-[560px] flex-col px-6 pb-8 pt-4">
          <div className="flex items-center justify-between">
            <Brand showName={false} onClick={close} />
            <button type="button" className="icon-btn" onClick={close} aria-label="关闭菜单">
              <X size={20} strokeWidth={1.9} />
            </button>
          </div>

          <nav className="mt-10 flex flex-col" aria-label="移动导航">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="group flex items-center justify-between border-b border-line py-4"
              >
                <span
                  className={`text-[22px] font-semibold tracking-tight ${
                    active === link.href ? 'text-brand' : 'text-ink'
                  }`}
                >
                  {link.label}
                </span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.8}
                  className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
              </a>
            ))}
            <a
              href={LINKS.docs}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="group flex items-center justify-between border-b border-line py-4"
            >
              <span className="text-[22px] font-semibold tracking-tight text-ink">文档</span>
              <ArrowUpRight
                size={18}
                strokeWidth={1.8}
                className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </a>
          </nav>

          <div className="mt-auto pt-8">
            <div className="mb-5 flex items-center justify-between rounded-2xl border border-line bg-card px-4 py-3">
              <div>
                <p className="text-[13px] font-semibold text-ink">外观</p>
                <p className="mt-0.5 text-[11.5px] text-faint">明亮 / 黑暗 / 跟随系统</p>
              </div>
              <ThemeToggle />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a href={LINKS.quickStart} onClick={close} className="btn btn-primary w-full">
                开始部署
              </a>
              <a
                href={LINKS.demo}
                target="_blank"
                rel="noreferrer"
                onClick={close}
                className="btn btn-ghost w-full"
              >
                在线预览
              </a>
            </div>

            <p className="mt-5 text-center text-[11.5px] tracking-wide text-faint">
              开源 · MIT · 数据留在你自己的服务器
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
