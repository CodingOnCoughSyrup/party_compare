'use client';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import React from 'react';
import { distinct } from '@/utils/colors';

export default function PieTile({
  title, bigNumber, ntk, tvk, icon, avoidColors = []
}: { title: string; bigNumber: number|string; ntk: number; tvk: number; icon?: React.ReactNode; avoidColors?: string[] }) {
  const data = [
    { name: 'NTK', value: ntk },
    { name: 'TVK', value: tvk },
  ];
  const colors = distinct(2, avoidColors);
  return (
    <div className="tile">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-600">{title}</div>
          <div className="text-3xl font-extrabold mt-1">{bigNumber}</div>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
      <div className="h-40 mt-3">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={35} outerRadius={60} paddingAngle={2}>
              {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-around text-sm mt-2">
        <div>NTK: <span className="font-semibold">{ntk}</span></div>
        <div>TVK: <span className="font-semibold">{tvk}</span></div>
      </div>
    </div>
  );
}
