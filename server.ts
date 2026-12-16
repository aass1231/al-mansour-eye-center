import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');

interface AppointmentRequestRecord {
  id: string;
  patientName: string;
  phoneNumber: string;
  serviceCategory: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
  status: 'pending_confirmation';
}

const ALLOWED_SERVICES = new Set([
  'comprehensive-exams',
  'cataract-surgery',
  'vision-correction',
  'retina-vitreous',
  'eyelid-strabismus',
  'dry-eye',
]);

const ALLOWED_TIMES = new Set(['morning', 'afternoon', 'evening']);

function readAppointments(): AppointmentRequestRecord[] {
  try {
    if (!fs.existsSync(APPOINTMENTS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAppointments(records: AppointmentRequestRecord[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '32kb' }));

  app.post('/api/appointments', (req, res) => {
    const body = req.body ?? {};
    // Honeypot anti-spam check
    if (typeof body._hp === 'string' && body._hp.trim().length > 0) {
      return res.status(200).json({ ok: true, id: 'accepted' });
    }

    const patientName = typeof body.patientName === 'string' ? body.patientName.trim() : '';
    const phoneNumber = typeof body.phoneNumber === 'string' ? body.phoneNumber.replace(/[\s-]/g, '') : '';
    const serviceCategory = typeof body.serviceCategory === 'string' ? body.serviceCategory.trim() : '';
    const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredTime = typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';

    if (
      patientName.length < 2 ||
      patientName.length > 100 ||
      !/^(\+?964|0)?7[0-9]{9}$/.test(phoneNumber) ||
      !ALLOWED_SERVICES.has(serviceCategory) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) ||
      !ALLOWED_TIMES.has(preferredTime)
    ) {
      return res.status(400).json({
        ok: false,
        error: 'INVALID_APPOINTMENT_FIELDS',
      });
    }

    const record: AppointmentRequestRecord = {
      id: `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      patientName,
      phoneNumber,
      serviceCategory,
      preferredDate,
      preferredTime,
      message,
      createdAt: new Date().toISOString(),
      status: 'pending_confirmation',
    };

    try {
      const existing = readAppointments();
      existing.push(record);
      writeAppointments(existing);
    } catch (err) {
      console.error('Failed to persist appointment request:', err);
      return res.status(500).json({ ok: false, error: 'PERSISTENCE_FAILED' });
    }

    return res.status(201).json({
      ok: true,
      id: record.id,
      status: record.status,
      createdAt: record.createdAt,
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use('/al-mansour-eye-center', express.static(distPath));
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
