'use client';
import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [answer, setAnswer] = useState('أنا جاهز. قولي تحب نبدأ بإيه؟');
  const [busy, setBusy] = useState(false);
  async function send() {
    if (!message.trim()) return;
    setBusy(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = await res.json();
      setAnswer(data.reply || 'وصلت رسالتك، لكن محتاجين نكمل إعداد الاتصال بالذكاء الاصطناعي.');
    } catch {
      setAnswer('واجهة JARVIS جاهزة، ولسه محتاجين نشغّل ونربط خدمة الذكاء الاصطناعي.');
    } finally { setBusy(false); setMessage(''); }
  }
  return <main className="shell">
    <header><div className="orb">J</div><div><p className="eyebrow">PERSONAL AI SYSTEM</p><h1>J.A.R.V.I.S</h1><p className="sub">مساعدك الشخصي — النسخة الأولى</p></div><span className="status">● ONLINE UI</span></header>
    <section className="hero"><p className="eyebrow">GOOD EVENING</p><h2>تحت أمرك.</h2><p>مساحة واحدة لإدارة يومك، أفكارك، ومشروعاتك.</p></section>
    <section className="panel"><div className="panelHead"><span>المحادثة</span><span className="muted">JARVIS V1</span></div><div className="reply">{answer}</div><div className="composer"><input value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="اكتب طلبك هنا..."/><button onClick={send} disabled={busy}>{busy?'...':'إرسال'}</button></div></section>
    <section className="tiles"><article><b>01</b><h3>إدارة الحياة</h3><p>مهام ومواعيد وأهداف</p></article><article><b>02</b><h3>مزرعة البطل</h3><p>متابعة خرفاني والدورات</p></article><article><b>03</b><h3>الذاكرة</h3><p>أفكار وقرارات وملاحظات</p></article></section>
    <footer>JARVIS V1 · واجهة أولية قابلة للتطوير</footer>
    <script></script>
  </main>;
}
