import Food from "../models/Food.js";
import Field from "../models/Field.js";
import pngImages from "../assets/images/*.png";
import jpgImages from "../assets/images/*.jpg";
import Phaser from "phaser";
import SnakeM from "../models/SnakeM.js";

export default class Game extends Phaser.Scene {
  preload() {
    this.load.image("apple", pngImages.apple);
    this.load.image("apple02", jpgImages.apple02);
    this.load.image("snakeRight", pngImages.head_right.png);
    this.load.image("snakeLeft", pngImages.head_left.png);
    this.load.image("snakeUp", pngImages.head_up.png);
    this.load.image("snakeDown", pngImages.head_down.png);
    this.load.image("bodyHorizontal", pngImages.body_horizontal.png);
    this.load.image("bodyVertical", pngImages.body_vertical.png);
    this.load.image("bodyRightUp", pngImages.body_rightup.png);
    this.load.image("bodyRightDown", pngImages.body_rightdown.png);
    this.load.image("bodyDownRight", pngImages.body_downright.png);
    this.load.image("bodyUpRight", pngImages.body_upright.png);
    this.load.image("tailRight", pngImages.tail_right.png);
    this.load.image("tailLeft", pngImages.tail_left.png);
    this.load.image("tailUp", pngImages.tail_up.png);
    this.load.image("tailDown", pngImages.tail_down.png);
  }

  create() {
    this.field = new Field(this, this.scale.width, this.scale.height, 50);
    this.field.drawGrid();
    this.snakeM = new SnakeM(this, 400, 100);
    this.physics.world.enable(this.snakeM.body[0]);


    this.food = new Food(this, this.field);
  }

  update() {
    this.food.food.on("pointerdown", () => {
      this.food.respawn();
    });
  }
}
