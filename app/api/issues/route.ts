import { NextResponse } from 'next/server';
import { getValuesByGid } from '@/lib/googleSheets';
import type { IssueRow } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sheetId = process.env.GSHEET_ID!;
  const gid = Number(process.env.GID_ISSUES || 0);
  const rows = await getValuesByGid(sheetId, gid);
  // Expect header row
  const [header, ...rest] = rows;
  const col = (name: string) => header.findIndex(h => h?.toString().trim().toLowerCase() === name);
  const idxProblem = col('incident/problem');
  const idxNTK = col('ntk');
  const idxTVK = col('tvk');
  const idxDate = col('date');
  const items: IssueRow[] = rest.map(r => ({
    problem: (r[idxProblem] || '').toString(),
    ntkUrl: r[idxNTK]?.toString() || undefined,
    tvkUrl: r[idxTVK]?.toString() || undefined,
    date: (r[idxDate] || '').toString(),
  })).filter(x => x.problem);
  return NextResponse.json({ items });
}
