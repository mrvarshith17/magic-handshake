import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Phone } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { requestOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const role = (location.state as { role?: "customer" | "worker" })?.role ?? "customer";

  const isValid = /^[6-9]\d{9}$/.test(phone);

  const handleContinue = async () => {
    if (!isValid) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setLoading(true);
    await requestOtp(phone);
    setLoading(false);
    navigate("/verify-otp", { state: { phone, role } });
  };

  return (
    <div className="flex min-h-screen flex-col px-6 pb-10 pt-16">
      <h1 className="text-2xl font-bold text-ink-900">Enter your mobile number</h1>
      <p className="mt-2 text-ink-500">We'll send a one-time code to verify it's you.</p>

      <div className="mt-8">
        <Input
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="98765 43210"
          leftIcon={<Phone size={18} />}
          value={phone}
          error={error}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
        />
      </div>

      <div className="mt-auto pt-10">
        <Button fullWidth loading={loading} onClick={handleContinue}>
          Send OTP
        </Button>
        <p className="mt-4 text-center text-xs text-ink-500">
          By continuing you agree to Magic Handshake's Terms &amp; Privacy Policy.
        </p>
      </div>
    </div>
  );
}
