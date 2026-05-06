const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
// 1. Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, upin, specialization } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        upin: role === 'PATIENT' ? upin : null,
      }
    });

    if (role === 'PATIENT') {
      await prisma.patientProfile.create({ data: { userId: user.id } });
    } else if (role === 'DOCTOR') {
      await prisma.doctorProfile.create({ data: { userId: user.id, specialization: specialization || 'General' } });
    }

    res.status(201).json({ message: 'User registered successfully', userId: user.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role, upin: user.upin } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Patient Routes
app.get('/api/patients/profile', authenticateToken, async (req, res) => {
  try {
    const profile = await prisma.patientProfile.findUnique({
      where: { userId: req.user.id },
      include: { user: { select: { name: true, email: true, upin: true } } }
    });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Doctor Routes
app.get('/api/doctors', authenticateToken, async (req, res) => {
  try {
    const doctors = await prisma.doctorProfile.findMany({
      include: { user: { select: { id: true, name: true, email: true } } }
    });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Appointments Routes
app.post('/api/appointments', authenticateToken, async (req, res) => {
  try {
    const { doctorId, date, time, notes } = req.body;
    const appointment = await prisma.appointment.create({
      data: {
        patientId: req.user.id,
        doctorId: parseInt(doctorId),
        date,
        time,
        status: 'PENDING',
        notes
      }
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/appointments', authenticateToken, async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      where: req.user.role === 'DOCTOR' ? { doctorId: req.user.id } : { patientId: req.user.id },
      include: {
        patient: { select: { name: true, upin: true } },
        doctor: { select: { name: true } }
      }
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Billing Routes
app.get('/api/billing', authenticateToken, async (req, res) => {
  try {
    const bills = await prisma.billing.findMany({
      where: { patientId: req.user.id },
      orderBy: { date: 'desc' }
    });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Lab Tests Routes
app.get('/api/lab-tests', authenticateToken, async (req, res) => {
  try {
    const tests = await prisma.labTest.findMany({
      where: { patientId: req.user.id },
      orderBy: { date: 'desc' }
    });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Dashboard Stats (Admin)
app.get('/api/admin/stats', authenticateToken, async (req, res) => {
  if (req.user.role !== 'ADMIN') return res.status(403).json({ error: 'Forbidden' });
  try {
    const patientsCount = await prisma.user.count({ where: { role: 'PATIENT' } });
    const doctorsCount = await prisma.user.count({ where: { role: 'DOCTOR' } });
    const appointmentsCount = await prisma.appointment.count();
    
    res.json({ patientsCount, doctorsCount, appointmentsCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
