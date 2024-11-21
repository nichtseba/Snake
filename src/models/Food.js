import SnakeM from "../models/SnakeM.js";
export default class Food extends Phaser.GameObjects.Image {
  // constructor(scene, field) {

  //     this.scene = scene;
  //     this.field = field;

  //     // Erstelle das Essen an einer zufälligen Position
  //     const position = this.field.getRandomPosition();
  //     this.food = this.scene.physics.add.image(position.x, position.y, 'apple02').setInteractive();

  //     // Setze den Ursprung des Rechtecks auf die Mitte
  //     this.food.setOrigin(0.5);
  //     this.food.setScale(0.05)
  // }

  // // Methode, um das Essen an eine neue Position zu setzen
  // respawn() {
  //     const position = this.field.getRandomPosition();
  //     this.food.setPosition(position.x, position.y);
  // }

  constructor(scene, x, y, snake) {
    super(scene, x, y, "food");
    this.scene.add.existing(this);
    this.snake = snake; // Speichere die Referenz auf die Schlange
  }

  reposition() {
    let bodyPartLength = this.snake.bodyPartLength; // Zugriff über die übergebene Referenz
    let x = Phaser.Math.Between(
      0,
      (this.scene.game.config.width / bodyPartLength) - 1
    );
    let y = Phaser.Math.Between(
      0,
      (this.scene.game.config.height / bodyPartLength) - 1
    );
    x = bodyPartLength * x + 0.5 * bodyPartLength;
    y = bodyPartLength * y + 0.5 * bodyPartLength;

    let bodyParts = this.snake.body;
    this.setPosition(x, y);

    for (let i = 1; i < bodyParts.length; i++) {
      let spriteBounds = bodyParts[i].getBounds();
      if (spriteBounds.contains(x, y)) {
        this.reposition(); // Rekursive Neupositionierung bei Kollision
        return; // Beende die aktuelle Iteration
      }
    }
  }
}

