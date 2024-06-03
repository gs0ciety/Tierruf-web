import { combineReducers, createStore } from "redux";
import { gameGeneratorReducer } from "../Reducers/gameGeneratorReducer";
import { gameModeReducer } from "../Reducers/gameModeReducer";
import { victoryStatusReducer } from "../Reducers/victoryStatusReducer";

const rootReducer = combineReducers({
  gameMode: gameModeReducer,
  gameGenerator: gameGeneratorReducer,
  victoryStatus: victoryStatusReducer,
});

export type IRootState = ReturnType<typeof rootReducer>;

export const store = createStore(rootReducer);
