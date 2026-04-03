import './Card.css';

const Card = ({ children, floating = false, className = '', ...props }) => {
  return (
    <div className={`card ${floating ? 'card-floating' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
