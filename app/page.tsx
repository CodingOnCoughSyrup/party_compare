import HomeTiles from '@/components/HomeTiles';
import ManifestoCorner from '@/components/ManifestoCorner';
import { getValuesByGid } from '@/lib/googleSheets';

function safeNumber(n: any) { const v = Number(n); return isFinite(v) ? v : 0; }

export default async function HomePage() {
  const sheetId = process.env.GSHEET_ID!;
  const [issues, protests, press, conf] = await Promise.all([
    getValuesByGid(sheetId, Number(process.env.GID_ISSUES || 0)),
    getValuesByGid(sheetId, Number(process.env.GID_PROTEST || 0)),
    getValuesByGid(sheetId, Number(process.env.GID_PRESS || 0)),
    getValuesByGid(sheetId, Number(process.env.GID_CONFERENCE || 0)),
  ]);

  // Issues aggregation
  {
    // header expected: Incident/Problem | NTK | TVK | Date
  }
  const [ih, ...ir] = issues;
  const iNTK = ih?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='ntk') ?? 1;
  const iTVK = ih?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='tvk') ?? 2;
  const issuesNTK = ir.filter(r => r[iNTK]).length;
  const issuesTVK = ir.filter(r => r[iTVK]).length;

  // Protests aggregation
  const [ph, ...pr] = protests;
  const pNTK = ph?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='ntk') ?? 1;
  const pTVK = ph?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='tvk') ?? 3;
  const pNTKS = ph?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='ntk speech') ?? 2;
  const pTVKS = ph?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='tvk speech') ?? 4;
  const protestsNTK = pr.filter(r => r[pNTK]).length;
  const protestsTVK = pr.filter(r => r[pTVK]).length;
  const protestsNTKDur = pr.reduce((a,r)=>a+safeNumber(r[pNTKS]),0);
  const protestsTVKDur = pr.reduce((a,r)=>a+safeNumber(r[pTVKS]),0);

  // Press aggregation
  const [rh, ...rr] = press;
  const rParty = rh?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='party') ?? 1;
  const rDur = rh?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='duration') ?? 2;
  const pressNTK = rr.filter(r => (r[rParty]?.toString().toUpperCase()==='NTK')).length;
  const pressTVK = rr.filter(r => (r[rParty]?.toString().toUpperCase()==='TVK')).length;
  const pressNTKDur = rr.reduce((a,r)=>a + ((r[rParty]?.toString().toUpperCase()==='NTK') ? safeNumber(r[rDur]) : 0),0);
  const pressTVKDur = rr.reduce((a,r)=>a + ((r[rParty]?.toString().toUpperCase()==='TVK') ? safeNumber(r[rDur]) : 0),0);

  // Conference aggregation
  const [ch, ...cr] = conf;
  const cParty = ch?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='party') ?? 2;
  const cDur = ch?.findIndex((h:any)=>h?.toString().trim().toLowerCase()==='duration') ?? 3;
  const confNTK = cr.filter(r => (r[cParty]?.toString().toUpperCase()==='NTK')).length;
  const confTVK = cr.filter(r => (r[cParty]?.toString().toUpperCase()==='TVK')).length;
  const confNTKDur = cr.reduce((a,r)=>a + ((r[cParty]?.toString().toUpperCase()==='NTK') ? safeNumber(r[cDur]) : 0),0);
  const confTVKDur = cr.reduce((a,r)=>a + ((r[cParty]?.toString().toUpperCase()==='TVK') ? safeNumber(r[cDur]) : 0),0);

  const totals = {
    issues: { total: issuesNTK + issuesTVK, ntk: issuesNTK, tvk: issuesTVK },
    protests: { total: protestsNTK + protestsTVK, ntk: protestsNTK, tvk: protestsTVK },
    press: { total: pressNTK + pressTVK, ntk: pressNTK, tvk: pressTVK },
    conference: { total: confNTK + confTVK, ntk: confNTK, tvk: confTVK },
  };
  const speechLifetime = { ntk: protestsNTKDur + pressNTKDur + confNTKDur, tvk: protestsTVKDur + pressTVKDur + confTVKDur };

  return (
    <div className="space-y-8">
      <section className="text-center mt-10">
        <div className="mx-auto max-w-3xl p-8 rounded-[2.5rem] bg-white/60 backdrop-blur shadow-soft">
          <h1 className="text-3xl md:text-5xl font-extrabold">NTK vs TVK - Compared</h1>
          <p className="mt-3 text-lg md:text-xl">Whom to vote for? Decide for yourself from facts and data</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a className="btn bg-pastelYellow" href="/issues">Issues Addressed</a>
            <a className="btn bg-pastelGreen" href="/protests">Protests</a>
            <a className="btn bg-pastelBlue" href="/press">Press Meets</a>
            <a className="btn bg-pastelPink" href="/conferences">Conferences</a>
          </div>
        </div>
      </section>

      <section>
        <HomeTiles totals={totals} speechLifetime={speechLifetime} />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <blockquote className="card p-6 quote text-lg leading-relaxed">
          “Only mass action can bring about change. The courts, the laws, and the government are instruments of those in power — it is the people in struggle who force them to act.” — Nelson Mandela
        </blockquote>
        <blockquote className="card p-6 quote text-lg leading-relaxed">
          “A party that protests is alive with the people, forcing change in the streets today. A party that only files court cases is buying time, trapped in papers and procedures that stretch for years. Protest shakes the system now; courtrooms delay and distract.” — Anonymous
        </blockquote>
      </section>

      <ManifestoCorner />
    </div>
  );
}
