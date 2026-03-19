const mysql = require("mysql2");

// crea connessione
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "webapp_express",
});

// connetti
connection.connect((err) => {
  if (err) {
    console.error("Errore di connessione:", err);
    return;
  }
  console.log("Connesso al database!");
});

module.exports = connection;
