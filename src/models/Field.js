export default class Field {
    constructor(scene, width, height, tileSize) {
        this.scene = scene;
        this.width = width;
        this.height = height;
        this.tileSize = tileSize;

        // Berechne die Anzahl der Spalten und Zeilen
        this.cols = Math.floor(width / tileSize);
        this.rows = Math.floor(height / tileSize);
    }

    // Methode, die eine Position an das Raster anpasst
    alignToGrid(x, y) {
        return {
            x: Math.floor(x / this.tileSize) * this.tileSize + this.tileSize / 2,
            y: Math.floor(y / this.tileSize) * this.tileSize + this.tileSize / 2
        };
    }

    // Methode, die eine zufällige Position im Raster zurückgibt
    getRandomPosition() {
        const gridWidth = this.scene.scale.width / this.tileSize;
        const gridHeight = this.scene.scale.height / this.tileSize;
      
        // Wähle eine zufällige Gitterlinie, ohne die äußersten zu wählen
        const xIndex = Phaser.Math.Between(1, gridWidth - 2); // Index der Tile-Spalte
        const yIndex = Phaser.Math.Between(1, gridHeight - 2); // Index der Tile-Reihe
      
        // Berechne die exakte Kreuzungsposition
        const x = xIndex * this.tileSize;
        const y = yIndex * this.tileSize;
      
        return { x, y };
      }

    // Methode, die das Raster zeichnet
    drawGrid() {
        this.graphics = this.scene.add.graphics({ lineStyle: { width: 1, color: 0xff0000 } });
        for (let x = 0; x <= this.width; x += this.tileSize) {
            this.graphics.lineBetween(x, 0, x, this.height);
        }
        for (let y = 0; y <= this.height; y += this.tileSize) {
            this.graphics.lineBetween(0, y, this.width, y);
        }
    }

    // Zerstört das Spielfeld und entfernt alle visuellen Komponenten
    destroy() {
        console.log("Destroying graphics...");
        if (this.graphics) {
            // Zerstöre die Grafiken, die das Spielfeld zeichnen
            this.graphics.clear();
            this.graphics.destroy();
        }
        console.log("Destroying graphics...");
    }
}
