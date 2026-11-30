"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowUpLeft, Bot, Globe2, LayoutDashboard, Layers3, MessageSquareText,
  Plus, Search, Settings2, Sparkles, WandSparkles, Workflow, Code2, Rocket,
  Clock3, ChevronLeft, Command, Zap, PanelRightClose
} from "lucide-react";

const categories = [
  { id: "all", label: "الكل" },
  { id: "bots", label: "بوتات تلجرام" },
  { id: "mini", label: "Mini Apps" },
  { id: "web", label: "مواقع ويب" },
  { id: "tools", label: "أدوات ذكية" }
];

const templates = [
  { id: 1, category: "bots", title: "بوت خدمة العملاء", desc: "استقبال الرسائل وتنظيم الطلبات والردود", icon: MessageSquareText, tag: "الأكثر طلباً" },
  { id: 2, category: "bots", title: "بوت إدارة قناة", desc: "نشر وجدولة المحتوى وإدارة المشتركين", icon: Bot, tag: "جاهز للتخصيص" },
  { id: 3, category: "mini", title: "متجر Telegram", desc: "كتالوج منتجات وسلة طلبات ولوحة تحكم", icon: Layers3, tag: "قالب جاهز" },
  { id: 4, category: "mini", title: "نظام حجوزات", desc: "مواعيد وخدمات وتنبيهات تلقائية", icon: Clock3, tag: "قالب جاهز" },
  { id: 5, category: "web", title: "موقع شركة", desc: "صفحات تعريفية وخدمات ونموذج تواصل", icon: Globe2, tag: "قالب جاهز" },
  { id: 6, category: "tools", title: "محول ملفات", desc: "واجهة بسيطة لأدوات تحويل وإدارة الملفات", icon: Workflow, tag: "قالب جاهز" }
];

export default function HomePage() {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("app");
  const filtered = useMemo(() => templates.filter((item) =>
    (active === "all" || item.category === active) &&
    (item.title.includes(query.trim()) || item.desc.includes(query.trim()))
  ), [active, query]);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Command size={21}/></div><div><b>PROJECT <span>X</span></b><small>AI PROJECT FACTORY</small></div></div>
        <div className="workspace"><div className="workspace-avatar">S</div><div><b>مساحة عملي</b><small>الخطة المجانية</small></div><ChevronLeft size={16}/></div>
        <div className="nav-label">القائمة الرئيسية</div>
        <nav className="nav">
          <a className="nav-item selected"><LayoutDashboard size={18}/> لوحة التحكم</a>
          <a className="nav-item"><WandSparkles size={18}/> مصنع المشاريع <span className="nav-new">جديد</span></a>
          <a className="nav-item"><Bot size={18}/> بوتاتي</a>
          <a className="nav-item"><Layers3 size={18}/> مشاريعي</a>
        </nav>
        <div className="nav-label second-label">إدارة</div>
        <nav className="nav">
          <a className="nav-item"><Rocket size={18}/> النشر والاستضافة</a>
          <a className="nav-item"><Code2 size={18}/> ملفات التصدير</a>
          <a className="nav-item"><Settings2 size={18}/> الإعدادات</a>
        </nav>
        <div className="sidebar-bottom"><div className="help-icon"><Sparkles size={17}/></div><b>هل تحتاج مساعدة؟</b><p>اكتب فكرتك وسنساعدك في تحويلها إلى مشروع.</p><button className="help-button">مركز المساعدة <ArrowLeft size={14}/></button></div>
        <div className="profile"><div className="profile-avatar">SD</div><div><b>حساب المستخدم</b><small>مساحة شخصية</small></div><Settings2 size={17}/></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="crumb">مساحة العمل <ChevronLeft size={14}/> <b>لوحة التحكم</b></div><div className="top-actions"><span className="status-dot"/> جميع الأنظمة تعمل <div className="top-avatar">SD</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> مساحة الإبداع تبدأ من هنا</div><h1>حوّل فكرتك إلى <span>مشروع حقيقي.</span></h1><p className="subtitle">أنشئ بوت تلجرام، تطبيقاً أو موقعاً إلكترونياً بمساعدة الذكاء الاصطناعي.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><Command size={34}/></div><span className="float-chip chip-a"><Bot size={16}/></span><span className="float-chip chip-b"><Code2 size={16}/></span><span className="float-chip chip-c"><Sparkles size={16}/></span></div></div>

          <section className="builder-card">
            <div className="builder-head"><div className="ai-symbol"><WandSparkles size={19}/></div><div><b>ماذا تريد أن تبني اليوم؟</b><small>صف فكرتك ببساطة، وسنرتب لك خطوات تنفيذها.</small></div><span className="powered">POWERED BY AI</span></div>
            <div className="mode-row"><button className={mode === "app" ? "mode active-mode" : "mode"} onClick={() => setMode("app")}><Layers3 size={15}/> تطبيق أو موقع</button><button className={mode === "bot" ? "mode active-mode" : "mode"} onClick={() => setMode("bot")}><Bot size={15}/> بوت تلجرام</button><button className={mode === "tool" ? "mode active-mode" : "mode"} onClick={() => setMode("tool")}><Workflow size={15}/> أداة ذكية</button></div>
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={mode === "bot" ? "مثلاً: أريد بوتاً لخدمة العملاء يستقبل طلبات الزبائن ويرتبها..." : "مثلاً: أريد متجراً إلكترونياً لبيع المنتجات مع سلة طلبات ولوحة تحكم..."}/>
            <div className="builder-foot"><span><Sparkles size={14}/> سيقوم PROJECT X بتحليل فكرتك أولاً</span><button className="generate-button" disabled={!prompt.trim()} onClick={() => alert("سيتم تفعيل محرك البناء الذكي في المرحلة التالية.")}>ابدأ بناء المشروع <ArrowLeft size={16}/></button></div>
          </section>

          <div className="section-heading"><div><h2>ابدأ بقالب جاهز</h2><p>اختر نقطة بداية، ويمكنك تخصيص كل شيء لاحقاً.</p></div><button className="text-link">استعراض كل القوالب <ArrowLeft size={15}/></button></div>
          <div className="filter-row"><div className="filters">{categories.map((cat) => <button key={cat.id} onClick={() => setActive(cat.id)} className={active === cat.id ? "filter active-filter" : "filter"}>{cat.label}</button>)}</div><label className="search-box"><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن قالب..."/></label></div>
          <div className="template-grid">{filtered.map((item) => { const Icon = item.icon; return <button className="template-card" key={item.id} onClick={() => setPrompt("أنشئ مشروعاً اعتماداً على قالب: " + item.title + ". " + item.desc)}><div className="template-top"><div className="template-icon"><Icon size={20}/></div><span className="template-tag">{item.tag}</span></div><b>{item.title}</b><p>{item.desc}</p><div className="template-action">استخدم هذا القالب <ArrowLeft size={14}/></div></button>; })}</div>
          {filtered.length === 0 && <div className="empty">لا توجد قوالب مطابقة لبحثك حالياً.</div>}
          <div className="bottom-note"><Zap size={15}/> ابدأ صغيراً، طوّر مشروعك تدريجياً، وانشره عندما يصبح جاهزاً.</div>
          <footer>© 2026 PROJECT X <span>صُنع للأفكار التي تستحق أن تصبح واقعاً.</span></footer>
        </div>
      </section>
    </main>
  );
}