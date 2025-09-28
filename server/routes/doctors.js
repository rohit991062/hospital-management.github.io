// routes/doctors.js

import express from 'express';
import Doctor from '../models/Doctor.js';

const router = express.Router();

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add new doctor
router.post('/add', async (req, res) => {
  const { name, specialty, photo } = req.body; // ✅ Include photo
  const newDoctor = new Doctor({ name, specialty, photo }); // ✅ Save photo

  try {
    const savedDoctor = await newDoctor.save();
    res.json(savedDoctor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Update doctor data
router.post('/update/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    doctor.name = req.body.name;
    doctor.specialty = req.body.specialty;
    doctor.photo = req.body.photo; // ✅ Update photo if provided

    await doctor.save();
    res.json('Doctor updated!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Delete doctor by ID
router.delete('/delete/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    res.json('Doctor deleted!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
