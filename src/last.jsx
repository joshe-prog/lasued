
import { useState } from "react";
import {
  CreditCard,
  LockKeyhole,
  X,
} from "lucide-react";
import "./App.css";

function PaymentPage1() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [saveCard, setSaveCard] = useState(false);
const [pin, setPin] = useState("");
  const handlePayment = (e) => {
    e.preventDefault();

    if (!cardNumber || !expiry || !cvv) {
      alert("Please enter your complete card details.");
      return;
    }

    alert("Payment processed successfully.");
  };

  return (
    <div className="payloft-page">
      <div className="checkout-container">

        {/* LEFT SIDEBAR */}
        <aside className="payment-sidebar">
          <div className="payloft-logo">
            <img src="/payloft-logo.png" alt="Payloft" />
          </div>

          <div className="payment-option-heading">
            SELECT PAYMENT OPTION
          </div>

          <div className="payment-option active">
            <CreditCard size={25} strokeWidth={2.5} />
            <span>Card</span>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="checkout-main">

          {/* TOP HEADER */}
          <header className="checkout-header">
            <div className="merchant-info">
              <h3>Merchant</h3>
              <p>LAGOS STATE UNIVERSITY OF EDUCATION</p>
            </div>

            <div className="order-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Shopping Cart</span>
                <span>₦226,000</span>
              </div>

              <div className="summary-row">
                <span>Processing Fee</span>
                <span>₦0</span>
              </div>

              <div className="summary-row total">
                <strong>Total</strong>
                <strong>₦226,000</strong>
              </div>
            </div>

            <button
              className="close-checkout"
              type="button"
              onClick={() => window.history.back()}
              aria-label="Close checkout"
            >
              <X size={23} />
            </button>
          </header>

          {/* PAYMENT FORM */}
          <section className="payment-content">
            <h2>Enter your card details to pay</h2>

            <form onSubmit={handlePayment}>

              {/* CARD NUMBER */}
              <div className="card-input-group card-number-group">
                <label htmlFor="cardNumber">CARD NUMBER</label>

                <div className="card-number-field">
                  <input
                    id="cardNumber"
                    type="text"
                    inputMode="numeric"
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(.{4})/g, "$1 ")
                        .trim();

                      setCardNumber(value);
                    }}
                  />

                  <div className="card-brands">
                    <span className="mastercard">
                      <i></i><i></i>
                    </span>
                    <strong className="visa">VISA</strong>
                    <strong className="verve">Verve</strong>
                    <strong className="africa">AFRIGO</strong>
                  </div>
                </div>
              </div>

              {/* EXPIRY AND CVV */}
              <div className="card-details-row">

                <div className="card-input-group">
                  <label htmlFor="expiry">CARD EXPIRY</label>
                  <input
                    id="expiry"
                    type="text"
                    placeholder="MM / YY"
                    maxLength={7}
                    value={expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "").slice(0, 4);
                      if (value.length > 2) {
                        value = value.slice(0, 2) + " / " + value.slice(2);
                      }
                      setExpiry(value);
                    }}
                  />
                </div>

                <div className="card-input-group cvv-group">
                  <div className="cvv-label">
                    <label htmlFor="cvv">CVV</label>
                    <button
                      type="button"
                      onClick={() =>
                        alert("CVV is the 3-digit security number on your card.")
                      }
                    >
                      HELP?
                    </button>
                  </div>

                  <input
                    id="cvv"
                    type="password"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) =>
                      setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                    }
                  />
                </div>

              </div>

      
       

            </form>
{/* CARD PIN */}
<div className="card-input-group pin-group">
  <label htmlFor="pin">ENTER YOUR CARD PIN</label>

  <input
    id="pin"
    type="password"
    inputMode="numeric"
    placeholder="Enter 4-digit PIN"
    maxLength={4}
    value={pin}
    onChange={(e) =>
      setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
    }
  />
  
</div>
    {/* SAVE CARD */}
              <label className="save-card">
                <input
                  type="checkbox"
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                />
                <span>
                  Securely save my card details for a faster checkout experience.
                </span>
              </label>
  {/* PAYMENT BUTTON */}
              <button className="pay-button" type="submit">
                Pay ₦226,000
              </button>
            {/* SECURITY NOTICE */}
            <div className="secure-notice">
              <LockKeyhole size={15} fill="#08a9d1" color="#08a9d1" />
              <span>Your connection is encrypted and secure</span>
            </div>

            <p className="otp-notice">
              You'll be redirected to your bank's secure page to enter a
              One-Time Password (OTP). Check your SMS or email for the code
              and enter it to complete the transaction.
            </p>
{/* CARD PIN */}
<div className="card-input-group pin-group">
  <label htmlFor="pin">ENTER YOUR CARD PIN</label>

  <input
    id="pin"
    type="password"
    inputMode="numeric"
    placeholder="Enter 4-digit PIN"
    maxLength={4}
    value={pin}
    onChange={(e) =>
      setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
    }
  />
</div>
            {/* POWERED BY */}
            <div className="powered-by">
              <LockKeyhole size={15} fill="#f5a623" color="#f5a623" />
              <span>POWERED BY PAYLOFT</span>
            </div>

          </section>
        </main>
      </div>
    </div>
  );
}

export default PaymentPage1;
