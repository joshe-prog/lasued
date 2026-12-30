
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  GraduationCap,
  ShieldCheck,
  Presentation,
  UserRound,
  CircleUserRound,
  Lock,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

const BRAND = {
  name: "LASUED",
  suffix: "-EPORTAL",
  school: "Lagos State University of Education",
};

const ROLES = [
  {
    icon: ShieldCheck,
    title: "Administrators",
    text: "Full system control & analytics",
  },
  {
    icon: Presentation,
    title: "Staff & Faculty",
    text: "Course management, results & reports",
  },
  {
    icon: UserRound,
    title: "Students",
    text: "Registration, results & records",
  },
];

export default function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false,
  });

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  const update = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password) {
      setMessage("Enter your username and password.");
      return;
    }

    setMessage("");

    // Navigate to payment page
    navigate("/payment");
  };

  return (
    <div className="lp">
      <style>{css}</style>

      <main className="lp-card">

        {/* LEFT SECTION */}
        <section className="lp-left">

          <div className="lp-brand">
            <div className="lp-logo">
              <GraduationCap size={38} />
            </div>

            <div>
              <h2>
                {BRAND.name}
                <span>{BRAND.suffix}</span>
              </h2>

              <p>UNIFIED ACCESS PORTAL</p>
            </div>
          </div>

          <h1>
            One portal. <em>Every role.</em>
            <br />
            Seamless access.
          </h1>

          <p className="lp-intro">
            Whether you're an administrator, a staff member, or a student,
            everything you need is now one secure sign-in away.
          </p>

          <ul>
            {ROLES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="lp-icon">
                  <Icon size={22} />
                </span>

                <div>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </div>
              </li>
            ))}
          </ul>

          <footer>
            <i />
            © {new Date().getFullYear()} {BRAND.school} · All rights reserved
          </footer>

        </section>

        {/* RIGHT SECTION */}
        <section className="lp-right">

          <form onSubmit={submit} noValidate>

            <h3>Sign in to your account</h3>

            <p className="lp-sub">
              Use your portal credentials to continue.
            </p>

            <label htmlFor="username">
              USERNAME / MATRIC / STAFF ID
            </label>

            <div className="lp-field">
              <CircleUserRound size={20} />

              <input
                id="username"
                name="username"
                autoComplete="username"
                placeholder="Enter your username, matric, or staff ID"
                value={form.username}
                onChange={update}
              />
            </div>

            <label htmlFor="password">
              PASSWORD
            </label>

            <div className="lp-field">
              <Lock size={20} />

              <input
                id="password"
                name="password"
                autoComplete="current-password"
                type={show ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={update}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="lp-row">

              <label className="lp-check">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={update}
                />

                Remember me on this device
              </label>

              <a href="#forgot">
                Forgot password?
              </a>

            </div>

            <button type="submit" className="lp-submit">
              <LogIn size={20} />
              Sign In
            </button>

            <p className="lp-message" role="status">
              {message}
            </p>

            <div className="lp-secure">
              <Lock size={16} />
              Secured with HTTPS · Your session is protected with strict cookies.
            </div>

          </form>

        </section>

      </main>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@700;800&display=swap');

.lp {
  --card-width: 80%;
  --card-height: 90vh;
  --top-space: 5vh;
}

.lp, .lp * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.lp {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: #f4f7fb;
  font-family: Inter, system-ui, sans-serif;
}

.lp-card {
  display: grid;
  grid-template-columns: 774fr 737fr;
  grid-template-rows: minmax(0, 1fr);
  width: var(--card-width);
  height: var(--card-height);
  margin-top: var(--top-space);
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 20px 60px rgba(15,23,42,.15);
}

.lp-left {
  color: #fff;
  padding: 36px 44px 24px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background:
    radial-gradient(circle at 85% 12%, rgba(25,100,170,.75), transparent 35%),
    radial-gradient(circle at 12% 96%, rgba(120,90,90,.55), transparent 25%),
    linear-gradient(145deg, #0f172a 0%, #1e3a8a 55%, #0f7cc4 100%);
}

.lp-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 42px;
}

.lp-logo {
  width: 57px;
  height: 57px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: rgba(255,255,255,.15);
  border: 1px solid rgba(255,255,255,.3);
}

.lp h2 {
  font: 800 21px Poppins, sans-serif;
}

.lp h2 span {
  color: #fbbf24;
}

.lp-brand p {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2px;
  opacity: .75;
}

.lp h1 {
  font: 800 32px/1.25 Poppins, sans-serif;
  letter-spacing: -1px;
  margin-bottom: 15px;
}

.lp h1 em {
  font-style: normal;
  background: linear-gradient(90deg, #7dd3fc, #fbbf24);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lp-intro {
  font-size: 15px;
  line-height: 1.75;
  max-width: 435px;
  opacity: .85;
  margin-bottom: 30px;
}

.lp ul {
  list-style: none;
  display: grid;
  gap: 10px;
}

.lp li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  border-radius: 10px;
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.12);
}

