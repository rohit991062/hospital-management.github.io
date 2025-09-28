import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const patientSchema = new Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  photo: { type: String }, // ✅ Add this line
});

const Patient = model('Patient', patientSchema);

export default Patient;
