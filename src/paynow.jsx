import { useState } from "react";
import {
  Menu, Search, Megaphone, MessagesSquare, Bell, Presentation, Maximize,
  Gauge, CircleUserRound, KeyRound, CalendarDays, ShieldHalf, CreditCard, ChevronDown,
} from "lucide-react";
import img from "./assets/okobi.jpg";
import { useNavigate } from "react-router-dom";
const STUDENT = { name: "OKOBI Taiwo Joseph", matric: "23120101056", programme: "Degree (Full-Time)" };

const DETAILS = [
  ["Student Name", STUDENT.name],
  ["Payment Description", "Degree (Full-Time) - 23120101056"],
  ["Reference Number", " 23120101056"],
  ["Academic Session", "2026/2027"],
  ["Percentage of Payment", "100%"],
  ["Course Fee", "₦226,000"],
  ["Total Amount", "₦226,000"],
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap');
.ep{zoom:.6667;display:flex;min-height:150vh;background:#f4f6f9;color:#212529;font-family:'Source Sans 3','Source Sans Pro',sans-serif;}
.ep *{box-sizing:border-box;margin:0;padding:0;}
.ep-side{width:375px;flex-shrink:0;background:#0f172a;color:#cbd5e1;box-shadow:0 0 30px rgba(0,0,0,.35);z-index:2;transition:margin .3s;}
.ep-side.closed{margin-left:-375px;}
.ep-brand{height:92px;display:flex;align-items:center;gap:27px;padding-left:43px;border-bottom:1px solid #243049;color:#fff;font-size:25px;font-weight:700;}
.ep-logo{width:50px;height:50px;border-radius:50%;background:#fff;border:3px solid #14533f;color:#111;display:grid;place-items:center;overflow:hidden;font-size:26px;}
.ep-user{display:flex;gap:30px;margin:0 13px;padding:28px 0 24px 41px;border-bottom:1px solid #243049;}
.ep-photo{position:relative;width:77px;height:77px;flex-shrink:0;border:4px solid #14785a;background:#334155;display:grid;place-items:center;color:#fff;font-size:22px;text-align:center;}
.ep-dot{position:absolute;right:-1px;bottom:-1px;width:16px;height:16px;border-radius:50%;background:#22c55e;border:2px solid #fff;}
.ep-user b{display:block;color:#fff;font-size:20px;margin:6px 0 9px;white-space:nowrap;}
.ep-badge{display:inline-block;padding:4px 13px;border-radius:20px;background:#0c3b35;border:1px solid #146c55;color:#34d399;font-size:14px;font-weight:700;letter-spacing:1px;}
.ep-search{display:flex;margin:0 33px;height:60px;border:1px solid #26324a;border-radius:12px;background:#141d31;overflow:hidden;}
.ep-search input{width:235px;background:none;border:0;color:#fff;padding-left:18px;font-size:19px;font-family:inherit;}
.ep-search span{flex:1;display:grid;place-items:center;border-left:1px solid #26324a;}
.ep-link{display:flex;align-items:center;gap:21px;height:71px;padding-left:54px;font-size:20px;font-weight:700;cursor:pointer;}
.ep-link:hover{color:#fff;}
.ep-head{color:#34d399;font-size:15px;font-weight:700;letter-spacing:2px;padding:28px 0 12px 42px;border-top:1px solid #243049;margin:11px 12px 0 0;}
.ep-link.active{margin:0 0 0 28px;height:62px;padding-left:26px;background:#10262f;border-left:4px solid #10b981;border-radius:12px 0 0 12px;color:#fff;}
.ep-link.active svg:first-child{color:#34d399;}
.ep-link.active .chev{margin-left:auto;margin-right:16px;color:#34d399;}
.ep-main{flex:1;min-width:0;}
.ep-top{height:87px;background:#fff;border-bottom:1px solid #dee2e6;display:flex;align-items:center;padding:0 30px 0 35px;color:#7d838a;font-size:23px;}
.ep-top .nav{margin-left:47px;cursor:pointer;}
.ep-top .nav+.nav{margin-left:49px;}
.ep-icons{margin-left:auto;display:flex;align-items:center;gap:49px;}
.ep-demo{background:#fde047;padding:14px;text-align:center;font-size:21px;font-weight:700;}
.ep .ep-demo{padding:14px;}
.ep-title{display:flex;justify-content:space-between;align-items:center;height:108px;padding:0 16px 8px 24px;}
.ep-title h1{font-size:42px;font-weight:400;}
.ep-crumb{font-size:23px;color:#6c757d;}
.ep-crumb a{color:#007bff;text-decoration:none;margin-right:12px;}
.ep-crumb i{font-style:normal;margin-right:12px;}
.ep-card{margin:0 15px 20px 22px;background:#fff;border:1px solid #dcdfe3;border-radius:7px;box-shadow:0 0 3px rgba(0,0,0,.1);}
.ep-card h2{font-size:25px;font-weight:400;padding:0 30px;height:69px;line-height:68px;border-bottom:1px solid #dee2e6;}
.ep-card h2 b{color:#f00;}
.ep .ep-note{background:#000;color:#fff;padding:20px 24px;font-size:17px;}
.ep table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:22px;}
.ep td{border:1px solid #dee2e6;padding:16px 18px;height:65px;}
.ep td:first-child{width:38%;font-weight:700;}
.ep tbody tr:nth-child(odd){background:#f2f2f2;}
.ep .ep-actions{display:flex;gap:6px;padding:22px 0;}
.ep .ep-btn{height:52px;padding:0 18px;background:#dc3545;color:#fff;border:0;border-radius:6px;font-size:21px;font-family:inherit;cursor:pointer;}
.ep .ep-btn.go{background:#17a2b8;}
@media(max-width:700px){.ep-side{display:none;}.ep-icons{gap:14px;}.ep-icons svg,.ep-crumb{display:none;}}
`;

export default function PaymentPage() {
    const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  const link = (Icon, label) => (
    <div className="ep-link"><Icon size={30} />{label}</div>
  );

  return (
    <div className="ep">
      <style>{css}</style>

      <aside className={`ep-side ${open ? "" : "closed"}`}>
        <div className="ep-brand">
          <span className="ep-logo">D</span>
          EDU-PORTAL v1.0.0
        </div>

        <div className="ep-user">
  <div className="ep-photo"  style={{ width: 77, height: 77, overflow: "hidden" }}>
  <img src={img} alt="Student"   style={{ width: "100%", height: "100%", objectFit: "cover" }}/>
  <span className="ep-dot" />
</div>
          <div>
            <b>{STUDENT.name}</b>
            <span className="ep-badge">STUDENT</span>
          </div>
        </div>

        <div className="ep-search">
          <input placeholder="Search menu..." />
          <span><Search size={26} /></span>
        </div>

        <div style={{ paddingTop: 26, paddingBottom: 12 }}>{link(Gauge, "Dashboard")}</div>
        <div className="ep-head">PERSONAL</div>
        {link(CircleUserRound, "My Profile")}
        {link(KeyRound, "Change Password")}
        {link(CalendarDays, "Academic Calendar")}
        {link(ShieldHalf, "Security & 2FA")}
        <div className="ep-head">FINANCE</div>
        <div className="ep-link active">
          <CreditCard size={30} />Payments<ChevronDown className="chev" size={22} />
        </div>
      </aside>

      <main className="ep-main">
        <header className="ep-top">
          <Menu size={28} style={{ cursor: "pointer" }} onClick={() => setOpen(!open)} />
          <span className="nav">Home</span>
          <span className="nav">STUDENT PORTAL</span>
          <div className="ep-icons">
            {[Search, Megaphone, MessagesSquare, Bell, Presentation, Maximize].map((Icon, i) => (
              <Icon key={i} size={26} />
            ))}
            <span><sup>y</sup>({STUDENT.matric})</span>
          </div>
        </header>

        {/* <div className="ep-demo">DEMO SCHOOL PROJECT: no real payments</div> */}

        <div className="ep-title">
          <h1>Payment</h1>
          <div className="ep-crumb"><a href="#home">Home</a><i>/</i>Payment</div>
        </div>

        <section className="ep-card">
          <h2>Payment Information - <b>Degree(Fulltime) Administration charges Academy</b></h2>
          <div className="ep-note">
Please confirm your information before proceeding to payment and also note your transaction ID. The transaction ID is neccessary incase of Issue. Please click the printer symbol to print this page.</div>

          <table>
            <tbody>
              {DETAILS.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ep-actions">
            <button className="ep-btn">Cancel</button>
            <button className="ep-btn go" onClick={() => navigate("/paymentpage")}>
              Proceed to Payment Gateway
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}