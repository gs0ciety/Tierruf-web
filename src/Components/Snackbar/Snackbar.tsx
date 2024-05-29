import { useSelector } from "react-redux";
import { snackbarMsg } from "../../Utils/ResultData";
import "./Snackbar.css";

function Snackbar() {
  const victoryStatus = useSelector((state) => state.victoryStatus);

  return (
    <div className="snackbar-wrapper">
      <div
        // id={victoryStatus.showSnackbar ? "show" : "hide"}
        id="show"
        className={
          victoryStatus.isCorrect ? "snackbar correct" : "snackbar incorrect"
        }
      >
        <div className="message">
          <span>
            {victoryStatus.isCorrect ? snackbarMsg.correct : snackbarMsg.error}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Snackbar;
