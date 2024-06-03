import { AnyAction } from "redux";
import Game from "../Interfaces/Game";

let newGameState;
export const gameGeneratorReducer = (state = {}, action: AnyAction) => {
  switch (action.type) {
    case "@game_generator/new_game":
      console.log("ACTION TYPE: " + action.type);

      newGameState = action.payload;

      return newGameState;
    case "@game_generator/wrong_option": {
      console.log("ACTION TYPE: " + action.type);

      const wrongOptionId = action.payload.id;

      newGameState = Object.create(state);

      for (const animal of newGameState.options) {
        if (animal.id === wrongOptionId) {
          animal.isActiveOption = false;
        }
      }

      return newGameState;
    }
    default:
      return state;
  }
};

export const generateNewGame = (game: Game) => {
  return {
    type: "@game_generator/new_game",
    payload: game,
  };
};

export const wrongOptionSelected = (id: number) => {
  return {
    type: "@game_generator/wrong_option",
    payload: { id: id },
  };
};
