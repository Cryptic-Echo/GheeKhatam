import 'dotenv/config';
import { sendWhatsAppAlert } from '../src/services/whatsapp.service';

sendWhatsAppAlert({
  id: 'AL-TEST',
  priority: 'critical',
  issue: 'Test alert from NOVA COMMAND',
  impact: 'If you can read this, WhatsApp alerts are working.',
  owner: 'Test',
  recommendedAction: 'No action needed.',
  relatedModule: 'test',
  timestamp: new Date().toISOString(),
});