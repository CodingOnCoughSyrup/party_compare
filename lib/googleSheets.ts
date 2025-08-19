import 'server-only';
import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];

function getAuth() {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!clientEmail || !privateKey) {
    throw new Error('Missing Google Sheets credentials. Check env.');
  }
  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: SCOPES
  });
}

export async function getSheetTitleByGid(spreadsheetId: string, gid: number): Promise<string> {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = meta.data.sheets?.find(s => s.properties?.sheetId === gid);
  if (!sheet?.properties?.title) throw new Error('Sheet gid not found');
  return sheet.properties.title;
}

export async function getValuesByGid(spreadsheetId: string, gid: number, rangeA1?: string) {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const title = await getSheetTitleByGid(spreadsheetId, gid);
  const range = rangeA1 ? `${title}!${rangeA1}` : `${title}`;
  const resp = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  return resp.data.values || [];
}
