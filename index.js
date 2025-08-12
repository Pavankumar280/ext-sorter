import fs from "fs/promises"
import fsn from "fs"
import path from "path"

console.log(fs)
const basePath = "D:\\...p\\Backend\\Clutter";
let files = await fs.readdir(basePath);

for (const item of files) {
    let ext = item.split(".")[item.split(".").length - 1]
    console.log(ext);
    if (ext != "js" && ext != "json" && item.split(".").length > 1) {
        if (fsn.existsSync(path.join(basePath, ext))) {
            //Move the file to this directory
            fs.rename(path.join(basePath, item), path.join(basePath, ext, item))
        } else {
            fs.mkdir(ext);
        }
    }
}