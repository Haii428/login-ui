"use client";
import { useState } from "react";
import "./globals.css";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <div className="card">

        {/* LEFT */}
        <div className="left">
          <img
            src="/img/google-color-svgrepo-com.svg"
            alt="Google"
            className="logo"
          />
          <h1>Sign in</h1>
          <p className="subtitle">Use your Google Account</p>
        </div>

        {/* RIGHT */}
        <div className="right">
          <div className="input-group">
            <input type="text" required />
            <label>Email or phone</label>
          </div>

          <button className="link-btn">Forgot email?</button>

          <p className="info">
            Not your computer? Use Guest mode to sign in privately.
            <span className="link-inline">
              {" "}Learn more about using Guest mode
            </span>
          </p>

          <div className="actions">
            <div className="dropdown">
              <button
                className="create"
                onClick={() => setOpen(!open)}
              >
                Create account
              </button>

              {open && (
                <div className="menu">
                  <div>For my personal use</div>
                  <div>For my child</div>
                  <div>For work or my business</div>
                </div>
              )}
            </div>

            <button className="next">Next</button>
          </div>
        </div>

      </div> {/* ✅ THIS WAS MISSING / MISPLACED CLOSURE */}

      {/* FOOTER */}
      <div className="footer">
        <span>English (United States)</span>
        <div className="footer-links">
          <span>Help</span>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>

    </div>
  );
}