import { AnyAction } from "redux";
import { IResultConfig } from "../Interfaces/IResultConfig";

export const victoryStatusReducer = (
  state = { showSnackbar: false, isCorrect: false, showLottie: false },
  action: AnyAction
) => {
  switch (action.type) {
    case "@victory_status/change": {
      console.log("ACTION TYPE: " + action.type);

      const newState = action.payload;

      return newState;
    }
    default:
      return state;
  }
};

export const changeVictoryStatus = (status: IResultConfig) => {
  return {
    type: "@victory_status/change",
    payload: status,
  };
};
