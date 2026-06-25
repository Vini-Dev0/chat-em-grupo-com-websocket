import express from "express";
import path from "path";
import ejs from "ejs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class App {
  constructor() {
    this.app = express();
    this.middlewares();
  }
  middlewares() {
    this.app.use(express.json());
    this.app.use(express.static(path.join(__dirname, "public")));
    this.app.set("views", path.join(__dirname, "public"));
    this.app.engine("html", ejs.renderFile);
    this.app.set("view engine", "html");

    this.app.use("/", (req, resp) => {
      resp.render("index.html");
    });
  }
}

export default new App().app;
