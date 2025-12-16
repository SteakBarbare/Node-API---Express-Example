let mysql = require("mysql");
let config = require("../config");

// user: root, password: "root" for MAMP, nothing for WAMP
let con = mysql.createConnection(config.db);

con.connect(function (err) {
  if (err) throw err;
  console.log("Connexion to MySQL successful");

  let SQLQuery =
    "CREATE TABLE Users (id int AUTO_INCREMENT PRIMARY KEY, username varchar(30), password varchar(30), age int)";

  con.query(SQLQuery, (err, result) => {
    if (err) throw err;
    console.log("Table successfully created");
  });
});
