import { GameModesData } from "../../Utils/GameModesData.tsx";

import "./Navbar.css";
import { changeGameMode } from "../../Reducers/gameModeReducer.tsx";
import { generateNewGame } from "../../Reducers/gameGeneratorReducer.tsx";
import { newGameData } from "../../Utils/GameUtils.tsx";
import { useDispatch, useSelector } from "react-redux";
import GameMode from "../../Interfaces/GameMode.tsx";
import Button from "../Button/Button.tsx";
import { IRootState } from "../../Store/store.tsx";

export default function Navbar() {
  const activeGameMode = useSelector((state: IRootState) => state.gameMode);

  const dispatch = useDispatch();

  const generateNewGameAndChangeGameMode = (gameMode: GameMode) => {
    dispatch(generateNewGame(newGameData()));
    dispatch(changeGameMode(gameMode));
  };

  return (
    <div className="navbar">
      {GameModesData.map((gameMode) => {
        return (
          <Button
            key={gameMode.name}
            imgUrl={gameMode.imgUrl}
            className={
              gameMode.name === activeGameMode.name
                ? "btn-navbar isActive"
                : "btn-navbar"
            }
            onClick={() => generateNewGameAndChangeGameMode(gameMode)}
          />
        );
      })}
    </div>
  );
}
