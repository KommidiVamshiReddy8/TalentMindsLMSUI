import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Phone, Lock, User, Briefcase, Shield } from "lucide-react";

const USER_ROLES = [
  { id: "learner", label: "Learner", icon: User },
  { id: "trainer", label: "Mentor", icon: Briefcase },
  { id: "admin", label: "Admin", icon: Shield },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState("email");
  const [selectedRole, setSelectedRole] = useState(USER_ROLES[0].id);
  const [loginData, setLoginData] = useState({ email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((p) => ({ ...p, [name]: value }));
  };

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    setError("");
    setSuccess(false);
  };

  const switchLoginType = () => {
    setLoginType((t) => (t === "email" ? "phone" : "email"));
    setError("");
    setLoginData({ ...loginData, [loginType]: "" });
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!loginData.password.trim()) {
      setError("Password is required.");
      return;
    }

    const identifier = loginType === "email" ? loginData.email.trim() : loginData.phone.trim();
    if (!identifier) {
      setError(`${loginType === "email" ? "Email" : "Phone number"} is required.`);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const userData = {
        id: Date.now(),
        role: selectedRole,
        token: "demo-token-" + selectedRole,
        firstName: "Alex",
        email: loginData.email || `${selectedRole}@talentminds.com`,
      };

      localStorage.setItem(selectedRole, JSON.stringify(userData));

      setSuccess(true);
      setLoading(false);

      setTimeout(() => navigate(`/${selectedRole}/dashboard`, { replace: true }), 1000);
    }, 1000);
  };

  const currentRole = USER_ROLES.find((r) => r.id === selectedRole);
  const currentRoleLabel = currentRole ? currentRole.label : "User";

  return (
    <div className="auth-bg">
      <div className="auth-overlay">
        <div className="auth-modal">
          <h1>Welcome Back to TalentMinds LMS</h1>
          <p className="subtitle">
            Sign in to access your personalized <b>{currentRoleLabel}</b> environment.
          </p>

          {/* Role Selector */}
          <div className="role-card-selection">
            {USER_ROLES.map((role) => {
              const RoleIcon = role.icon;
              return (
                <div
                  key={role.id}
                  className={`role-card ${selectedRole === role.id ? "active" : ""}`}
                  onClick={() => handleRoleChange(role.id)}
                >
                  <RoleIcon size={16} />
                  <span>{role.label}</span>
                </div>
              );
            })}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            {loginType === "email" ? (
              <div className="form-group">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleChange}
                  placeholder=" "
                  required
                />
                <label>Work Email Address</label>
              </div>
            ) : (
              <div className="form-group">
                <Phone size={18} className="input-icon" />
                <input
                  type="tel"
                  name="phone"
                  value={loginData.phone}
                  onChange={handleChange}
                  placeholder=" "
                  required
                />
                <label>Mobile Number</label>
              </div>
            )}

            <div className="switch-type" onClick={switchLoginType}>
              {loginType === "email" ? "Sign in with Phone instead" : "Sign in with Email instead"}
            </div>

            <div className="form-group">
              <Lock size={18} className="input-icon" />
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label>Password</label>
            </div>

            <div className="forgot-password">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            {error && <p className="error-msg">⚠️ {error}</p>}
            {success && <p className="success-msg">✅ Login successful — redirecting...</p>}

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? "Signing in..." : `Continue as ${currentRoleLabel}`}
            </button>
          </form>

          {/* Social Login Buttons */}
          <div className="social-login-row">
            {[
              { src: "https://www.svgrepo.com/show/475656/google-color.svg", alt: "Google" },
              { src: "https://www.svgrepo.com/show/448234/linkedin.svg", alt: "LinkedIn" },
              { src: "https://www.svgrepo.com/show/512317/github-142.svg", alt: "GitHub" },
              { src: "https://www.svgrepo.com/show/303115/facebook-3-logo.svg", alt: "Facebook" },
            ].map((icon, i) => (
              <button key={i} className="social" type="button">
                <img src={icon.src} alt={icon.alt} />
              </button>
            ))}
          </div>

          {/* Signup Redirect */}
          <div className="signup-link">
            New to <b>TalentMinds LMS</b>? <Link to="/signup">Create an account</Link>
          </div>
        </div>
      </div>

      <style>{`
        .auth-bg {
          background: url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop") center/cover no-repeat;
          min-height: 100vh;
        }
        .auth-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 100px 16px 40px;
        }
        .auth-modal {
          background: #fff;
          border-radius: 16px;
          padding: 32px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
          animation: fadeIn 0.3s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        h1 { text-align: center; font-size: 1.6rem; font-weight: 700; margin-bottom: 6px; }
        .subtitle { text-align: center; color: #6b7280; margin-bottom: 20px; }
        .role-card-selection { display: flex; justify-content: space-between; margin-bottom: 20px; }
        .role-card { flex: 1; text-align: center; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: 0.2s; margin: 0 5px; }
        .role-card.active { background: #2563eb; color: #fff; border-color: #2563eb; }
        .form-group { position: relative; margin-bottom: 16px; }
        .form-group input { width: 100%; padding: 12px 12px 12px 36px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
        .form-group label { position: absolute; top: 50%; left: 36px; transform: translateY(-50%); color: #9ca3af; background: #fff; padding: 0 4px; transition: 0.2s; }
        .form-group input:focus + label, .form-group input:not(:placeholder-shown) + label { top: -8px; font-size: 0.8rem; color: #2563eb; }
        .input-icon { position: absolute; top: 50%; left: 10px; transform: translateY(-50%); color: #9ca3af; }
        .switch-type, .forgot-password a { font-size: 0.85rem; color: #2563eb; text-decoration: none; cursor: pointer; }
        .switch-type { display: block; text-align: right; margin-bottom: 12px; }
        .login-btn { width: 100%; padding: 12px; background: #2563eb; border: none; color: #fff; font-weight: 700; border-radius: 8px; cursor: pointer; font-size: 1rem; }
        .social-login-row { display: flex; justify-content: space-between; gap: 10px; margin-top: 20px; }
        .social { flex: 1; display: flex; justify-content: center; align-items: center; border: 1px solid #e5e7eb; border-radius: 8px; background: #fff; height: 42px; cursor: pointer; transition: 0.2s; }
        .social:hover { background: #f3f4f6; }
        .social img { width: 22px; height: 22px; }
        .signup-link { text-align: center; margin-top: 18px; font-size: 0.9rem; }
        .signup-link a { color: #2563eb; font-weight: 600; text-decoration: none; }
        .error-msg { color: #dc2626; text-align: center; font-weight: 600; }
        .success-msg { color: #16a34a; text-align: center; font-weight: 600; }
        @media (max-width: 600px) { .auth-overlay { padding-top: 90px; } .auth-modal { padding: 24px; border-radius: 12px; } }
      `}</style>
    </div>
  );
}
