export default (k) => {
  let shouldInspect = false;

  k.onKeyPress("d", () => {
    shouldInspect = !shouldInspect;
    debug.inspect = shouldInspect;
  });
};
