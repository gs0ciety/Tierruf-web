import {
  generateNewGame,
  wrongOptionSelected,
} from "../Reducers/gameGeneratorReducer";
import { changeVictoryStatus } from "../Reducers/victoryStatusReducer";
import { AnimalsData } from "./AnimalsData";
import { result } from "./ResultData";
import { vibrate } from "./Utils";
import Animal from "../Interfaces/Animal";
import GameOption from "../Interfaces/GameOption";
import Game from "../Interfaces/Game";
import { Dispatch } from "redux";

/*
  Receives all animals data array (AnimalsData)

  Generates 6 unique random numbers form a range of 
  0 to AnimalsData.length

  Uses those random numbers as index and adds those animals
  to the randomAnimalsOptions array. 

  randomAnimalsOptions are the questions in the game
*/
function gameOptionsGenerator(AnimalsData: Animal[]): GameOption[] {
  const randomOptionIndex: number[] = [];
  const randomAnimalOptions = [];

  while (randomOptionIndex.length < 6) {
    const random = Math.floor(Math.random() * (AnimalsData.length - 0));

    if (!randomOptionIndex.includes(random)) {
      randomOptionIndex.push(random);
    }
  }

  for (const index of randomOptionIndex) {
    /*generate a new object with the properties of both.
    This generates an animal object from the data with an added
    property, isOption for game state handling */
    const animalOption = AnimalsData[index];
    const additionalProperty = {
      isActiveOption: true,
    };

    const gameAnimalOption = Object.assign(animalOption, additionalProperty);

    randomAnimalOptions.push(gameAnimalOption);
  }

  return randomAnimalOptions;
}

/* Receives an array of 6 random options
   Returns one random option of that array

   That random option is the question of the game
*/
function questionGenerator(gameOptions: GameOption[]): GameOption {
  const randomIndex = Math.floor(Math.random() * (gameOptions.length - 0));

  return gameOptions[randomIndex];
}

export function newGameData(): Game {
  const options = gameOptionsGenerator(AnimalsData);

  const question = questionGenerator(options);

  return { question: question, options: options };
}

function wrongAnswer(animalId: number, dispatch: Dispatch) {
  vibrate([100]);

  dispatch(changeVictoryStatus(result.incorrect.show));
  setTimeout(() => {
    dispatch(changeVictoryStatus(result.incorrect.hide));
  }, 600);

  dispatch(wrongOptionSelected(animalId));
}

function correctAnswer(
  game: Game,
  dispatch: Dispatch,
  playVictorySound: HTMLAudioElement
) {
  let newGame: Game;

  //generate a newgame avoiding generating with the same question as the one last used
  do {
    newGame = newGameData();
  } while (newGame.question === game.question);

  vibrate([100, 75, 100]);

  dispatch(changeVictoryStatus(result.correct.show));
  playVictorySound.play();
  setTimeout(() => {
    dispatch(changeVictoryStatus(result.correct.hide));
  }, 2000);

  setTimeout(() => {
    dispatch(generateNewGame(newGame));
  }, 2000);
}

export function checkAnswer(
  animalId: number,
  game: Game,
  dispatch: Dispatch,
  playVictorySound: HTMLAudioElement
) {
  animalId === game.question.id
    ? correctAnswer(game, dispatch, playVictorySound)
    : wrongAnswer(animalId, dispatch);
}
