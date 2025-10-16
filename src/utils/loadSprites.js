export default (k) => {
  const fruits = [
    "Apple",
    "Bananas",
    "Cherries",
    "Orange",
    "Pineapple",
    "Strawberry",
  ];

  const backgrounds = [
    "Blue",
    "Brown",
    "Gray",
    "Green",
    "Pink",
    "Purple",
    "Yellow",
  ];

  backgrounds.forEach((background) => {
    k.loadSprite(
      background.toLowerCase(),
      `sprites/backgrounds/${background}.png`
    );
  });

  fruits.forEach((fruit) => {
    k.loadSprite(fruit.toLowerCase(), `sprites/fruits/${fruit}.png`, {
      sliceX: 17,
      sliceY: 1,
      anims: {
        idle: {
          from: 0,
          to: 16,
          loop: true,
          speed: 25,
        },
      },
    });
  });

  k.loadSprite(
    "checkpoint-idle",
    "sprites/checkpoint/Checkpoint (Flag Idle)(64x64).png",
    {
      sliceX: 10,
      sliceY: 1,
      anims: {
        idle: {
          from: 0,
          to: 9,
          loop: true,
        },
      },
    }
  );

  k.loadSprite("checkpoint-raise", "sprites/checkpoint/Checkpoint_Raise.png", {
    sliceX: 26,
    sliceY: 1,
    anims: {
      raise: {
        from: 0,
        to: 25,
        loop: false,
      },
    },
  });

  k.loadSprite(
    "checkpoint-no-flag",
    "sprites/checkpoint/Checkpoint (No Flag).png"
  );

  k.loadSprite("frog-run", "sprites/player/Run (32x32).png", {
    sliceX: 12,
    sliceY: 1,
    anims: {
      run: {
        from: 0,
        to: 11,
        speed: 15,
        loop: true,
      },
    },
  });

  k.loadSprite("frog-idle", "sprites/player/Idle (32x32).png", {
    sliceX: 11,
    sliceY: 1,
    anims: {
      idle: {
        from: 0,
        to: 10,
        speed: 15,
        loop: true,
      },
    },
  });

  k.loadSprite("frog-jump", "sprites/player/Jump (32x32).png", {
    sliceX: 0,
    sliceY: 1,
    anims: {
      jump: {
        from: 0,
        to: 0,
      },
    },
  });

  k.loadSprite("frog-fall", "sprites/player/Fall (32x32).png", {
    sliceX: 0,
    sliceY: 1,
    anims: {
      fall: {
        from: 0,
        to: 0,
      },
    },
  });

  k.loadSprite("frog-double-jump", "sprites/player/Double Jump (32x32).png", {
    sliceX: 6,
    sliceY: 1,
    anims: {
      doubleJump: {
        from: 0,
        to: 5,
        loop: false,
      },
    },
  });

  k.loadSprite("collected", "sprites/fruits/Collected.png", {
    sliceX: 6,
    sliceY: 1,
    anims: {
      collected: {
        from: 0,
        to: 5,
        loop: false,
        speed: 20,
      },
    },
  });
};
