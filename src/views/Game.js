import Food from "../models/Food.js";
import Field from "../models/Field.js";
import pngImages from "../assets/images/*.png";
import jpgImages from "../assets/images/*.jpg";
import SnakePngImages from "../assets/snake/*.png";
import Phaser from "phaser";
import SnakeM from "../models/SnakeM.js";

export default class Game extends Phaser.Scene {
  preload() {
    this.load.image("apple", pngImages.apple);
    this.load.image("apple02", jpgImages.apple02);
    this.load.image("snakeRight", SnakePngImages.head_right);
    this.load.image("snakeLeft", SnakePngImages.head_left);
    this.load.image("snakeUp", SnakePngImages.head_up);
    this.load.image("snakeDown", SnakePngImages.head_down);
    this.load.image("bodyHorizontal", SnakePngImages.body_horizontal);
    this.load.image("bodyVertical", SnakePngImages.body_vertical);
    this.load.image("bodyRightUp", SnakePngImages.body_rightup);
    this.load.image("bodyRightDown", SnakePngImages.body_rightdown);
    this.load.image("bodyDownRight", SnakePngImages.body_downright);
    this.load.image("bodyUpRight", SnakePngImages.body_upright);
    this.load.image("tailRight", SnakePngImages.tail_right);
    this.load.image("tailLeft", SnakePngImages.tail_left);
    this.load.image("tailUp", SnakePngImages.tail_up);
    this.load.image("tailDown", SnakePngImages.tail_down);
  }

  create() {
    this.field = new Field(this, this.scale.width, this.scale.height, 50);
    this.field.drawGrid();
    this.snakeM = new SnakeM(this, 400, 100);
    this.physics.world.enable(this.snakeM.body[0]);
    this.cursors = this.input.keyboard.createCursorKeys();

    this.food = new Food(this, this.field);
  }

  update(time) {
    this.food.food.on("pointerdown", () => {
      this.food.respawn();
    });

    //Input Controller
    if (!this.snakeM.alive) return;

    let directions = {
      left: Phaser.Math.Vector2.LEFT, 
      right: Phaser.Math.Vector2.RIGHT,
      up: Phaser.Math.Vector2.UP,
      down: Phaser.Math.Vector2.DOWN,
    };
    //animationen die mit den Animationsnamen im Modell übereinstimmen
    let animations = {
      left: "moveLeft",
      right: "moveRight",
      up: "moveUp",
      down: "moveDown",
    };
    //Iteriert über das Direction Object und schaut ob der dazugehörige Cursor gedrückt ist
    // wenn ja dann wird die FaceDirection Methode der Schlange aufgerufen mit der dazugehörigen Animation
    for (let [direction, vector] of Object.entries(directions)) {
      if (this.cursors[direction].isDown) {
        this.snakeM.faceDirection(vector, animations[direction]);
      }
    }
    if (this.snakeM.update(time)) {
    if (this.physics.overlap(this.snakeM.snakeHead, this.food.food)) {
      this.snakeM.grow(); // Schlange wächst
      this.food.respawn(); // Neues Positionieren des Essens
    }
  }
  }
}
