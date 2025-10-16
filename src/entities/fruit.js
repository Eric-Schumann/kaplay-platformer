import addCollected from "./collected";

export default (k, name, x, y) => {
  const fruit = k.add([
    sprite(name),
    pos(x, y),
    area({
      scale: 0.5,
      offset: { x: 1, y: 1 },
    }),
    state("idle", ["collected", "idle"]),
    "fruit",
  ]);

  fruit.onStateEnter("collected", () => {
    addCollected(k, fruit.pos.x, fruit.pos.y);
    fruit.destroy();
  });

  fruit.play("idle");

  return fruit;
};
