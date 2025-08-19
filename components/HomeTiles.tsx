'use client';
import PieTile from './PieTile';

export default function HomeTiles({
  totals, avoidColors = [], speechLifetime
}: {
  totals: { issues: { total: number, ntk: number, tvk: number },
            protests: { total: number, ntk: number, tvk: number },
            press: { total: number, ntk: number, tvk: number },
            conference: { total: number, ntk: number, tvk: number } },
  speechLifetime: { ntk: number, tvk: number },
  avoidColors?: string[]
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <div className="lg:col-span-1">
        <PieTile title="Total Issues" bigNumber={totals.issues.total} ntk={totals.issues.ntk} tvk={totals.issues.tvk} icon={<span>🧩</span>} avoidColors={avoidColors} />
      </div>
      <div className="lg:col-span-1">
        <PieTile title="Total Protests" bigNumber={totals.protests.total} ntk={totals.protests.ntk} tvk={totals.protests.tvk} icon={<span>✊</span>} avoidColors={avoidColors} />
      </div>
      <div className="lg:col-span-1">
        <PieTile title="Total Press Meets" bigNumber={totals.press.total} ntk={totals.press.ntk} tvk={totals.press.tvk} icon={<span>🎙️</span>} avoidColors={avoidColors} />
      </div>
      <div className="lg:col-span-1">
        <PieTile title="Total Conferences" bigNumber={totals.conference.total} ntk={totals.conference.ntk} tvk={totals.conference.tvk} icon={<span>🏛️</span>} avoidColors={avoidColors} />
      </div>
      <div className="lg:col-span-1">
        <div className="tile">
          <div className="text-sm text-gray-600">Speech Time (Lifetime)</div>
          <div className="text-3xl font-extrabold mt-1">NTK: {speechLifetime.ntk}m</div>
          <div className="text-3xl font-extrabold">TVK: {speechLifetime.tvk}m</div>
          <div className="text-xs text-gray-600 mt-2">From Protests, Press Meets & Conferences</div>
        </div>
      </div>
    </div>
  );
}
