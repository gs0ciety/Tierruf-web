import Lottie from "react-lottie";
import { useDispatch, useSelector } from "react-redux";
import { checkAnswer } from "../../Utils/GameUtils";
import Button from "../Button/Button";
import Snackbar from "../Snackbar/Snackbar";
import "./Game.css";
import { VictoryDefaultOptions } from "../../Utils/ResultData";
import { capitalizeFirst } from "../../Utils/Utils";
import GameOption from "../../Interfaces/GameOption";

/*
    A game state is an object => {question, options} that is randomly generated

    When I click in an option I check whether that option is correct or incorrect.

    If correct, show victory animation and snackbar and generate a new game.

    If incorrect change the state of the selected option in order to turn its opacy to 0.75
  */

export default function NameGame() {
  const game = useSelector((state) => state.gameGenerator);
  const victoryStatus = useSelector((state) => state.victoryStatus);

  const victorySound = new Audio("/public/Sounds/drums_success.mp3");

  const dispatch = useDispatch();

  return (
    <div className="name-game">
      <div className="question-wrapper">
        <div className="question">{capitalizeFirst(game.question.name)}</div>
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
