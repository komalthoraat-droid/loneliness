import { useLanguage } from '../context/LanguageContext';

interface RiskBadgeProps {
  risk?: string | null;
}

export default function RiskBadge({ risk }: RiskBadgeProps) {
  const { t } = useLanguage();
  const level = (risk || 'low') as 'low' | 'medium' | 'high';
  const colorMap = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };
  const labelMap = { low: t('low'), medium: t('medium'), high: t('high') };

  return (
    <span
      className="risk-badge"
      style={{ background: colorMap[level] + '22', color: colorMap[level], borderColor: colorMap[level] } as React.CSSProperties}
    >
      <span className="risk-dot" style={{ background: colorMap[level] }}></span>
      {labelMap[level]}
    </span>
  );
}
