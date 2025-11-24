const express = require("express");
const cors = require("cors");
const osnovnaSredstvaRoutes = require("./routes/osnovnaSredstvaRoutes");
const zahtjeviRoutes = require("./routes/zahtjeviRoutes");
const istorijaRoutes = require("./routes/istorijaRoutes");
const statistikaRoutes = require("./routes/statistikaRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/osnovna-sredstva", osnovnaSredstvaRoutes);
app.use("/zahtjevi", zahtjeviRoutes);
app.use("/istorija", istorijaRoutes);
app.use("/statistika", statistikaRoutes);

app.listen(PORT, () => {
  console.log(`Server radi na portu ${PORT}`);
});
