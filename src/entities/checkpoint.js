export default (k, x, y) => {
  const checkpoint = k.add([
    k.sprite("checkpoint-no-flag"),
    k.area({ scale: 0.5, offset: { x: 8, y: 8 } }),
    k.pos(x, y),
    k.state("down", ["idle", "down", "raise"]),
    "checkpoint",
    {
      isRaised: false,
    },
  ]);

  checkpoint.onAnimEnd(() => {
    checkpoint.enterState("idle");
  });

  checkpoint.onStateEnter("idle", () => {
    checkpoint.sprite = "checkpoint-idle";
    checkpoint.play("idle");
  });

  checkpoint.onStateEnter("raise", () => {
    checkpoint.sprite = "checkpoint-raise";
    checkpoint.collisionIgnore = ["player"];
    checkpoint.play("raise");
  });

  return checkpoint;
};
