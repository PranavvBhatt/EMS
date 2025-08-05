const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
   email: {
    type: String,
    required: true,
    unique: true,
  }, 
  phone: {
    type: String,
    required: true,
  },
   //ProfileImage: {
    //type: String,
  //}
   salary: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
    updatedAt: {
        type: Date,
        default: Date.now,
    }
});

const Employeemodel = mongoose.model('Employee', employeeSchema);
module.exports = Employeemodel;