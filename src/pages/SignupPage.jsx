import React, { useState } from "react";
import { Link } from "react-router-dom";

const ROLE_OPTIONS = [
  { id: "learner", label: "Learner Account" },
  { id: "trainer", label: "Mentor / Instructor" },
  { id: "admin", label: "Admin Access" },
];

export default function SignupPage() {
  const [selectedRole, setSelectedRole] = useState(ROLE_OPTIONS[0]);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (selectedRole.id !== "learner") {
      alert(`${selectedRole.label} registration will be handled by admin.`);
      return;
    }

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setFormData({ firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "" });
    }, 1000);
  };

  return (
    <div className="auth-bg">
      <div className="auth-overlay">
        <div className="auth-modal">
          <h1>Create Your TalentMinds Account</h1>
          <p className="subtitle">Choose your account type to start your learning journey.</p>

          {/* Role Tabs */}
          <div className="role-card-selection">
            {ROLE_OPTIONS.map((role) => (
              <div
                key={role.id}
                className={`role-card ${selectedRole.id === role.id ? "active" : ""}`}
                onClick={() => setSelectedRole(role)}
              >
                {role.label}
              </div>
            ))}
          </div>

          {/* Signup Form */}
          {selectedRole.id === "learner" ? (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder=" " required />
                  <label>First Name</label>
                </div>
                <div className="form-group">
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder=" " required />
                  <label>Last Name</label>
                </div>
              </div>

              <div className="form-group">
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder=" " required />
                <label>Work Email Address</label>
              </div>

              <div className="form-group">
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder=" " required />
                <label>Mobile Number</label>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder=" " required />
                  <label>Create Password</label>
                </div>
                <div className="form-group">
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder=" " required />
                  <label>Confirm Password</label>
                </div>
              </div>

              {error && <p className="error-msg">⚠️ {error}</p>}
              {success && <p className="success-msg">✅ Account created! You can now <Link to="/login">log in</Link>.</p>}

              <button className="signup-btn" type="submit" disabled={loading}>
                {loading ? "Creating Account..." : "Create Learner Account"}
              </button>
            </form>
          ) : (
            <div className="info-box">
              <p>{selectedRole.label} registration will be reviewed by the admin team.</p>
              <p>Please contact your TalentMinds representative for access.</p>
            </div>
          )}

          {/* Social Signup Buttons */}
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

          {/* Redirect to Login */}
          <div className="login-link">
            Already have an account? <Link to="/login">Login</Link>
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
          max-width: 480px;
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
        .form-row { display: flex; gap: 10px; }
        .form-group { position: relative; margin-bottom: 16px; flex: 1; }
        .form-group input { width: 100%; padding: 12px 10px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
        .form-group label { position: absolute; top: 50%; left: 12px; transform: translateY(-50%); color: #9ca3af; background: #fff; padding: 0 4px; transition: 0.2s; }
        .form-group input:focus + label, .form-group input:not(:placeholder-shown) + label { top: -8px; font-size: 0.8rem; color: #2563eb; }
        .signup-btn { width: 100%; padding: 12px; background: #2563eb; border: none; color: #fff; font-weight: 700; border-radius: 8px; cursor: pointer; font-size: 1rem; margin-top: 10px; }
        .social-login-row { display: flex; justify-content: space-between; gap: 10px; margin-top: 24px; }
        .social { flex: 1; display: flex; justify-content: center; align-items: center; border: 1px solid #e5e7eb; border-radius: 8px; background: #fff; height: 42px; cursor: pointer; transition: 0.2s; }
        .social:hover { background: #f3f4f6; }
        .social img { width: 22px; height: 22px; }
        .login-link { text-align: center; margin-top: 18px; font-size: 0.9rem; }
        .login-link a { color: #2563eb; font-weight: 600; text-decoration: none; }
        .error-msg { color: #dc2626; text-align: center; font-weight: 600; }
        .success-msg { color: #16a34a; text-align: center; font-weight: 600; }
        @media (max-width: 600px) { .auth-overlay { padding-top: 90px; } .auth-modal { padding: 24px; border-radius: 12px; } .form-row { flex-direction: column; } }
      `}</style>
    </div>
  );
}
