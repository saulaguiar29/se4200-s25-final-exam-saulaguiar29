const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://se4200:webapps2@cluster0.7kckgbq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  {
    dbName: "Sighting",
  }
);
// make a Mongoose model
const Sighting = mongoose.model("Sighting", {
  location: {
    type: String,
    required: true,
  },
  lifeformCount: {
    type: Number,
    required: true,
  },
  lifeformHeight: {
    type: Number,
    required: true,
  },
  objectLength: {
    type: Number,
    required: true,
  },
  objectShape: {
    type: String,
    required: true,
  },
});
//model at the top
module.exports = {
  Sighting: Sighting,
};
