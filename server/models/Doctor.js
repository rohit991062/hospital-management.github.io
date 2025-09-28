// models/Doctor.js

import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const doctorSchema = new Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  photo: { type: String },
});

const Doctor = model('Doctor', doctorSchema);

export default Doctor;
