import { useDispatch, useSelector } from "react-redux";
import { checkAnswer } from "../../Utils/GameUtils";
import Button from "../Button/Button";
import Snackbar from "../Snackbar/Snackbar";
import "./Game.css";
import { VictoryDefaultOptions } from "../../Utils/ResultData";
import GameOption from "../../Interfaces/GameOption";

/*
    A game state is an object => {question, options} that is randomly generated

    When I click in an option I check whether that option is correct or incorrect.

    If correct, show victory animation and snackbar and generate a new game.

    If incorrect change the state of the selected option in order to turn its opacy to 0.75
  */

export default function SoundGame() {
  const game = useSelector((state) => state.gameGenerator);
  const victoryStatus = useSelector((state) => state.victoryStatus);

  const victorySound = new Audio("/public/Sounds/drums_success.mp3");

  const dispatch = useDispatch();

  return (
    <div className="sound-game">
      <div className="question-wrapper">
        <Button
          imgUrl="/Images/Extra/play_circle_outline.svg"
          className="btn-question"
          action={() => new Audio(game.question.soundUrl).play()}
        />
      </div>
      <div className="options-wrapper">
        {game.options.map((animal: GameOption) => {
          return (
            <Button
              key={animal.id}
              imgUrl={animal.imgUrl}
              className={animal.isActiveOption ? "btn-game" : "btn-game hidden"}
              action={
                animal.isActiveOption
                  ? () => checkAnswer(animal.id, game, dispatch, victorySound)
                  : null
              }
            />
          );
        })}
      </div>
      {/* {victoryStatus.showLottie && (
        <div className="lottie">
          <Lottie
            options={VictoryDefaultOptions}
            isStopped={!victoryStatus.showLottie}
            isClickToPauseDisabled={true}
          />
        </div>
      )} */}
      {victoryStatus.showSnackbar && <Snackbar />}
    </div>
  );
}
