import addPlayer from "../entities/player";
import addFruit from "../entities/fruit";
import addCheckpoint from "../entities/checkpoint";
import addBackground from "../entities/background";

import debug from "../utils/debug";

export default (k) => {
  k.setLayers(["background", "gameobjects", "ui"], "gameobjects");
  addBackground(k, "blue", "background");
  const player = addPlayer(k, 20, 20);
  const livesText = k.add([
    k.text(`Lives: ${player.lives}`),
    k.pos(10, 10),
    k.layer("ui"),
  ]);
  const scoreText = k.add([
    k.text(`Score: ${player.score}`),
    k.pos(250, 10),
    k.layer("ui"),
  ]);
  k.add([
    pos(0, 300),
    rect(500, 25),
    outline(4),
    area(),
    body({ isStatic: true }),
  ]);

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      addFruit(k, "cherries", i * 50, 200);
    }
  }

  k.onUpdate(() => {
    livesText.text = `Lives: ${player.lives}`;
    scoreText.text = `Score: ${player.score}`;
  });

  addCheckpoint(k, 100, 235);
  addCheckpoint(k, 300, 235);

  debug(k);

  k.onKeyPress("k", () => {
    player.die();
    k.wait(2, () => {
      player.respawn();
    });
  });
};
