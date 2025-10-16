export default (k, name, layerName) => {
  for (let x = 0; x < width(); x += 64) {
    for (let y = 0; y < height(); y += 64) {
      k.add([k.sprite(name), k.layer(layerName), k.pos(x, y), k.fixed()]);
    }
  }
};
