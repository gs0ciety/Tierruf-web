import "./Button.css";

export default function Button(prop) {
  const imgUrl = prop.imgUrl;

  const className = prop.className;

  const onClick = prop.action;

  return (
    <img
      className={className}
      alt="game selector btn"
      src={imgUrl}
      onClick={onClick}
    />
  );
}
