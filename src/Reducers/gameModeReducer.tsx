import { GameModesData } from "../Utils/GameModesData";

const initialState = GameModesData[0];
export const gameModeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "@game_mode/change": {
      console.log("ACTION TYPE: " + action.type);

      const newGameMode = action.payload;

      const newState = { id: newGameMode.id, name: newGameMode.name };

      return newState;
    }
    default:
      return state;
  }
};

export const changeGameMode = (mode) => {
  return {
    type: "@game_mode/change",
    payload: {
      id: mode.id,
      name: mode.name,
    },
  };
};
