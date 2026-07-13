import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, MapPin } from "lucide-react";
import TopBar from "../../components/layout/TopBar";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { Job } from "../../types";

// Mock open jobs feed until the Job Orchestrator API is live (Backend B1).
const MOCK_OPEN_JOBS: Job[] = [
  {
    id: "job_3",
    title: "Assemble flat-pack wardrobe",
    description: "2-door wardrobe, all parts and tools available on site.",
    category: "Assembly",
    location: "2.1 km away",
    budgetMin: 500,
    budgetMax: 800,
    status: "created",
    createdAt: "2026-07-09",
  },
  {
    id: "job_4",
    title: "Same-day parcel delivery",
    description: "Pick up a package and deliver across town by 6pm.",
    category: "Delivery",
    location: "3.4 km away",
    budgetMin: 150,
    budgetMax: 250,
    status: "created",
    createdAt: "2026-07-09",
  },
];

export default function WorkerHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState<string[]>([]);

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
        <Card className="mb-5 flex items-center justify-between bg-brand-500 text-white">
          <div>
            <p className="text-sm text-brand-100">Your trust score</p>
            <p className="mt-1 text-3xl font-extrabold">{user?.trustScore ?? 0}</p>
          </div>
          <ShieldCheck size={36} className="text-brand-100" />
        </Card>

        {!user?.kycVerified && (
          <Card className="mb-5 bg-warning/10 text-sm text-warning">
            Complete ID verification to start accepting jobs.{" "}
            <button className="font-semibold underline">Verify now</button>
          </Card>
        )}

        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-500">
          Jobs near you
        </h2>
        <div className="space-y-3">
          {MOCK_OPEN_JOBS.map((job) => {
            const isAccepted = accepted.includes(job.id);
            return (
              <Card key={job.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink-900">{job.title}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-500">
                      <MapPin size={14} /> {job.location}
                    </p>
                  </div>
                  <span className="font-semibold text-ink-900">
                    ₹{job.budgetMin}–₹{job.budgetMax}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-500">{job.description}</p>
                <div className="mt-3">
                  <Button
                    fullWidth
                    variant={isAccepted ? "secondary" : "primary"}
                    disabled={isAccepted}
                    onClick={() => setAccepted((a) => [...a, job.id])}
                  >
                    {isAccepted ? "Accepted — start job in Active tab" : "Accept job"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
