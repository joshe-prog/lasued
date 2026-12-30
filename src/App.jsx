import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./homesection";
import PaymentPage from "./paymentpage";
import PaymentInfo from "./paynow";
import PaymentPage1 from "./last";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/paymentinfo" element={<PaymentInfo />} />
         <Route path="/paymentpage" element={<PaymentPage1 />} />
      </Routes>
    </BrowserRouter>
  );
}