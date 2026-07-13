import { useNavigate } from "react-router-dom";
import { ShoppingBag, Wrench } from "lucide-react";

// First screen. Deciding customer vs worker up front keeps every later screen
// (home, nav, job flow) simple instead of branching everywhere on role.
export default function RoleSelect() {
  const navigate = useNavigate();

  const choose = (role: "customer" | "worker") => {
    navigate("/login", { state: { role } });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-brand-500 px-6 pb-10 pt-16 text-white">
      <div>
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl">
          🤝
        </div>
        <h1 className="text-3xl font-extrabold leading-tight">Magic Handshake</h1>
        <p className="mt-2 text-brand-100">
          Trustless payments for real-world work. Get verified before anyone gets paid.
        </p>
      </div>

      <div className="space-y-3">
        <p className="px-1 text-sm font-medium text-brand-100">I'm here to...</p>
        <button
          onClick={() => choose("customer")}
          className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left text-ink-900 shadow-card active:scale-[0.99]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <ShoppingBag size={22} />
          </span>
          <span>
            <span className="block font-semibold">Get a job done</span>
            <span className="block text-sm text-ink-500">Post a job, pay only when it's verified</span>
          </span>
        </button>

        <button
          onClick={() => choose("worker")}
          className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left text-ink-900 shadow-card active:scale-[0.99]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Wrench size={22} />
          </span>
          <span>
            <span className="block font-semibold">Find work</span>
            <span className="block text-sm text-ink-500">Accept jobs, get paid the moment you're done</span>
          </span>
        </button>
      </div>
    </div>
  );
}
