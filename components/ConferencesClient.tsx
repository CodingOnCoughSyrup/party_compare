'use client';
import { useEffect, useMemo, useState } from 'react';
import type { ConferenceRow } from '@/types';
import FilterBar, { Filter } from './FilterBar';
import { parseDMY, inRange, quickRangeToFromTo } from '@/utils/date';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { distinct } from '@/utils/colors';
import { thumbnailFromUrl } from '@/utils/youtube';

export default function ConferencesClient() {
  const [raw, setRaw] = useState<ConferenceRow[]>([]);
  const [filter, setFilter] = useState<Filter>({ quick: 'lifetime', sort: 'desc' });
  const [loading, setLoading] = useState(true);
  const [pageNTK, setPageNTK] = useState(1);
  const [pageTVK, setPageTVK] = useState(1);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetch('/api/conferences', { cache: 'no-store' });
      const j = await res.json();
      setRaw(j.items || []);
      setLoading(false);
    })();
  }, []);

  useEffect(() => { setPageNTK(1); setPageTVK(1); }, [filter]);

  const filtered = useMemo(() => {
    const { from, to } = (filter.from && filter.to)
      ? { from: new Date(filter.from), to: new Date(filter.to) }
      : quickRangeToFromTo(filter.quick);
    let arr = raw.filter(r => inRange(parseDMY(r.date), from || null, to || null));
    arr.sort((a,b) => {
      const da = parseDMY(a.date).getTime();
      const db = parseDMY(b.date).getTime();
      return filter.sort === 'desc' ? db - da : da - db;
    });
    return arr;
  }, [raw, filter]);

  const counts = useMemo(() => {
    let ntkCount = 0, tvkCount = 0, ntkDur = 0, tvkDur = 0;
    for (const r of filtered) {
      if (r.party === 'NTK') { ntkCount++; ntkDur += r.durationMin; }
      if (r.party === 'TVK') { tvkCount++; tvkDur += r.durationMin; }
    }
    return { ntkCount, tvkCount, ntkDur, tvkDur };
  }, [filtered]);
  const colors = distinct(2);

  const groupNTK = filtered.filter(r => r.party === 'NTK');
  const groupTVK = filtered.filter(r => r.party === 'TVK');

  const pageSize = 10;
  const sliceNTK = groupNTK.slice((pageNTK-1)*pageSize, pageNTK*pageSize);
  const sliceTVK = groupTVK.slice((pageTVK-1)*pageSize, pageTVK*pageSize);
  const pagesNTK = Math.max(1, Math.ceil(groupNTK.length / pageSize));
  const pagesTVK = Math.max(1, Math.ceil(groupTVK.length / pageSize));

  return (
    <div className="space-y-6">
      <FilterBar onChange={setFilter} />
      {(filter.from && filter.to) || filter.quick !== 'lifetime' ? (
        <div className="text-center text-sm font-semibold">Showing filtered data</div>
      ) : null}

      <div className="card p-4">
        <h2 className="text-xl font-bold mb-2">Comparison</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Party</th>
                <th>No. of Conferences</th>
                <th>Speech Duration (in m)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="font-semibold">NTK</td>
                <td>{counts.ntkCount}</td>
                <td>{counts.ntkDur}</td>
              </tr>
              <tr className="border-t">
                <td className="font-semibold">TVK</td>
                <td>{counts.tvkCount}</td>
                <td>{counts.tvkDur}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="tile">
            <div className="text-sm text-gray-600 mb-1">Conferences Count</div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[{name:'NTK', value:counts.ntkCount},{name:'TVK', value:counts.tvkCount}]}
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
            <div className="text-sm text-gray-600 mb-1">Speech Duration</div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[{name:'NTK', value:counts.ntkDur},{name:'TVK', value:counts.tvkDur}]}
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

      <div className="card p-4">
        <h3 className="text-lg font-bold mb-3">NTK - Conferences</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {sliceNTK.map((r, i) => (
            <a key={i} className="tile p-2" href={r.youtube} target="_blank" rel="noreferrer">
              <img className="rounded-xl w-full aspect-video object-cover" src={thumbnailFromUrl(r.youtube)} alt="thumbnail" />
              <div className="text-center text-sm mt-2">{r.topic}</div>
            </a>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <button className="btn bg-pastelPink" disabled={pageNTK<=1} onClick={() => setPageNTK(p=>Math.max(1, p-1))}>Previous</button>
          <div className="text-sm">Page {pageNTK}/{pagesNTK}</div>
          <button className="btn bg-pastelGreen" disabled={pageNTK>=pagesNTK} onClick={() => setPageNTK(p=>Math.min(pagesNTK, p+1))}>Next</button>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-lg font-bold mb-3">TVK - Conferences</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {sliceTVK.map((r, i) => (
            <a key={i} className="tile p-2" href={r.youtube} target="_blank" rel="noreferrer">
              <img className="rounded-xl w-full aspect-video object-cover" src={thumbnailFromUrl(r.youtube)} alt="thumbnail" />
              <div className="text-center text-sm mt-2">{r.topic}</div>
            </a>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <button className="btn bg-pastelPink" disabled={pageTVK<=1} onClick={() => setPageTVK(p=>Math.max(1, p-1))}>Previous</button>
          <div className="text-sm">Page {pageTVK}/{pagesTVK}</div>
          <button className="btn bg-pastelGreen" disabled={pageTVK>=pagesTVK} onClick={() => setPageTVK(p=>Math.min(pagesTVK, p+1))}>Next</button>
        </div>
      </div>
    </div>
  );
}
