import Button from "../Button/Button.tsx";
import { GameModesData } from "../../Utils/GameModesData.tsx";

import "./Navbar.css";
import { changeGameMode } from "../../Reducers/gameModeReducer.tsx";
import { generateNewGame } from "../../Reducers/gameGeneratorReducer.tsx";
import { newGameData } from "../../Utils/GameUtils.tsx";
import { useDispatch, useSelector } from "react-redux";

export default function Navbar() {
  const activeGameMode = useSelector((state) => state.gameMode);

  const dispatch = useDispatch();

  const generateNewGameAndChangeGameMode = (gameMode) => {
    dispatch(generateNewGame(newGameData()));
    dispatch(changeGameMode(gameMode));
  };

  return (
    <div className="navbar">
      {GameModesData.map((gameMode) => {
        return (
          <Button
            key={gameMode.id}
            imgUrl={gameMode.imgUrl}
            className={
              gameMode.name === activeGameMode.name
                ? "btn-navbar isActive"
                : "btn-navbar"
            }
            action={() => generateNewGameAndChangeGameMode(gameMode)}
          />
        );
      })}
    </div>
  );
}
