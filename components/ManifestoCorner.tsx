'use client';
export default function ManifestoCorner() {
  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2">
      <a className="btn bg-pastelYellow" href="https://www.naamtamilar.org/downloads/naam-tamilar-seyarpaattu-varaivu-download.pdf" target="_blank" rel="noreferrer">
        NTK Manifesto 📄
      </a>
      <button className="btn bg-pastelPink" disabled title="No manifesto published">
        TVK Manifesto — No manifesto
      </button>
    </div>
  );
}
