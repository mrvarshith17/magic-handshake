import TopBar from "../components/layout/TopBar";
import Card from "../components/ui/Card";

// Placeholder activity/history feed — wire to GET /jobs?status=completed once
// the backend Job Orchestrator and Firestore data store (B1, B5) are ready.
export default function Activity() {
  return (
    <div>
      <TopBar title="Activity" />
      <div className="px-5">
        <Card className="text-center text-sm text-ink-500">
          Completed and past jobs will show up here once they're synced from the backend.
        </Card>
      </div>
    </div>
  );
}
