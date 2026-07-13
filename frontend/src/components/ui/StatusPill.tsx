import { JobStatus, JOB_STATUS_META } from "../../types";

const TONE_CLASSES: Record<string, string> = {
  neutral: "bg-ink-500/10 text-ink-700",
  info: "bg-brand-50 text-brand-600",
  warning: "bg-warning/10 text-warning",
  success: "bg-success/10 text-success",
  danger: "bg-danger/10 text-danger",
};

export default function StatusPill({ status }: { status: JobStatus }) {
  const meta = JOB_STATUS_META[status];
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        TONE_CLASSES[meta.tone],
      ].join(" ")}
    >
      {meta.label}
    </span>
  );
}
