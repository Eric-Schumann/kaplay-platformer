export default (k, x, y) => {
  const collected = k.add([sprite("collected"), pos(x, y)]);

  collected.play("collected");

  collected.onAnimEnd(() => {
    collected.destroy();
  });

  return collected;
};
