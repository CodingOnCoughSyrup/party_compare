'use client';
import { useEffect, useMemo, useState } from 'react';
import type { ProtestRow } from '@/types';
import FilterBar, { Filter } from './FilterBar';
import { parseDMY, inRange, quickRangeToFromTo } from '@/utils/date';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { distinct } from '@/utils/colors';

const PAGE_SIZE = 20;

export default function ProtestsClient() {
  const [raw, setRaw] = useState<ProtestRow[]>([]);
  const [filter, setFilter] = useState<Filter>({ quick: 'lifetime', sort: 'desc' });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetch('/api/protests', { cache: 'no-store' });
      const j = await res.json();
      setRaw(j.items || []);
      setLoading(false);
    })();
  }, []);

  useEffect(() => setPage(1), [filter]);

  const filtered = useMemo(() => {
    const { from, to } = (filter.from && filter.to)
      ? { from: new Date(filter.from), to: new Date(filter.to) }
      : quickRangeToFromTo(filter.quick);
    const search = (filter.search || '').toLowerCase().trim();
    let arr = raw.filter(r => {
      const d = parseDMY(r.date);
      const ok = inRange(d, from || null, to || null);
      const sOk = !search || r.protest.toLowerCase().includes(search);
      return ok && sOk;
    });
    arr.sort((a,b) => {
      const da = parseDMY(a.date).getTime();
      const db = parseDMY(b.date).getTime();
      return filter.sort === 'desc' ? db - da : da - db;
    });
    return arr;
  }, [raw, filter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const view = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const counts = useMemo(() => {
    let ntk = 0, tvk = 0;
    for (const r of filtered) {
      if (r.ntkUrl) ntk++;
      if (r.tvkUrl) tvk++;
    }
    return { ntk, tvk };
  }, [filtered]);

  const speech = useMemo(() => {
    let ntk = 0, tvk = 0;
    for (const r of filtered) {
      ntk += r.ntkSpeechMin || 0;
      tvk += r.tvkSpeechMin || 0;
    }
    return { ntk, tvk };
  }, [filtered]);

  const colors = distinct(2);

  function openLink(url?: string) {
    if (!url) return alert('No protests regarding this');
    if (confirm('Open external website?')) {
      window.open(url, '_blank');
    }
  }

  return (
    <div className="space-y-6">
      <FilterBar onChange={setFilter} />
      {(filter.from && filter.to) || filter.quick !== 'lifetime' ? (
        <div className="text-center text-sm font-semibold">Showing filtered data</div>
      ) : null}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-2">Protests (latest first)</h2>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Protest</th>
                    <th>Date</th>
                    <th>NTK</th>
                    <th>TVK</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={4} className="py-6 text-center">Loading…</td></tr>
                  ) : view.length === 0 ? (
                    <tr><td colSpan={4} className="py-6 text-center">No data</td></tr>
                  ) : view.map((r, i) => (
                    <tr key={i} className="border-t">
                      <td className="font-medium">{r.protest}</td>
                      <td>{r.date}</td>
                      <td>
                        <div className="flex items-center gap-1">
                          <button className="emoji-link text-2xl" onClick={() => openLink(r.ntkUrl)} aria-label={r.ntkUrl ? 'Open NTK video' : 'No video'}>
                            {r.ntkUrl ? '✅' : '❌'}
                          </button>
                          <span className="text-xs text-gray-600">({r.ntkSpeechMin || 0}m)</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-1">
                          <button className="emoji-link text-2xl" onClick={() => openLink(r.tvkUrl)} aria-label={r.tvkUrl ? 'Open TVK video' : 'No video'}>
                            {r.tvkUrl ? '✅' : '❌'}
                          </button>
                          <span className="text-xs text-gray-600">({r.tvkSpeechMin || 0}m)</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between mt-3">
              <button className="btn bg-pastelPink" disabled={page<=1} onClick={() => setPage(p => Math.max(1, p-1))}>Previous</button>
              <div className="text-sm">Page {page} / {pageCount} • Showing {view.length} of {filtered.length}</div>
              <button className="btn bg-pastelGreen" disabled={page>=pageCount} onClick={() => setPage(p => Math.min(pageCount, p+1))}>Next</button>
            </div>
          </div>
          <div className="w-full md:w-80 space-y-4">
            <div className="tile">
              <div className="text-sm text-gray-600 mb-1">Protests vs Party</div>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={[{name:'NTK', value:counts.ntk},{name:'TVK', value:counts.tvk}]}
                      dataKey="value" nameKey="name" innerRadius={30} outerRadius={55}>
                      <Cell fill={colors[0]} />
                      <Cell fill={colors[1]} />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="tile">
              <div className="text-sm text-gray-600 mb-1">Speech Time (minutes)</div>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={[{name:'NTK', value:speech.ntk},{name:'TVK', value:speech.tvk}]}
                      dataKey="value" nameKey="name" innerRadius={30} outerRadius={55}>
                      <Cell fill={colors[0]} />
                      <Cell fill={colors[1]} />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
