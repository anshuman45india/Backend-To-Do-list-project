const express = require('express');
const app = express();
const path = require('path')
const fs = require('fs');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req,res)=>{
    fs.readdir(`./files`, function(error, files){
        res.render("index", {files: files});
    })
})

app.get("/files/:filename", (req,res)=>{
    fs.readFile(`./files/${req.params.filename}`, "utf-8" ,function(error, filedata){
        res.render('show', {filename: req.params.filename, filedata: filedata});
    })
});

app.get("/edit/:filname", (req,res)=>{
    res.render('edit', {filename: req.params.filname});
});

app.post("/edit", (req,res)=>{
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, function(error){
        res.redirect("/");
    })
});

app.post("/create", (req,res)=>{
   fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(error){
        res.redirect("/")
   });
})

app.listen(3000);