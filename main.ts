import { cpSync, mkdirSync } from "node:fs";
mkdirSync("game", { recursive: true });
cpSync("escape-room.html", "game/index.html");
console.log("Escape room game ready at game/index.html");




