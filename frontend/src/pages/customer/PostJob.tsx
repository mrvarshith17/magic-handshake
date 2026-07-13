import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, IndianRupee } from "lucide-react";
import TopBar from "../../components/layout/TopBar";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

const CATEGORIES = ["Home repair", "Cleaning", "Delivery", "Moving help", "Assembly", "Other"];

export default function PostJob() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState("");
  const [locating, setLocating] = useState(false);
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Uses the browser Geolocation API directly (REUSE per Build Requirements F3) —
  // no external API needed for this part, just navigator.geolocation.
  const useCurrentLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocation("Location unavailable on this device");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        setLocating(false);
      },
      () => {
        setLocation("");
        setLocating(false);
      }
    );
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (title.trim().length < 5) next.title = "Give a short, clear title (5+ characters)";
    if (description.trim().length < 15) next.description = "Add a bit more detail (15+ characters)";
    if (!location.trim()) next.location = "Add the job location";
    const min = Number(budgetMin);
    const max = Number(budgetMax);
    if (!min || min <= 0) next.budgetMin = "Enter a minimum budget";
    if (!max || max <= min) next.budgetMax = "Max budget should be higher than min";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    // TODO: replace with real call once Job Orchestrator (Backend B1) is live:
    // await fetch(`${API_BASE}/jobs`, { method: "POST", body: JSON.stringify({ title, description, category, location, budgetMin, budgetMax }) })
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    navigate("/customer", { replace: true });
  };

  return (
    <div>
      <TopBar title="Post a job" showBack />

      <div className="space-y-5 px-5 pb-8">
        <Input
          label="Job title"
          placeholder="e.g. Fix leaking kitchen tap"
          value={title}
          error={errors.title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Description</label>
          <textarea
            rows={4}
            placeholder="Describe what needs to be done and what 'done' looks like — this becomes the checklist your Smart Judge verifies against."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={[
              "w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-ink-900 outline-none placeholder:text-ink-300",
              errors.description ? "border-danger" : "border-black/10 focus:border-brand-400",
            ].join(" ")}
          />
          {errors.description && (
            <p className="mt-1.5 text-xs font-medium text-danger">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={[
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  category === c
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-black/10 bg-white text-ink-700",
                ].join(" ")}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <Input
          label="Location"
          placeholder="Address or coordinates"
          leftIcon={<MapPin size={18} />}
          value={location}
          error={errors.location}
          onChange={(e) => setLocation(e.target.value)}
          rightAdornment={
            <button
              onClick={useCurrentLocation}
              className="whitespace-nowrap text-sm font-semibold text-brand-500"
            >
              {locating ? "Locating…" : "Use current"}
            </button>
          }
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min budget"
            inputMode="numeric"
            placeholder="400"
            leftIcon={<IndianRupee size={16} />}
            value={budgetMin}
            error={errors.budgetMin}
            onChange={(e) => setBudgetMin(e.target.value.replace(/\D/g, ""))}
          />
          <Input
            label="Max budget"
            inputMode="numeric"
            placeholder="700"
            leftIcon={<IndianRupee size={16} />}
            value={budgetMax}
            error={errors.budgetMax}
            onChange={(e) => setBudgetMax(e.target.value.replace(/\D/g, ""))}
          />
        </div>

        <Card className="bg-brand-50 text-sm text-brand-600">
          Funds are held in the Lockbox once a worker accepts — nothing is paid out until your
          evidence review or the Smart Judge confirms the job is done.
        </Card>
      </div>

      <div className="sticky bottom-0 bg-surface px-5 pb-6 pt-3">
        <Button fullWidth loading={submitting} onClick={handleSubmit}>
          Post job
        </Button>
      </div>
    </div>
  );
}
