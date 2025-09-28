import express from 'express';
import Appointment from '../models/Appointment.js';

const router = express.Router();

// Get all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add new appointment
router.post('/add', async (req, res) => {
  const {
    patientName,
    doctorName,
    date,
    timeSlot,
    reason,
    status = 'Scheduled',
    recurring = '',
  } = req.body;

  try {
    // Check for time slot conflict
    const conflict = await Appointment.findOne({
      doctorName,
      date,
      timeSlot,
    });

    if (conflict) {
      return res.status(400).json({ error: 'Doctor is already booked for this slot' });
    }

    const newAppointment = new Appointment({
      patientName,
      doctorName,
      date,
      timeSlot,
      reason,
      status,
      recurring,
    });

    const savedAppointment = await newAppointment.save();
    res.json(savedAppointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update appointment
router.post('/update/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) throw new Error('Appointment not found');

    const {
      patientName,
      doctorName,
      date,
      timeSlot,
      reason,
      status,
      recurring,
    } = req.body;

    // Check for time slot conflict (excluding current appointment)
    const conflict = await Appointment.findOne({
      doctorName,
      date,
      timeSlot,
      _id: { $ne: req.params.id },
    });

    if (conflict) {
      return res.status(400).json({ error: 'Doctor is already booked for this slot' });
    }

    appointment.patientName = patientName;
    appointment.doctorName = doctorName;
    appointment.date = date;
    appointment.timeSlot = timeSlot;
    appointment.reason = reason;
    appointment.status = status;
    appointment.recurring = recurring;

    await appointment.save();
    res.json('Appointment updated!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete appointment
router.delete('/delete/:id', async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json('Appointment deleted.');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
