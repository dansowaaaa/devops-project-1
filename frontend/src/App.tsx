import { FormEvent, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { BrilliantHeartScene, HeartSceneState } from "./BrilliantHeartScene";
import { useAuth } from "./hooks/useAuth";
import { ApiError } from "./api/client";
import type { User } from "./types/auth";

type View = "login" | "register" | "dashboard";

function GhanaFlagRibbon() {
  return (
    <div className="ghana-ribbon" aria-label="Ghana flag colours">
      <i />
      <i />
      <i />
    </div>
  );
}
function AfricanPattern() {
  return (
    <div className="african-pattern" aria-hidden="true">
      <b />
      <b />
      <b />
      <b />
    </div>
  );
}
function BrandMark({ light = false }: { light?: boolean }) {
  const letters = "Dansowaa".split("");
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-symbol">D</span>
      <span className="brand-wordmark" aria-label="Dansowaa">
        {letters.map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ "--brand-delay": `${index * 0.18}s` } as CSSProperties}>{letter}</span>
        ))}
      </span>
    </div>
  );
}
function DeveloperSignature({ light = false }: { light?: boolean }) {
  return (
    <div className={`signature ${light ? "signature-light" : ""}`}>
      <span className="signature-motif">
        <i />
        <i />
        <i />
      </span>
      <span>Made with Love by Dansoaa</span>
      <Heart size={13} fill="currentColor" />
    </div>
  );
}
function Aside({ scene }: { scene: HeartSceneState }) {
  return (
    <aside className="auth-aside">
      <AfricanPattern />
      <BrandMark light />
      <BrilliantHeartScene state={scene} />
      <DeveloperSignature light />
    </aside>
  );
}
function MobileHeader({ scene }: { scene: HeartSceneState }) {
  return (
    <div className="mobile-header">
      <AfricanPattern />
      <BrandMark light />
      <BrilliantHeartScene state={scene} />
    </div>
  );
}
function PasswordField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="input-wrap">
      <input
        id="password"
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="At least 8 characters"
        required
        minLength={8}
      />
      <button
        className="eye"
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
}

function AuthForm({
  mode,
  onSuccess,
  authenticate,
  changeMode,
  scene,
  setScene,
}: {
  mode: "login" | "register";
  onSuccess: (u: User) => void;
  authenticate: (
    name: string,
    email: string,
    password: string,
  ) => Promise<User>;
  changeMode: () => void;
  scene: HeartSceneState;
  setScene: (state: HeartSceneState) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const register = mode === "register";
  const interact = () => {
    if (
      !loading &&
      ![
        "approaching",
        "offering",
        "accepted",
        "hugging",
        "celebrating",
        "transitioning",
      ].includes(scene)
    )
      setScene("interacting");
  };
  const reject = (message: string) => {
    setError(message);
    setScene("rejected");
    window.setTimeout(() => setScene("returning"), 900);
    window.setTimeout(() => setScene("idle"), 1800);
  };
  const celebrate = (user: User) => {
    if (window.innerWidth <= 760)
      document
        .querySelector(".mobile-header")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setScene("approaching");
    window.setTimeout(() => setScene("offering"), 1800);
    window.setTimeout(() => setScene("accepted"), 2700);
    window.setTimeout(() => setScene("hugging"), 3100);
    window.setTimeout(() => setScene("celebrating"), 3550);
    window.setTimeout(() => setScene("transitioning"), 4450);
    window.setTimeout(() => onSuccess(user), 5000);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@"))
      return reject("Please enter a valid email address.");
    setLoading(true);
    setScene("submitting");
    try {
      const user = await authenticate(name, email, password);
      celebrate(user);
    } catch (cause) {
      const apiError = cause as ApiError;
      if (apiError.status === 401) reject(apiError.message);
      else {
        setScene("idle");
        setError(apiError.message || "Unable to complete your request.");
      }
      setLoading(false);
    }
  };
  return (
    <main
      className={`form-pane ${scene === "transitioning" ? "form-transitioning" : ""}`}
    >
      <MobileHeader scene={scene} />
      <div className="form-inner">
        <div className="form-heading">
          <h2>{register ? "Begin with Dansowaa." : "Good to see you again."}</h2>
          <p>
            {register
              ? "Create your account and make this space your own."
              : "Enter your details to continue your journey."}
          </p>
        </div>
        <form onSubmit={submit} noValidate onFocus={interact}>
          {register && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  interact();
                }}
                placeholder="e.g. Ama Owusu"
                required
                minLength={2}
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                interact();
              }}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <PasswordField
              value={password}
              onChange={(v) => {
                setPassword(v);
                interact();
              }}
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary" disabled={loading}>
            {loading ? (
              <span className="spinner" />
            ) : (
              <>
                {register ? "Create account" : "Sign in"}{" "}
                <ArrowRight size={19} />
              </>
            )}
          </button>
        </form>
        <p className="switcher">
          {register ? "Already part of Dansowaa?" : "New to Dansowaa?"}{" "}
          <button
            onClick={() => {
              setScene("idle");
              changeMode();
            }}
          >
            {register ? "Sign in" : "Create an account"}
          </button>
        </p>
        <p className="terms">
          By continuing, you agree to our terms and privacy policy.
        </p>
        <div className="mobile-signature">
          <DeveloperSignature />
        </div>
      </div>
    </main>
  );
}

