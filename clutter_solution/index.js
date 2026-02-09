import fs from "fs/promises";
import fsn from "fs";
import path from "path";

const basepath="C:\\all code\\nodejs\\clutter_solution"
let files= await fs.readdir(basepath)

let extension=[];
for(const item of files){
    let ext=item.split(".")[item.split(".").length-1];
    if(fsn.existsSync(path.join(basepath,ext)) && ext!="js"){

        fs.rename(path.join(basepath,item),path.join(basepath,ext,item))

    }
    else{
        fs.mkdir(ext)
    }
    console.log(item)
}