import { AnyAction } from "redux";
import GameMode from "../Interfaces/GameMode";
import GameModeReducer from "../Interfaces/GameModeReducer";
import { GameModesData } from "../Utils/GameModesData";

const initialState: GameModeReducer = GameModesData[0];
export const gameModeReducer = (
  state: GameModeReducer = initialState,
  action: AnyAction
): GameModeReducer => {
  switch (action.type) {
    case "@game_mode/change": {
      console.log("ACTION TYPE: " + action.type);

      const newGameMode = action.payload;

      const newState: GameModeReducer = {
        id: newGameMode.id,
        name: newGameMode.name,
      };

      return newState;
    }
    default:
      return state;
  }
};

export const changeGameMode = (GameMode: GameMode) => {
  return {
    type: "@game_mode/change",
    payload: {
      id: GameMode.id,
      name: GameMode.name,
    },
  };
};
