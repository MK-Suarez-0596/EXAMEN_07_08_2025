const { where } = require("sequelize");
const db = require("../models");

const Canciones = db.canciones;
console.log("DEBUG MODELO Canciones:", Canciones);
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const cancion = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extension: req.body.extension,
        album: req.body.album,
        year: req.body.year
    };

    Canciones.create(cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Content."
            });
        });
};

// Obtener todos los canciones o filtrarlos por nombre
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Canciones.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving contents."
            });
        });
};

// Obtener un solo cancion por nombre
exports.findOne = (req, res) => {
    const nombre = req.params.nombre;

    Canciones.findOne({where:{nombre: nombre}})
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Content with nombre=${nombre} not found.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Content with nombre=" + nombre
            });
        });
};

exports.update = (req, res) => {
    const nombre = req.params.nombre;

    Canciones.update(req.body, {
        where: { nombre: nombre }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Content was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Content with nombre=${nombre}. Maybe Content was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Content with nombre=" + nombre
            });
        });
};

// Eliminar un cancion por nombre
exports.delete = (req, res) => {
    const nombre = req.params.nombre;

    Canciones.destroy({
        where: { nombre: nombre }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Content was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Content with nombre=${nombre}. El Contenido no fue encontrado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Content with nombre=" + nombre
            });
        });
};
