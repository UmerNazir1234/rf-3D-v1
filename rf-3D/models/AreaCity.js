/* eslint-disable prettier/prettier */
const mongoose = require("mongoose");
// const validator = require('validator');

const areaCitiesModelSchema = new mongoose.Schema({
  type: {
    type: String,
    required: [true, "This field is required"],
  },
  cities: {
    type: Array
  }
});

const areaCitiesModel = mongoose.model("areaCitiesModel", areaCitiesModelSchema);

module.exports = areaCitiesModel;
