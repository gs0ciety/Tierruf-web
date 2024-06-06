import "./Button.css";

interface ButtonProps {
  imgUrl: string;
  className: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ imgUrl, className, onClick }) => {
  return (
    <img
      className={className}
      alt="game selector btn"
      src={import.meta.env.BASE_URL + imgUrl}
      onClick={onClick}
    />
  );
};

export default Button;
