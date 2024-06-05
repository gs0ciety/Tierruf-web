import { AnimalsData } from "../../Utils/AnimalsData";
import Button from "../Button/Button";
import "./PadGame.css";

export default function PadGame() {
  return (
    <div className="pad-game">
      {AnimalsData.map((animal) => {
        return (
          <Button
            key={animal.id}
            imgUrl={import.meta.env.BASE_URL + animal.imgUrl}
            className="btn-animal"
            onClick={() =>
              new Audio(import.meta.env.BASE_URL + animal.soundUrl).play()
            }
          />
        );
      })}
      <div className="banner"></div>
    </div>
  );
}
