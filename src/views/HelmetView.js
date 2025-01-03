export default class HelmetView {
    constructor(scene, helmetModel) {
      this.scene = scene;
      this.helmetModel = helmetModel;
      this.sprite = null;
      this.createSprite();
    }
  
    createSprite() {
      const position = this.helmetModel.getPosition();
      this.sprite = this.scene.add.sprite(position.x, position.y, this.helmetModel.type);
      this.scene.physics.add.existing(this.sprite);
      this.helmetModel.sprite = this.sprite; // Setze das Sprite im Model
    }
  
    updatePosition() {
      const position = this.helmetModel.getPosition();
      this.sprite.setPosition(position.x, position.y);
    }
  
    destroy() {
      if (this.sprite) {
        this.sprite.destroy();
        this.sprite = null;
      }
    }
  }