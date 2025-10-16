import kaplay from "kaplay";
import loadSprites from "./utils/loadSprites";
import loadScenes from "./utils/loadScenes";

const k = kaplay({
  scale: 2,
  crips: true,
  background: [100, 100, 100],
});

k.setGravity(300);

loadSprites(k);
loadScenes(k);

k.onLoad(() => {
  k.go("main");
});
