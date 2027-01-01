"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { ArrowRight, Eye, EyeOff, Lock, LockKeyhole, ShieldCheck } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { auth } from "@/lib/auth";

import { LockshieldBrandPanel } from "../lockshield-brand";
import "../lockshield.css";

export default function SetupPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    api
      .authStatus()
      .then(({ initialized }) => {
        if (initialized) router.replace("/login");
      })
      .catch(() => setError("Unable to connect to backend service"))
      .finally(() => setChecking(false));
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { token } = await api.initPassword(password);
      auth.setToken(token);
      router.replace("/function/tasks");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Initialization failed");
    } finally {
      setLoading(false);
    }
  }

  if (checking) return null;

  return (
    <div className="lockshield-login">
      <LockshieldBrandPanel />

      <div className="lockshield-auth">
        <div className="lockshield-auth-inner">
          <div className="lockshield-access">
            <ShieldCheck aria-hidden="true" /> Authorized access
          </div>
          <h1>Initialize password</h1>
          <p className="lockshield-copy">First time using ARTEX, set a login password (min 8 characters)</p>
          <form onSubmit={handleSubmit} className="lockshield-form">
            <div>
              <Label htmlFor="password" className="lockshield-label">
                New password
              </Label>
              <div className="lockshield-field">
                <LockKeyhole aria-hidden="true" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoFocus
                  autoComplete="new-password"
                />
                <button
                  className="lockshield-pass-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor="confirm" className="lockshield-label">
                Confirm password
              </Label>
              <div className="lockshield-field">
                <LockKeyhole aria-hidden="true" />
                <Input
                  id="confirm"
                  type={showConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                />
                <button
                  className="lockshield-pass-toggle"
                  type="button"
                  aria-label={showConfirm ? "Hide password confirmation" : "Show password confirmation"}
                  onClick={() => setShowConfirm((visible) => !visible)}
                >
                  {showConfirm ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
            </div>
            {error && <p className="lockshield-error">{error}</p>}
            <button type="submit" className="lockshield-submit" disabled={loading || !password || !confirm}>
              {loading ? "Saving......" : "Set password and log in"}
              <ArrowRight aria-hidden="true" />
            </button>
          </form>
          <div className="lockshield-footer">
            <Lock aria-hidden="true" /> For authorized security testing only.
          </div>
        </div>
      </div>
    </div>
  );
}
