// MysteryBox.js
import Item from './Item';
import SpeedUp from './SpeedUp'; // Beispiel für Speed-Up Item
import Multiplikator from './Multiplikator'; // Beispiel für das Multiplikator Item
import HelmetItem from './Helmet';

export default class MysteryBox extends Item {
  constructor(scene, field) {
    super(scene, field, 'mysteryBox');
    this.items = [SpeedUp, Multiplikator, HelmetItem]; // Liste von möglichen Power-ups
  }

  onCollision(snake) {
    // Zufälliges Power-up auswählen
    const randomItemClass = Phaser.Utils.Array.GetRandom(this.items);
    const randomItem = new randomItemClass(this.scene, this.field);

    // Erstelle das Power-up und gebe es der Schlange
    randomItem.onCollision(snake);

    // Zerstöre das MysteryBox-Item nach der Kollision
    this.destroy();
  }
}
