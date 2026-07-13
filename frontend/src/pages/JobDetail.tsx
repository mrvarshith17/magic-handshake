import { useParams } from "react-router-dom";
import { Check } from "lucide-react";
import TopBar from "../components/layout/TopBar";
import Card from "../components/ui/Card";
import StatusPill from "../components/ui/StatusPill";
import { JobStatus, JOB_STATUS_META, JOB_STATUS_ORDER } from "../types";

// Mock detail — swap for a fetch(`${API_BASE}/jobs/${id}`) once B1 is live.
const MOCK_DETAIL = {
  title: "Deep clean 2BHK apartment",
  category: "Cleaning",
  workerName: "Meena S.",
  budgetMin: 900,
  budgetMax: 1200,
  status: "evidence_submitted" as JobStatus,
  location: "Vijay Nagar, Indore",
};

export default function JobDetail() {
  const { id } = useParams();
  const currentIndex = JOB_STATUS_ORDER.indexOf(MOCK_DETAIL.status);

  return (
    <div>
      <TopBar title="Job details" showBack />

      <div className="space-y-5 px-5 pb-8">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-ink-500">Job #{id}</p>
              <p className="mt-0.5 text-lg font-bold text-ink-900">{MOCK_DETAIL.title}</p>
            </div>
            <StatusPill status={MOCK_DETAIL.status} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-ink-500">Category</p>
              <p className="font-medium text-ink-900">{MOCK_DETAIL.category}</p>
            </div>
            <div>
              <p className="text-ink-500">Budget</p>
              <p className="font-medium text-ink-900">
                ₹{MOCK_DETAIL.budgetMin}–₹{MOCK_DETAIL.budgetMax}
              </p>
            </div>
            <div>
              <p className="text-ink-500">Worker</p>
              <p className="font-medium text-ink-900">{MOCK_DETAIL.workerName}</p>
            </div>
            <div>
              <p className="text-ink-500">Location</p>
              <p className="font-medium text-ink-900">{MOCK_DETAIL.location}</p>
            </div>
          </div>
        </Card>

        {/* GPay/PhonePe-style vertical transaction timeline */}
        <Card>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-500">
            Status timeline
          </p>
          <div className="space-y-0">
            {JOB_STATUS_ORDER.map((status, i) => {
              const done = i <= currentIndex;
              const isLast = i === JOB_STATUS_ORDER.length - 1;
              return (
                <div key={status} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={[
                        "flex h-6 w-6 items-center justify-center rounded-full",
                        done ? "bg-success text-white" : "bg-ink-500/10 text-ink-300",
                      ].join(" ")}
                    >
                      {done && <Check size={14} />}
                    </span>
                    {!isLast && (
                      <span className={["mt-0.5 h-8 w-0.5", done ? "bg-success" : "bg-ink-500/10"].join(" ")} />
                    )}
                  </div>
                  <p
                    className={[
                      "pb-6 text-sm",
                      done ? "font-medium text-ink-900" : "text-ink-300",
                    ].join(" ")}
                  >
                    {JOB_STATUS_META[status].label}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
