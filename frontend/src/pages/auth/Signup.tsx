import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { completeSignup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { phone, role } = (location.state as { phone: string; role: "customer" | "worker" }) || {};

  useEffect(() => {
    if (!phone) navigate("/", { replace: true });
  }, [phone, navigate]);

  const handleCreate = () => {
    if (name.trim().length < 2) {
      setError("Enter your full name");
      return;
    }
    completeSignup(name.trim(), role ?? "customer");
    navigate(role === "worker" ? "/worker" : "/customer", { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col px-6 pb-10 pt-16">
      <h1 className="text-2xl font-bold text-ink-900">What should we call you?</h1>
      <p className="mt-2 text-ink-500">
        This name is shown to {role === "worker" ? "customers" : "workers"} on completed jobs.
      </p>

      <div className="mt-8">
        <Input
          label="Full name"
          placeholder="e.g. Vishaka Sharma"
          value={name}
          error={error}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {role === "worker" && (
        <p className="mt-4 rounded-2xl bg-brand-50 p-4 text-sm text-brand-600">
          You'll need to complete ID verification (KYC) before accepting your first job.
          We'll guide you through that next.
        </p>
      )}

      <div className="mt-auto pt-10">
        <Button fullWidth onClick={handleCreate}>
          Create account
        </Button>
      </div>
    </div>
  );
}
