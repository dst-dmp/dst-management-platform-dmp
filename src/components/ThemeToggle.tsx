import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeMode } from '../theme';

const OPTIONS: { value: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: '明亮模式', Icon: Sun },
  { value: 'dark', label: '黑暗模式', Icon: Moon },
  { value: 'system', label: '跟随系统', Icon: Monitor },
];

export function ThemeToggle({ variant = 'segmented' }: { variant?: 'segmented' | 'compact' }) {
  const { mode, resolved, setMode, cycleMode } = useTheme();

  if (variant === 'compact') {
    const current = OPTIONS.find((option) => option.value === mode) ?? OPTIONS[2];
    const Icon = current.Icon;
    return (
      <button
        type="button"
        onClick={cycleMode}
        className="icon-btn"
        aria-label={`当前主题：${current.label}，点击切换`}
        title={`当前：${current.label}（点击切换）`}
      >
        <Icon size={18} strokeWidth={1.8} />
      </button>
    );
  }

  return (
    <div className="theme-toggle" role="group" aria-label="明暗主题">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setMode(value)}
          aria-pressed={mode === value}
          aria-label={label}
          title={label}
        >
          <Icon size={15} strokeWidth={1.9} />
          <span className="sr-only">{label}</span>
        </button>
      ))}
      <span className="sr-only">当前显示为{resolved === 'dark' ? '黑暗' : '明亮'}主题</span>
    </div>
  );
}
