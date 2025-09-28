// models/Appointment.js

import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  doctorName: { type: String, required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String }, // e.g. "10:00 AM – 10:30 AM"
  reason: { type: String },
  status: { type: String, default: 'Scheduled' }, // Scheduled, Completed, Cancelled
  recurring: { type: String }, // e.g. "Weekly", "Monthly"
  createdAt: { type: Date, default: Date.now },
});


const Appointment = model('Appointment', appointmentSchema);

export default Appointment;