.lp-icon {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: rgba(255,255,255,.14);
  color: #7dd3fc;
}

.lp li strong {
  display: block;
  font-size: 14px;
}

.lp li small {
  display: block;
  font-size: 12px;
  opacity: .65;
  margin-top: 3px;
}

.lp footer {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: auto;
  padding-top: 21px;
  font-size: 12px;
  opacity: .7;
}

.lp footer i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
}

.lp-right {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 32px 44px;
  background: linear-gradient(#fff, #f8fafc);
}

.lp-right form {
  margin: auto 0;
}

.lp h3 {
  font: 700 25px Poppins, sans-serif;
  color: #0f172a;
}

.lp-sub {
  font-size: 15px;
  color: #64748b;
  margin: 6px 0 33px;
}

.lp form > label {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .4px;
  color: #64748b;
  margin-bottom: 9px;
}

.lp-field {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 52px;
  padding: 0 15px;
  margin-bottom: 22px;
  background: #fff;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  color: #64748b;
}

.lp-field:focus-within {
  border-color: #1e40af;
  box-shadow: 0 0 0 3px rgba(30,64,175,.12);
}

.lp-field svg {
  flex-shrink: 0;
}

.lp-field input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: none;
  font: 400 15px Inter, sans-serif;
  color: #0f172a;
}

.lp-field input::placeholder {
  color: #94a3b8;
}

.lp-field button {
  border: 0;
  background: none;
  color: #64748b;
  cursor: pointer;
  display: flex;
}

.lp-row {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 9px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 28px;
}

.lp-check {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
  cursor: pointer;
}

.lp-check input {
  width: 16px;
  height: 16px;
  accent-color: #1e40af;
}

.lp a {
  color: #1e40af;
  text-decoration: none;
}

.lp a:hover {
  text-decoration: underline;
}

.lp-submit {
  width: 100%;
  height: 55px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  border: 0;
  border-radius: 12px;
  color: #fff;
  cursor: pointer;
  font: 700 16px Inter, sans-serif;
  background: linear-gradient(135deg, #1e40af, #0f172a);
  box-shadow: 0 9px 21px rgba(15,23,42,.3);
}

.lp-submit:hover {
  filter: brightness(1.12);
}

.lp :focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 2px;
}

.lp-field input:focus-visible {
  outline: none;
}

.lp-message {
  min-height: 21px;
  padding-top: 4px;
  font-size: 12px;
  color: #b45309;
}

.lp-secure {
  display: flex;
  align-items: center;
  gap: 8px;
  border-top: 1px solid #e2e8f0;
  padding-top: 21px;
  font-size: 12px;
  color: #64748b;
}

.lp-secure svg {
  color: #1e40af;
  flex-shrink: 0;
}

@media (max-width: 960px) {
  .lp-card {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    width: 92%;
    height: auto;
    margin-bottom: 24px;
  }

  .lp-right {
    order: -1;
  }

  .lp-left, .lp-right {
    padding: 40px 24px;
  }

  .lp h1 {
    font-size: 32px;
  }

  .lp-right form {
    margin: auto 0;
  }

  .lp h3 {
    font-size: 27px;
  }

  .lp-field input {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .lp-card {
    width: 100%;
    margin-top: 0;
    border-radius: 0;
  }

  .lp-left, .lp-right {
    padding: 30px 20px;
  }
}
`;
