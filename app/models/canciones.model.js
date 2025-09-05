module.exports = (sequelize, Sequelize) => {
    const  Canciones = sequelize.define("canciones",{

        nombre: {
            type: Sequelize.STRING
        },
        descripcion: {
            type: Sequelize.STRING
        },
        artista: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        extension: {
            type: Sequelize.STRING
        },
        year: {
            type: Sequelize.INTEGER
        }
    });
    return Canciones;
};

