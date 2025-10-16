import addCollected from "./collected";

const addPlayer = (k, x, y) => {
  const player = k.add([
    k.sprite("frog-idle"),
    k.body({ jumpForce: 200 }),
    k.area(),
    k.doubleJump(1),
    k.pos(x, y),
    k.state("idle", ["idle", "walk", "jump", "double-jump", "fall"]),
    "player",
    {
      speed: 150,
      facingRight: true,
      prevFacingRight: true,
      checkpoint: null,
      canMove: true,
      lives: 2,
      score: 0,
      respawn() {
        if (this.checkpoint && this.lives > 0) {
          this.pos = this.checkpoint;
          this.hidden = false;
          this.canMove = true;
          addCollected(k, this.pos.x, this.pos.y);
        }
      },
      die() {
        this.lives -= 1;

        if (this.lives < 1) {
          k.wait(3, () => {
            k.go("game-over");
          });
        }

        addCollected(k, this.pos.x, this.pos.y);
        if (this.lives < 1) {
          this.destroy();
        } else {
          this.hidden = true;
          this.canMove = false;
        }
      },
    },
  ]);

  player.onCollide("fruit", (fruit) => {
    fruit.enterState("collected");
    player.score += 1;
  });

  player.onCollide("checkpoint", (checkpoint) => {
    if (!checkpoint.isRaised) {
      player.checkpoint = checkpoint.pos;
      checkpoint.enterState("raise");
    }
  });

  player.onUpdate(() => {
    const left = k.isKeyDown("left");
    const right = k.isKeyDown("right");
    const up = k.isKeyPressed("up") | k.isKeyPressed("space");

    if (up) {
      if (player.isGrounded()) {
        player.jump();
        player.enterState("jump");
      } else {
        player.doubleJump();
        player.enterState("double-jump");
      }
    }

    if (player.isFalling()) {
      player.enterState("fall");
    }

    if (left && player.canMove) {
      player.facingRight = false;
      player.move(-player.speed, 0);
    }

    if (right && player.canMove) {
      player.facingRight = true;
      player.move(player.speed, 0);
    }

    if (player.facingRight !== player.prevFacingRight) {
      player.flipX = !player.facingRight;
      player.prevFacingRight = player.facingRight;
    }

    if (player.isGrounded()) {
      if (left || right) {
        if (player.state !== "walk") {
          player.enterState("walk");
        }
      } else {
        if (player.state !== "idle") {
          player.enterState("idle");
        }
      }
    }
  });

  player.onStateEnter("idle", () => {
    player.sprite = "frog-idle";
    player.flipX = !player.facingRight;
    player.play("idle");
  });
  player.onStateEnter("walk", () => {
    player.sprite = "frog-run";
    player.flipX = !player.facingRight;
    player.play("run");
  });
  player.onStateEnter("jump", () => {
    player.sprite = "frog-jump";
    player.flipX = !player.facingRight;
    player.play("jump");
  });
  player.onStateEnter("fall", () => {
    player.sprite = "frog-fall";
    player.flipX = !player.facingRight;
    player.play("fall");
  });
  player.onStateEnter("double-jump", () => {
    player.sprite = "frog-double-jump";
    player.flipX = !player.facingRight;
    player.play("doubleJump");
  });

  return player;
};

export default addPlayer;
