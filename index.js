const express = require("express");
const model = require("./model"); //mongoose stuff

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//REST endpoints!

//retreive sightings collections
app.get("/sightings", function (req, res) {
  model.Sighting.find({}).then((sighted) => {
    res.json(sighted);
  });
});
//post sighting
app.post("/sightings", function (req, res) {
  let newSighting = new model.Sighting({
    location: req.body.location,
    lifeformCount: req.body.lifeformCount,
    lifeformHeight: req.body.lifeformHeight,
    objectLength: req.body.objectLength,
    objectShape: req.body.objectShape,
  });
  newSighting
    .save()
    .then(() => {
      res.sendStatus(201);
    })
    .catch(function (err) {
      res.status(422).send("Error");
      console.error("Failed to sighting", error);
    });
});

app.listen(8080, function () {
  console.log("Server running...");
});
