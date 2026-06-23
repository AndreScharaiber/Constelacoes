const mysql = require('mysql2');



const connection = mysql.createConnection({

    host: 'localhost',

    user: 'root',

    password: 'NovaSenha123!',

    database: 'catalogo_constelacoes'

});



connection.connect((err) => {

    if (err) {

        console.log('', err);

    } else {

        console.log('.');

    }

});



module.exports = connection;
