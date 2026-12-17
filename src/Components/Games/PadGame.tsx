import { AnimalsData } from "../../Utils/AnimalsData";
import { assetUrl } from "../../Utils/Utils";
import Button from "../Button/Button";
import "./PadGame.css";

export default function PadGame() {
  return (
    <div className="pad-game">
      {AnimalsData.map((animal) => {
        return (
          <Button
            key={animal.id}
            imgUrl={animal.imgUrl}
            className="btn-animal"
            onClick={() =>
              new Audio(assetUrl(animal.soundUrl)).play()
            }
          />
        );
      })}
      <div className="banner"></div>
    </div>
  );
}
