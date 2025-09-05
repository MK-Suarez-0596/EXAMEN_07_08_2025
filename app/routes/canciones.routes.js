module.exports = app => {
    const canciones = require("../controllers/canciones.controller");
    var router = require("express").Router();

    //create
    router.post("/create/", canciones.create);
    //delete
    router.delete("/delete/:nombre", canciones.delete);
    //get all
    router.get("/", canciones.findAll);
    //get by nombre
    router.get("/:nombre", canciones.findOne);
    //update
    router.put("/update/:nombre", canciones.update);

    app.use("/api/canciones", router);
};