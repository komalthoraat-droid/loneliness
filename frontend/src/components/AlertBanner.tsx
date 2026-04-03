interface AlertBannerProps {
  type?: 'info' | 'warning' | 'success' | 'reminder';
  message: string;
}

export default function AlertBanner({ type, message }: AlertBannerProps) {
  const icons = { info: '💙', warning: '⚠️', success: '✅', reminder: '🔔' };

  return (
    <div className={`alert-banner alert-${type || 'info'}`}>
      <span className="alert-icon">{icons[type || 'info']}</span>
      <span className="alert-text">{message}</span>
    </div>
  );
}
