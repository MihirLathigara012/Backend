// package.json --> type: commonjs --> const = require
// package.json --> type: module --> import

//const chalk = require("chalk");
const fs = require("node:fs");
//fs --> file system

//creae file
//fs.appendfile (path, data, callback function)
// fs.appendFile("index.txt", " create file wih node.js ", (e) => {
//     if (e) throw error;
//     console.log("create a index.txt");
// });

//write file
// fs.writeFile(path, data, callbackfunction)
fs.writeFile("index.txt", "Replace whole TXT file with node", (e) =>{
    if (e) throw error;
    console.log("Replace File Txt")
});

//==========================
// create folder
// fs.mkdir(path, cb fnc (callback function))
// fs.mkdir("Uploads", (e) => {
//     if (e) throw error;
//     console.log("Create a New Folder --> Uploads");
// });

//nested folder
fs.mkdir("Uploads/Photos/Posts", {recursive: true}, (e) => {
    if (e) throw error;
    console.log("Create nested folder for uploads")
})

fs.mkdir("Uploads/Videos/Reels", {recursive: true}, (e) => {
    if (e) throw error;
    console.log("Create nested folder for uploads")
})

// read file
// fs.readFile(path, fnc(e, data){})
fs.readFile("index.txt","utf-8", (e, data) => {
    if (e) throw error;
    console.log(data);
});

// read folder
// fs.readdir(path, fnc(e, files){})
fs.readdir("Uploads/Photos/Posts", (e, files) => {
    if (e) throw error;
    console.log(files);
})

//rename, nest rename and move, copy file, delete file, delete folder
