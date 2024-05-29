import { useSelector } from "react-redux";
import NameGame from "../Games/NameGame";
import PadGame from "../Games/PadGame";
import ShapeGame from "../Games/ShapeGame";
import SoundGame from "../Games/SoundGame";
import "./Content.css";

export default function Content() {
  const activeGame = useSelector((state) => state.gameMode);

  function gameSwitch(activeGame) {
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
