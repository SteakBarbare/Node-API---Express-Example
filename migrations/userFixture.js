let mysql = require("mysql");
let config = require("../config");

// user: root, password: "root" for MAMP, nothing for WAMP
let con = mysql.createConnection(config.db);

con.connect(function (err) {
  if (err) throw err;
  console.log("Connexion to MySQL successful");

  let sql = "INSERT INTO users (username, password, age) VALUES ?";
  let values = [
    ["Bender B Rodriguez", "345", 45],
    ["Nicolas Cage", "200", 47],
    ["George Abitbol", "300", 66],
    ["Boubou", "666", 55],
  ];
  con.query(sql, [values], function (err, result) {
    if (err) throw err;
    console.log("Number of records inserted: " + result.affectedRows);
  });
});
