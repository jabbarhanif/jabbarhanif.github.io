import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./tmp_loader.mjs", pathToFileURL(process.cwd() + "/"));
