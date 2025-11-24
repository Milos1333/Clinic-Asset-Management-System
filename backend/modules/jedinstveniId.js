const db = require("../db");

const generisiJedinstveniId = async () => {
  let newId;
  let exists = true;

  while (exists) {
    newId = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0");

    const [rows] = await db
      .promise()
      .query("SELECT 1 FROM osnovna_sredstva WHERE id = ? LIMIT 1", [newId]);

    exists = rows.length > 0;
  }

  return newId;
};

module.exports = generisiJedinstveniId;