function Dashboard({
  user,
  onUpdate,
  onLogout,
}: {
  user: User;
  onUpdate: (name: string, email: string) => Promise<User>;
  onLogout: () => Promise<void>;
}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [notice, setNotice] = useState("");
  const initials = user.name
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await onUpdate(name, email);
      setNotice("Your profile has been saved.");
      setTimeout(() => setNotice(""), 3500);
    } catch (cause) {
      setNotice((cause as ApiError).message || "Unable to save your profile.");
    }
  };
  return (
    <div className="dashboard">
      <GhanaFlagRibbon />
      <header>
        <BrandMark />
        <div className="header-user">
          <span>{user.name}</span>
          <div className="avatar">{initials}</div>
          <button
            className="logout-icon"
            onClick={onLogout}
            aria-label="Log out"
          >
            <LogOut size={19} />
          </button>
        </div>
      </header>
      <main className="dashboard-main">
        <p className="kicker">PERSONAL ACCOUNT</p>
        <h1>Welcome, {user.name.split(" ")[0]}.</h1>
        <p className="lede">Your account, thoughtfully kept in one place.</p>
        <section className="profile-card">
          <div className="card-title">
            <div className="card-icon">
              <UserRound size={22} />
            </div>
            <div>
              <h2>Personal details</h2>
              <p>Keep your profile information current.</p>
            </div>
          </div>
          {notice && (
            <div className="notice">
              <Check size={18} />
              {notice}
            </div>
          )}
          <form onSubmit={save}>
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <button className="primary">
              Save changes <ArrowRight size={19} />
            </button>
          </form>
        </section>
        <button className="logout-text" onClick={onLogout}>
          <LogOut size={18} /> Log out of your account
        </button>
      </main>
      <footer>
        <ShieldCheck size={16} />
        <span>Your information is protected with care.</span>
        <DeveloperSignature />
      </footer>
    </div>
  );
}
export default function App() {
  const {
    user,
    loading,
    login,
    register,
    completeAuthentication,
    logout,
    updateProfile,
  } = useAuth();
  const [view, setView] = useState<View>("login");
  const [scene, setScene] = useState<HeartSceneState>("idle");
  const authenticated = (nextUser: User) => {
    completeAuthentication(nextUser);
    setView("dashboard");
  };
  const exit = async () => {
    await logout();
    setScene("idle");
    setView("login");
  };
  if (loading)
    return <div className="app-loading">Restoring your Dansowaa session…</div>;
  if (user)
    return <Dashboard user={user} onUpdate={updateProfile} onLogout={exit} />;
  const authMode: "login" | "register" =
    view === "register" ? "register" : "login";
  const authenticate = (name: string, email: string, password: string) =>
    authMode === "register"
      ? register(name, email, password)
      : login(email, password);
  return (
    <div className="auth-shell">
      <GhanaFlagRibbon />
      <div className="auth-layout">
        <Aside scene={scene} />
        <AuthForm
          mode={authMode}
          scene={scene}
          setScene={setScene}
          authenticate={authenticate}
          onSuccess={authenticated}
          changeMode={() =>
            setView(authMode === "login" ? "register" : "login")
          }
        />
      </div>
    </div>
  );
}
