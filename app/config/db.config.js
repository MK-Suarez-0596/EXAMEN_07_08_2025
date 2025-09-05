module.exports ={
    HOST: "ep-billowing-bread-aeyjnf0s-pooler.c-2.us-east-2.aws.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_Tj4wHPL2WuQE",
    DB: "neondb",
    dialect: "postgres",
        ssl:{
            require: true,
            rejectUnauthorized: false
        },
        pool :{
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 1000
        }
    };