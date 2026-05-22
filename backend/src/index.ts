import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import { createDirectusAdapter } from './adapters/directus/DirectusAdapter';
import { AnnouncementService } from './application/AnnouncementService';
import { FeedbackService } from './application/FeedbackService';
import { DepartmentService } from './application/DepartmentService';
import { AuthService } from './application/AuthService';
import { createDirectusAuthAdapter } from './adapters/auth/AzureAdAdapter';
import { SendGridAdapter } from './adapters/email/SendGridAdapter';
import { OneDriveAdapter } from './adapters/archive/OneDriveAdapter';
import { loadConfig } from './infrastructure/config';

const config = loadConfig();
const directusAdapter = createDirectusAdapter(config.directusBaseUrl);
const authAdapter = createDirectusAuthAdapter(config);
const emailAdapter = new SendGridAdapter(config.sendGridApiKey);
const archiveAdapter = new OneDriveAdapter(config);

const app = express();
app.use(cors());
app.use(json());

const announcementService = new AnnouncementService(directusAdapter, emailAdapter);
const feedbackService = new FeedbackService(directusAdapter);
const departmentService = new DepartmentService(directusAdapter);
const authService = new AuthService(directusAdapter, authAdapter);

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.json(result);
});

app.get('/api/dashboard', async (req, res) => {
  const role = req.header('x-user-role');
  const departmentId = req.header('x-user-department');
  const deptIdParsed = departmentId ? Number(departmentId) : undefined;
  res.json(await departmentService.getDashboardSummary(role ?? 'employee', deptIdParsed));
});

app.get('/api/announcements', async (req, res) => {
  res.json(await announcementService.listPublished());
});

app.post('/api/announcements', async (req, res) => {
  res.json(await announcementService.create(req.body));
});

app.put('/api/announcements/:id', async (req, res) => {
  res.json(await announcementService.update(Number(req.params.id), req.body));
});

app.delete('/api/announcements/:id', async (req, res) => {
  res.json(await announcementService.delete(Number(req.params.id)));
});

app.get('/api/feedback', async (req, res) => {
  res.json(await feedbackService.list(req.query.status as string | undefined));
});

app.post('/api/feedback', async (req, res) => {
  res.json(await feedbackService.create(req.body));
});

app.put('/api/feedback/:id', async (req, res) => {
  res.json(await feedbackService.moderate(Number(req.params.id), req.body.status, Number(req.body.moderatedBy)));
});

app.get('/api/departments', async (req, res) => {
  res.json(await departmentService.list());
});

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});
