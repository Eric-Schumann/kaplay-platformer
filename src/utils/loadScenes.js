import mainScene from "../scenes/main";
import gameOverScene from "../scenes/gameOver";

export default (k) => {
  const scenes = [
    { name: "main", scene: mainScene },
    { name: "game-over", scene: gameOverScene },
  ];

  scenes.forEach((s) => {
    k.scene(s.name, () => s.scene(k));
  });
};
