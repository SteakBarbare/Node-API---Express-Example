let mysql = require("mysql");
let config = require("../config");

// user: root, password: "root" for MAMP, nothing for WAMP
let con = mysql.createConnection(config.db);

let tablesToMake = [
  "CREATE TABLE IF NOT EXISTS Users (id int AUTO_INCREMENT PRIMARY KEY, username varchar(30), password varchar(30), age int)",
  "CREATE TABLE IF NOT EXISTS kk (id int AUTO_INCREMENT PRIMARY KEY, username varchar(30), password varchar(30), age int)",
  "CREATE TABLE IF NOT EXISTS bite (id int AUTO_INCREMENT PRIMARY KEY, username varchar(30), password varchar(30), age int)",
  "CREATE TABLE IF NOT EXISTS nique (id int AUTO_INCREMENT PRIMARY KEY, username varchar(30), password varchar(30), age int)",
];

con.connect(function (err) {
  for (
    let currentTable = 0;
    currentTable < tablesToMake.length;
    currentTable++
  ) {
    if (err) throw err;
    console.log("Connexion to MySQL successful");

    let SQLQuery = tablesToMake[currentTable];

    con.query(SQLQuery, (err, result) => {
      if (err) throw err;
      console.log("Table successfully created");
    });
  }
});
