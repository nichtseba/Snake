export default class SnakeM {
  constructor(scene) {
    this.scene = scene; // Die aktuelle Szene, in der die Schlange gerendert wird
    this.body = []; // Array, das alle Körperteile der Schlange enthält (inkl. Kopf und Schwanz)
    this.positions = []; // Positionen der Segmente, um Bewegungen zu synchronisieren
    this.directions = []; // Richtung der Bewegung für jedes Segment
    this.gameStarted = false; // Status: Ist das Spiel gestartet?

    //In Controller Klasse später
    this.keyLock = false; // Sperrt Tasteneingaben, um schnelle Richtungswechsel zu verhindern
    this.moveEvents = []; // Sammlung von Eingaben für Bewegungen

    this.bodyParts = []; // Speicher für Körpersegment-Bilder

    // Kopf der Schlange erstellen
    this.snakeHead = this.scene.physics.add.sprite(100, 300, "snakeRight");
    this.snakeHead.setCollideWorldBounds(true);
    this.snakeHead.body.onWorldBounds = true;

    // Event: Wenn der Kopf die Weltgrenzen berührt
    this.snakeHead.body.world.on("worldbounds", this.endGame, this);

    // Kopf zur Körperliste hinzufügen
    this.body.push(this.snakeHead);

    // Abstand zwischen Körpersegmenten basierend auf der Kopfbreite
    this.bodyPartLength = this.snakeHead.displayWidth;

    // Schwanz der Schlange erstellen und hinzufügen
    this.body.push(
      this.scene.physics.add.sprite(100 - this.bodyPartLength, 300, "tailLeft") //berechnung damit der schwanz direkt hinterm kopf spawnt
    );

    
    // Bewegung initialisieren
    this.direction = Phaser.Math.Vector2.RIGHT; // Startet mit Bewegung nach rechts
    this.directions.unshift(this.direction.clone()); // Erste Richtung speichern

    // TODO Sounds laden 
    // this.eat = this.scene.sound.add("eat"); // Sound beim Essen
    // this.hit = this.scene.sound.add("hit"); // Sound beim Zusammenstoß

    //TODO auslagern
    // Bewegungsgeschwindigkeit und andere Eigenschaften
    this.moveTime = 0; // Zeit für den nächsten Schritt
    this.score = 0; // Anfangspunktzahl
    this.speed = 150; // Geschwindigkeit (Millisekunden pro Bewegung)
    this.alive = true; // Schlange ist am Leben

    // Animationen für Bewegungen erstellen
    scene.anims.create({
      key: "moveUp",
      frames: [{ key: "snakeUp" }],
    });
    scene.anims.create({
      key: "moveDown",
      frames: [{ key: "snakeDown" }],
    });
    scene.anims.create({
      key: "moveLeft",
      frames: [{ key: "snakeLeft" }],
    });
    scene.anims.create({
      key: "moveRight",
      frames: [{ key: "snakeRight" }],
    });
  }
  endGame() {
    this.alive = false;
    console.log("Game Over!");
  }
}
