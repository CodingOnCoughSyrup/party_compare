'use client';
import React, { useEffect, useState } from 'react';

export type Filter = {
  quick: 'lifetime' | 'month' | '3months' | '6months' | 'year';
  from?: string;
  to?: string;
  sort: 'desc' | 'asc';
  search?: string;
};

export default function FilterBar({ onChange }: { onChange: (f: Filter) => void }) {
  const [filter, setFilter] = useState<Filter>({ quick: 'lifetime', sort: 'desc' });
  useEffect(() => { onChange(filter); }, [filter, onChange]);

  return (
    <div className="card p-4 flex flex-wrap items-end gap-4">
      <div className="flex flex-col">
        <label className="text-sm font-medium">Quick Range</label>
        <select className="mt-1 border rounded-xl px-3 py-2"
          value={filter.quick}
          onChange={e => setFilter(prev => ({ ...prev, quick: e.target.value as any }))}>
          <option value="lifetime">Life Time</option>
          <option value="month">Past month</option>
          <option value="3months">Past 3 months</option>
          <option value="6months">Past 6 months</option>
          <option value="year">Past Year</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium">From</label>
        <input type="date" className="mt-1 border rounded-xl px-3 py-2"
          onChange={e => setFilter(prev => ({ ...prev, from: e.target.value }))} />
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium">To</label>
        <input type="date" className="mt-1 border rounded-xl px-3 py-2"
          onChange={e => setFilter(prev => ({ ...prev, to: e.target.value }))} />
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium">Sort by Date</label>
        <select className="mt-1 border rounded-xl px-3 py-2"
          value={filter.sort}
          onChange={e => setFilter(prev => ({ ...prev, sort: e.target.value as any }))}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </div>
      <div className="flex-1 min-w-[200px] flex flex-col">
        <label className="text-sm font-medium">Search</label>
        <input placeholder="Search title…" className="mt-1 border rounded-xl px-3 py-2"
          onChange={e => setFilter(prev => ({ ...prev, search: e.target.value }))} />
      </div>
      <div className="text-sm text-gray-600">If you set From &amp; To, that range overrides Quick Range.</div>
    </div>
  );
}
