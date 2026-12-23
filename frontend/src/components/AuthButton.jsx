import { useEffect, useRef, useState } from "react";
import { API_BASE_URL } from "../config";

function SignupToast({ notice, dismiss }) {
  const { message, success } = notice;
  useEffect(() => {
    const timer = setTimeout(() => dismiss(null), 5000);
    return () => clearTimeout(timer);
  }, [notice, dismiss]);

  return (
    <div className={success ? "signup-toast success" : "signup-toast"}>
      <span aria-hidden="true">{success ? "✓" : "!"}</span>
      <div role={success ? "status" : "alert"}>{message}</div>
      <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(null)}>×</button>
    </div>
  );
}

export default function AuthButton({ user, onUserChange }) {
  const dialog = useRef(null);
  const menu = useRef(null);

  const [signup, setSignup] = useState(false);
  const [notice, setNotice] = useState(null);
  const [pending, setPending] = useState(false);
  function setErrorMessage(message) {
    setNotice(message ? { message } : null);
  }

  const title = signup ? "Sign up" : "Login";

  useEffect(() => {
    function closeOutside(event) {
      if (!menu.current.contains(event.target)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  function openForm(isSignup) {
    setNotice(null);
    menu.current.open = false;
    setSignup(isSignup);
    dialog.current.showModal();
  }

  async function handleSignup(event) {
    event.preventDefault();
    const form = event.currentTarget;

    const userData = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      password: form.elements.password.value,
      passwordConfirm: form.elements.confirmation.value,
    };

    if (userData.password !== userData.passwordConfirm) {
      setErrorMessage("Passwords don’t match. Enter the same password twice.");
      return;
    }

    setNotice(null);
    setPending(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1/users/signup`,
        {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        },
      );

      const data = await response.json().catch(() => null);
      if (response.ok && data?.status === "success") {
        onUserChange({ label: userData.name.trim() });
        dialog.current.close();
        setNotice({ success: true, message: "Account created. Welcome to Nihongo Lesson!" });
      } else if (data?.code === 11000) {
        setErrorMessage("This email is already registered. Try logging in.");
      } else {
        setErrorMessage("We couldn’t create your account. Check your details and try again.");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error.name === "TimeoutError"
          ? "The server took too long. We couldn’t confirm your signup."
          : "Couldn’t reach the server. Check your connection and try again."
      );
    } finally {
      setPending(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;

    const userData = {
      email: form.elements.email.value,
      password: form.elements.password.value,
    };
    setNotice(null);
    setPending(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1/users/login`,
        {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        },
      );

      const data = await response.json().catch(() => null);
      if (response.ok && data?.status === "success") {
        onUserChange({ label: data?.data?.name || userData.email.split("@")[0] });
        dialog.current.close();
        setNotice({ success: true, message: "Welcome back to Nihongo Lesson!" });
      } else {
        setErrorMessage(data?.message || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error.name === "TimeoutError"
          ? "The server took too long. We couldn’t confirm your login."
          : "Couldn’t reach the server. Check your connection and try again."
      );
    } finally {
      setPending(false);
    }
  }

  function handleLogout() {
    menu.current.open = false;
    onUserChange(null);
    setNotice({ success: true, message: "You’re logged out." });
  }

  return (
    <>
      <details
        ref={menu}
        className="account-menu"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            menu.current.open = false;
            menu.current.querySelector("summary").focus();
          }
        }}
      >
        <summary className={user ? "account-status online" : "account-status"}>
          {user ? "Logged in" : "Logged out"}
        </summary>
        <div className="account-panel">
          {user ? (
            <>
              <strong>{user.label}</strong>
              <button className="btn btn-primary auth-button" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn btn-primary auth-button" onClick={() => openForm(false)}>Login</button>
              <button className="auth-login" onClick={() => openForm(true)}>Sign up</button>
            </>
          )}
        </div>
      </details>
      {notice?.success && <SignupToast notice={notice} dismiss={setNotice} />}
      <dialog
        ref={dialog}
        className="login-dialog"
        aria-labelledby="login-title"
        onCancel={(event) => {
          if (pending) event.preventDefault();
        }}
        onClose={() => dialog.current.querySelector("form")?.reset()}
      >
        {notice && !notice.success && <SignupToast notice={notice} dismiss={setNotice} />}
        <form
          key={title}
          onSubmit={signup ? handleSignup : handleLogin}
          autoComplete="off"
          onInput={() => setNotice(null)}
        >
          <h2 id="login-title">{title}</h2>
          <p className="muted">
            {signup ? "Use at least 8 characters for your password." : "Enter your email and password."}
          </p>
          <fieldset disabled={pending} className="auth-fields">
            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="learner@example.com"
                required
              />
            </label>
            {signup && (
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  pattern=".*\S.*"
                  required
                />
              </label>
            )}
            <label>
              Password
              <input type="password" name="password" minLength={signup ? 8 : undefined} required />
            </label>
            {signup && (
              <label>
                Confirm password
                <input type="password" name="confirmation" required />
              </label>
            )}
            <div className="login-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => dialog.current.close()}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {pending ? (signup ? "Creating…" : "Logging in…") : title}
              </button>
            </div>
            <button
              type="button"
              className="auth-switch"
              onClick={() => {
                setNotice(null);
                setSignup(!signup);
              }}
            >
              {signup ? "Already have an account? Login" : "New here? Sign up"}
            </button>
          </fieldset>
        </form>
      </dialog>
    </>
  );
}
