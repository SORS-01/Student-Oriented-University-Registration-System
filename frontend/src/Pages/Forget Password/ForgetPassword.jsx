// src/Pages/ForgetPassword/ForgetPassword.jsx
import React, { useState } from "react";
import "../Forget Password/ForgetPassword.css";
import AtIcon from "../Icons/At_sign.png";

function ForgetPassword() {
  // states to switch between panels
  const [panel, setPanel] = useState("email");

  // switch handlers
  const handleEmailSubmit = () => setPanel("otp");
  const handleOtpSubmit = () => setPanel("reset");
  const handleResetSubmit = () => alert("Password reset successful!");

  return (
    <div className="ForgetPage">
      {/* NOTIFICATIONS CONTAINER */}
      <div className="notifications"></div>

      {/* ========== EMAIL PANEL ========== */}
      {panel === "email" && (
        <section id="EmailPanel" className="panel">
          <h1>Forget password?</h1>
          <p>Enter your details to receive a reset OTP code</p>

          <div className="FormPanel">
            <form className="EmailInputForm" onSubmit={(e) => e.preventDefault()}>
              <fieldset>
                <div className="EmailContainer">
                  <img src={AtIcon} alt="At sign" />
                  <input
                    type="email"
                    className="EmailButton"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div>
                  <input
                    type="button"
                    value="Send"
                    className="SendButton"
                    onClick={handleEmailSubmit}
                  />
                </div>

                <div>
                  <a href="/login">Back to Login</a>
                </div>
              </fieldset>
            </form>
          </div>
        </section>
      )}

      {/* ========== OTP PANEL ========== */}
      {panel === "otp" && (
        <section id="OTP_Panel" className="panel">
          <h1>Enter OTP Code</h1>
          <p>Enter your OTP Code to be able to reset your password</p>

          <div className="OTPForm">
            <form className="OTP_Form" onSubmit={(e) => e.preventDefault()}>
              <fieldset>
                <div className="CodeContainer">
                  <input type="text" inputMode="numeric" maxLength="1" className="otp-input" />
                  <input type="text" inputMode="numeric" maxLength="1" className="otp-input" />
                  <input type="text" inputMode="numeric" maxLength="1" className="otp-input" />
                  <input type="text" inputMode="numeric" maxLength="1" className="otp-input" />
                </div>

                <p className="OTP_info">
                  Enter the OTP code you received above. If the timer has expired,
                  click on <span className="ResendOTP">Resend OTP</span> to request a new code.
                </p>

                <p><span className="OTP_Timer">60s</span></p>
                <a href="#" className="ResendOTP">Resend OTP Code</a>

                <div>
                  <input
                    type="button"
                    value="Submit"
                    className="SubmitButton"
                    onClick={handleOtpSubmit}
                  />
                </div>
              </fieldset>
            </form>
          </div>
        </section>
      )}

      {/* ========== RESET PASSWORD PANEL ========== */}
      {panel === "reset" && (
        <section id="RestPanel" className="panel">
          <h1>Enter Your New Password</h1>
          <p>Enter and confirm your new password below</p>

          <div className="FormPanel">
            <form className="EmailInputForm" onSubmit={(e) => e.preventDefault()}>
              <fieldset>
                <div className="RestPassword">
                  <input
                    type="password"
                    className="EmailButton"
                    id="password"
                    placeholder="Your New Password"
                    required
                  />
                </div>
                <div className="ConfirmPassword">
                  <input
                    type="password"
                    className="EmailButton"
                    id="confirm_password"
                    placeholder="Confirm Your Password"
                    required
                  />
                </div>
                <div>
                  <input
                    type="button"
                    value="Submit"
                    className="Submit"
                    onClick={handleResetSubmit}
                  />
                </div>
              </fieldset>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}

export default ForgetPassword;
