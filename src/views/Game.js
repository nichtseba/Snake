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
    this.load.image("snakeRight", "assets/head_right.png");
    this.load.image("snakeLeft", "assets/snake/head_left.png");
    this.load.image("snakeUp", "assets/snake/head_up.png");
    this.load.image("snakeDown", "assets/snake/head_down.png");
    this.load.image("bodyHorizontal", "assets/snake/body_horizontal.png");
    this.load.image("bodyVertical", "assets/snake/body_vertical.png");
    this.load.image("bodyRightUp", "assets/snake/body_rightup.png");
    this.load.image("bodyRightDown", "assets/snake/body_rightdown.png");
    this.load.image("bodyDownRight", "assets/snake/body_downright.png");
    this.load.image("bodyUpRight", "assets/snake/body_upright.png");
    this.load.image("tailRight", "assets/snake/tail_right.png");
    this.load.image("tailLeft", "assets/snake/tail_left.png");
    this.load.image("tailUp", "assets/snake/tail_up.png");
    this.load.image("tailDown", "assets/snake/tail_down.png");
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
