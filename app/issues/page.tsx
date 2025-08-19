import IssuesClient from '@/components/IssuesClient';

export default function Page() {
  return (
    <div>
      <h1 className="sr-only">Issues Addressed</h1>
      <IssuesClient />
    </div>
  );
}
