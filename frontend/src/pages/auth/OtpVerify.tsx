import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function OtpVerify() {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const { verifyOtp, requestOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { phone, role } = (location.state as { phone: string; role: "customer" | "worker" }) || {};

  useEffect(() => {
    if (!phone) {
      navigate("/", { replace: true });
    }
  }, [phone, navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = digits.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Enter the complete 6-digit code");
      return;
    }
    setError("");
    setLoading(true);
    const { isNewUser } = await verifyOtp(phone, code);
    setLoading(false);
    if (isNewUser) {
      navigate("/signup", { state: { phone, role } });
    } else {
      navigate(role === "worker" ? "/worker" : "/customer", { replace: true });
    }
  };

  const handleResend = async () => {
    if (secondsLeft > 0) return;
    await requestOtp(phone);
    setSecondsLeft(RESEND_SECONDS);
  };

  return (
    <div className="flex min-h-screen flex-col px-6 pb-10 pt-16">
      <h1 className="text-2xl font-bold text-ink-900">Verify your number</h1>
      <p className="mt-2 text-ink-500">
        Enter the 6-digit code sent to <span className="font-medium text-ink-900">+91 {phone}</span>
      </p>

      <div className="mt-8 flex justify-between gap-2">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            inputMode="numeric"
            maxLength={1}
            className={[
              "h-14 w-12 rounded-2xl border bg-white text-center text-xl font-semibold text-ink-900 outline-none",
              error ? "border-danger" : "border-black/10 focus:border-brand-400",
            ].join(" ")}
          />
        ))}
      </div>
      {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}

      <button
        onClick={handleResend}
        disabled={secondsLeft > 0}
        className="mt-4 self-start text-sm font-semibold text-brand-500 disabled:text-ink-300"
      >
        {secondsLeft > 0 ? `Resend code in ${secondsLeft}s` : "Resend code"}
      </button>

      <div className="mt-auto pt-10">
        <Button fullWidth loading={loading} onClick={handleVerify}>
          Verify &amp; continue
        </Button>
      </div>
    </div>
  );
}
