// routes/patients.js

import express from 'express';
import Patient from '../models/Patient.js';

const router = express.Router();

// Get all patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add new patient
router.post('/add', async (req, res) => {
  const { name, age, gender, photo } = req.body; // ✅ Include photo
  const newPatient = new Patient({ name, age, gender, photo }); // ✅ Save photo

  try {
    const savedPatient = await newPatient.save();
    res.json(savedPatient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Update patient data
router.post('/update/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });

    patient.name = req.body.name;
    patient.age = req.body.age;
    patient.gender = req.body.gender;
    patient.photo = req.body.photo; // ✅ Update photo if provided

    await patient.save();
    res.json('Patient updated!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Delete patient by ID
router.delete('/delete/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });

    res.json('Patient deleted!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
