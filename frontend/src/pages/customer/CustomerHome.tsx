import { useNavigate } from "react-router-dom";
import { Plus, ShieldCheck } from "lucide-react";
import TopBar from "../../components/layout/TopBar";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatusPill from "../../components/ui/StatusPill";
import { useAuth } from "../../context/AuthContext";
import { Job } from "../../types";

// Mock jobs until Varshith's Job Orchestrator API (B1) is live.
// Swap this for: const { data } = useQuery(['jobs'], () => fetch(`${API_BASE}/jobs?customerId=...`))
const MOCK_JOBS: Job[] = [
  {
    id: "job_1",
    title: "Fix leaking kitchen tap",
    description: "Tap has been dripping for a week, needs a new washer or cartridge.",
    category: "Home repair",
    location: "Indore, MP",
    budgetMin: 400,
    budgetMax: 700,
    status: "in_progress",
    createdAt: "2026-07-08",
    workerName: "Rakesh K.",
  },
  {
    id: "job_2",
    title: "Deep clean 2BHK apartment",
    description: "Full apartment clean before guests arrive, including kitchen and bathrooms.",
    category: "Cleaning",
    location: "Indore, MP",
    budgetMin: 900,
    budgetMax: 1200,
    status: "evidence_submitted",
    createdAt: "2026-07-06",
    workerName: "Meena S.",
  },
];

export default function CustomerHome() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <TopBar
        title={`Hi, ${user?.name?.split(" ")[0] ?? "there"}`}
        rightSlot={
          <button
            onClick={() => navigate("/profile")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white"
          >
            {(user?.name ?? "U").charAt(0).toUpperCase()}
          </button>
        }
      />

      <div className="px-5">
        {/* Trust score card, GPay-style summary card at the top of home */}
        <Card className="mb-5 flex items-center justify-between bg-brand-500 text-white">
          <div>
            <p className="text-sm text-brand-100">Your trust score</p>
            <p className="mt-1 text-3xl font-extrabold">{user?.trustScore ?? 0}</p>
          </div>
          <ShieldCheck size={36} className="text-brand-100" />
        </Card>

        <Button fullWidth icon={<Plus size={18} />} onClick={() => navigate("/customer/post-job")}>
          Post a new job
        </Button>

        <h2 className="mb-3 mt-7 text-sm font-semibold uppercase tracking-wide text-ink-500">
          Active jobs
        </h2>
        <div className="space-y-3">
          {MOCK_JOBS.map((job) => (
            <Card
              key={job.id}
              onClick={() => navigate(`/job/${job.id}`)}
              className="cursor-pointer active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink-900">{job.title}</p>
                  <p className="mt-0.5 text-sm text-ink-500">
                    {job.workerName ? `Worker: ${job.workerName}` : "Awaiting worker"}
                  </p>
                </div>
                <StatusPill status={job.status} />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-ink-500">{job.category}</span>
                <span className="font-semibold text-ink-900">
                  ₹{job.budgetMin}–₹{job.budgetMax}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
