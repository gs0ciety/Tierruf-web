import { useDispatch, useSelector } from "react-redux";
import { checkAnswer } from "../../Utils/GameUtils";
import Button from "../Button/Button";
import Snackbar from "../Snackbar/Snackbar";
import "./Game.css";
import GameOption from "../../Interfaces/GameOption";
import { Player } from "@lottiefiles/react-lottie-player";
import lottiePath from "../Lottie/animation_success.json";
import { IRootState } from "../../Store/store";

/*
    A game state is an object => {question, options} that is randomly generated

    When I click in an option I check whether that option is correct or incorrect.

    If correct, show victory animation and snackbar and generate a new game.

    If incorrect change the state of the selected option in order to turn its opacy to 0.75
  */

export default function SoundGame() {
  const game = useSelector((state: IRootState) => state.gameGenerator);
  const victoryStatus = useSelector((state: IRootState) => state.victoryStatus);

  const victorySound = new Audio(
    import.meta.env.BASE_URL + "/public/Sounds/drums_success.mp3"
  );

  const dispatch = useDispatch();

  return (
    <div className="sound-game">
      <div className="question-wrapper">
        <Button
          imgUrl="/Images/Extra/play_circle_outline.svg"
          className="btn-question"
          onClick={() =>
            new Audio(import.meta.env.BASE_URL + game.question.soundUrl).play()
          }
        />
      </div>
      <div className="options-wrapper">
        {game.options.map((animal: GameOption) => {
          return (
            <Button
              key={animal.id}
              imgUrl={import.meta.env.BASE_URL + animal.imgUrl}
              className={animal.isActiveOption ? "btn-game" : "btn-game hidden"}
              onClick={
                animal.isActiveOption
                  ? () => checkAnswer(animal.id, game, dispatch, victorySound)
                  : () => {}
              }
            />
          );
        })}
      </div>
      {victoryStatus.showLottie && (
        <div className="lottie">
          <Player autoplay={true} loop={false} src={lottiePath} />
        </div>
      )}
      {victoryStatus.showSnackbar && <Snackbar />}
    </div>
  );
}
