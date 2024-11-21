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
    // const startPosition = this.scene.field.alignToGrid(100, 300);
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
    // const tailPosition = this.scene.field.alignToGrid(
    //   startPosition.x - this.scene.field.tileSize,
    //   startPosition.y
    // );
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
  faceDirection(vector, animation) {
    this.gameStarted = true;
    let oppositeVector = new Phaser.Math.Vector2(-vector.x, -vector.y);
    if (!this.keyLock && !this.direction.equals(oppositeVector)) {
      this.moveEvents.push(vector);
      this.keyLock = true;
      this.snakeHead.anims.play(animation, true);
    }
  }

  //updated den Zustand an einer gewissen Zeit wird in jedem Frame aufgerufen TODO wahrscheinlich in View
  update(time) {
    if (time >= this.moveTime && this.gameStarted) {
      //time aktueller Zeitpunkt MoveTime: angabe wieviel Zeit zwischen den Eingaben vergehen muss
      this.keyLock = false;
      if (this.moveEvents.length > 0) {
        this.direction = this.moveEvents.shift();
      }
      this.move();
      return true; //erfolgreiche bewegung
    }
    return false;
  }
  //Move Funktion um die Schlange zu bewegen
  //Kopf wird bewegt und alle Körperteile nehmen die Position ihres Vorgängers an
  move() {
    let oldHeadPosition = { x: this.snakeHead.x, y: this.snakeHead.y };
    this.directions.unshift(this.direction.clone());
    this.snakeHead.x += this.direction.x * this.bodyPartLength;
    this.snakeHead.y += this.direction.y * this.bodyPartLength;

    if (
      this.snakeHead.x > this.scene.game.config.width ||
      this.snakeHead.x < 0 ||
      this.snakeHead.y > this.scene.game.config.height ||
      this.snakeHead.y < 0
    )
      return;

    for (let i = 1; i < this.body.length; i++) {
      let oldBodyPosition = { x: this.body[i].x, y: this.body[i].y };
      let oldBodyDirection = this.directions[i];
      this.body[i].x = oldHeadPosition.x;
      this.body[i].y = oldHeadPosition.y;
      oldHeadPosition = oldBodyPosition;
      this.setBodyPartTexture(i, oldBodyDirection);
    }
    this.setTailTexture();
    if (this.positions.length > this.body.length * this.bodyPartLength) {
      this.positions.pop();
      this.directions.pop();
    }
    this.moveTime = this.scene.time.now + this.speed;
  }

  setBodyPartTexture(i, oldBodyDirection) {
    if (!oldBodyDirection.equals(this.directions[i - 1])) {
      let prevDirection = `${this.directions[i - 1].x},${
        this.directions[i - 1].y
      }`;
      let currDirection = `${oldBodyDirection.x},${oldBodyDirection.y}`;
      let textureMap = {
        "1,0,0,-1": "bodyUpRight",
        "0,1,-1,0": "bodyUpRight",
        "-1,0,0,1": "bodyRightUp",
        "0,-1,1,0": "bodyRightUp",
        "0,1,1,0": "bodyRightDown",
        "-1,0,0,-1": "bodyRightDown",
        "0,-1,-1,0": "bodyDownRight",
        "1,0,0,1": "bodyDownRight",
      };
      let directionKey = `${prevDirection},${currDirection}`;
      this.body[i].setTexture(textureMap[directionKey]);
    } else {
      if (oldBodyDirection.y != 0) {
        this.body[i].setTexture("bodyVertical");
      } else {
        this.body[i].setTexture("bodyHorizontal");
      }
    }
  }
  setTailTexture() {
    let tailIndex = this.body.length - 1;
    if (tailIndex > 0) {
      let prevDirection = this.directions[tailIndex - 1];
      let textureMap = {
        "0,-1": "tailDown",
        "0,1": "tailUp",
        "-1,0": "tailRight",
        "1,0": "tailLeft",
      };
      let directionKey = `${prevDirection.x},${prevDirection.y}`;
      this.body[tailIndex].setTexture(textureMap[directionKey]);
    }
  }
  grow() {
    // Position des letzten Teils der Schlange ermitteln
    console.log(this.bodyPartLength);
    let lastPart = this.body[this.body.length - 1];
    let newPart = this.scene.physics.add.sprite(
      -1 * this.bodyPartLength,
      -1 * this.bodyPartLength,
      "tailRight"
    );

    // Neues Segment zur Schlange hinzufügen
    this.bodyParts.push(newPart);
    this.body.push(newPart);

    // Richtung für das neue Segment übernehmen
    this.directions.push(this.directions[this.directions.length - 1]);

    // Kollisionsprüfung hinzufügen
    this.scene.physics.add.collider(
      this.snakeHead,
      newPart,
      this.endGame,
      null,
      this
    );
  }
}
