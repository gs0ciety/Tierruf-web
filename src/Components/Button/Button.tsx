import "./Button.css";
import { assetUrl } from "../../Utils/Utils";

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
      src={assetUrl(imgUrl)}
      onClick={onClick}
    />
  );
};

export default Button;
