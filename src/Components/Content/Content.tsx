import { useSelector } from "react-redux";
import NameGame from "../Games/NameGame";
import PadGame from "../Games/PadGame";
import ShapeGame from "../Games/ShapeGame";
import SoundGame from "../Games/SoundGame";
import "./Content.css";
import { IRootState } from "../../Store/store";
import GameModeReducer from "../../Interfaces/GameModeReducer";

export default function Content() {
  const activeGame = useSelector((state: IRootState) => state.gameMode);

  function gameSwitch(activeGame: GameModeReducer) {
    switch (activeGame.name) {
      default:
      case "pad":
        return <PadGame />;
      case "shape":
        return <ShapeGame />;
      case "sound":
        return <SoundGame />;
      case "name":
        return <NameGame />;
    }
  }

  return <div className="content">{gameSwitch(activeGame)}</div>;
}
