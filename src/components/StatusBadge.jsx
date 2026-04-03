import './StatusBadge.css';

const StatusBadge = ({ status = 'healthy', label, className = '' }) => {
  return (
    <span className={`status-badge status-${status} ${className}`}>
      {label || status}
    </span>
  );
};

export default StatusBadge;
