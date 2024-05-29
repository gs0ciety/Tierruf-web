import { combineReducers, createStore } from "redux";
import { gameGeneratorReducer } from "../Reducers/gameGeneratorReducer";
import { gameModeReducer } from "../Reducers/gameModeReducer";
import { victoryStatusReducer } from "../Reducers/victoryStatusReducer";

const reducer = combineReducers({
  gameMode: gameModeReducer,
  gameGenerator: gameGeneratorReducer,
  victoryStatus: victoryStatusReducer,
});

export const store = createStore(reducer);
