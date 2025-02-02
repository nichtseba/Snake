import { startGame } from "../main.js";
let prevLevel = 1;
export default class HtmlController {
  constructor(HtmlModel) {
    this.htmlModel = HtmlModel;
    this.initListeners();
  }
  initListeners() {
    const startButton = document.getElementById("startButton");
    if (startButton) {
      startButton.addEventListener("click", () => {
        this.htmlModel.setLevelId(prevLevel);
        this.startGameHandler();
      });
    }
    const level1Button = document.querySelector(".level1");
    const level2Button = document.querySelector(".level2");
    const level3Button = document.querySelector(".level3");

    if (level1Button) {
      level1Button.addEventListener("click", () => {
        this.htmlModel.setLevelId(1);
        this.startGameHandler();
      });
    }
    if (level2Button) {
      level2Button.addEventListener("click", () => {
        this.htmlModel.setLevelId(2);
        this.startGameHandler();
      });
    }
    if (level3Button) {
      level3Button.addEventListener("click", () => {
        this.htmlModel.setLevelId(3);

        this.startGameHandler();
      });
    }

    const labButton = document.querySelector(".LabyrinthButton");
    if (labButton) {
      labButton.addEventListener("click", () => {
        this.htmlModel.setLevelId(1);
        this.htmlModel.setGameModeId(1);
        this.startGameHandler();
      });
    }
  }

  startGameHandler() {
    console.log("Spiel wird gestartet...");
    this.hideMenus();
    prevLevel = this.htmlModel.getLevelId();
    startGame(this.htmlModel.getLevelId(), this.htmlModel.getSkinId()); // Hier wird die Methode aus gameStarter.js aufgerufen
  }

  hideMenus() {
    const menuContainer = document.querySelector(".MenuContainer");
    const menuContainer2 = document.querySelector(".MenuContainer2");

    menuContainer.style.display = "none";
    menuContainer2.style.display = "none";
  }

  showMenus() {
    this.htmlModel.updateText();
    const menuContainer = document.querySelector(".MenuContainer");

    menuContainer.style.display = "flex";
  }

  handleDeath() {
    console.log("handledeath");
    this.htmlModel.changeStatusText("Du bist gestorben :/");
    this.htmlModel.setGameModeId(0);
    this.showMenus();
  }
}
