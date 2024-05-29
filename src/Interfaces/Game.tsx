import GameOption from "./GameOption";

export default interface Game {
  question: GameOption;
  options: GameOption[];
}
