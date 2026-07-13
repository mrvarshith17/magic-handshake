import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Role, User } from "../types";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  // Step 1 of login: send OTP to a phone number.
  requestOtp: (phone: string) => Promise<void>;
  // Step 2: verify OTP. Returns whether this phone already has an account.
  verifyOtp: (phone: string, otp: string) => Promise<{ isNewUser: boolean }>;
  // Step 3 (new users only): finish signup with name + role.
  completeSignup: (name: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "magic_handshake_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [pendingPhone, setPendingPhone] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  // --- MOCK IMPLEMENTATION ---
  // Replace the bodies of these two functions with real calls once Varshith's
  // backend Auth endpoints (Firebase Auth / Supabase, see Backend Requirements B2)
  // are live, e.g.:
  //   await fetch(`${API_BASE}/auth/otp/request`, { method: "POST", body: ... })
  const requestOtp = async (phone: string) => {
    setPendingPhone(phone);
    await new Promise((r) => setTimeout(r, 600)); // simulate network
    // TODO: call backend OTP endpoint here
  };

  const verifyOtp = async (phone: string, _otp: string) => {
    await new Promise((r) => setTimeout(r, 600)); // simulate network
    // TODO: call backend OTP verification endpoint here, then check if user exists.
    const existingRaw = localStorage.getItem(`account_${phone}`);
    if (existingRaw) {
      const existing: User = JSON.parse(existingRaw);
      persist(existing);
      return { isNewUser: false };
    }
    return { isNewUser: true };
  };

  const completeSignup = (name: string, role: Role) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      phone: pendingPhone,
      role,
      trustScore: 0,
      kycVerified: false,
    };
    localStorage.setItem(`account_${pendingPhone}`, JSON.stringify(newUser));
    persist(newUser);
  };

  const logout = () => persist(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        requestOtp,
        verifyOtp,
        completeSignup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
