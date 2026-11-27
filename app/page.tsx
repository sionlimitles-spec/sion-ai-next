import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sion-blue flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">SION AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#fitur" className="hover:text-sion-blue transition">Fitur</a>
            <a href="#arsitektur" className="hover:text-sion-blue transition">Arsitektur</a>
            <Link href="/chat" className="hover:text-sion-blue transition">Chat</Link>
          </nav>
          <Link
            href="/chat"
            className="bg-sion-blue text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            Mulai Chat
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-sion-blue text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-sion-blue animate-pulse"></span>
          Modular AI Ecosystem
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-sion-navy mb-6 text-balance">
          Your Intelligence.<br />
          <span className="text-sion-blue">Your Ecosystem.</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          SION AI adalah platform AI modular yang menggabungkan chat, agents, plugins,
          konektor, personality, memory, dan creative studio dalam satu pengalaman terpadu.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/chat"
            className="bg-sion-blue text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
          >
            Coba Sekarang
          </Link>
          <a
            href="#fitur"
            className="px-6 py-3 rounded-xl font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 transition"
          >
            Lihat Fitur
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Fitur Utama</h2>
          <p className="text-slate-600 text-center mb-12 max-w-xl mx-auto">
            Dirancang modular dan extensible dari awal.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Chat Streaming", desc: "Respons real-time dengan multi-model router dan context memory." },
              { title: "Agent Studio", desc: "Buat dan jalankan AI agents dengan konfirmasi & tool calling." },
              { title: "Plugin System", desc: "Marketplace plugin + SDK untuk ekstensi custom." },
              { title: "Personality", desc: "Custom personality + memory isolation per user." },
              { title: "Connector Hub", desc: "Hubungkan API eksternal dengan proteksi SSRF." },
              { title: "Creative Studio", desc: "Image, Voice, Writing & Code generation terintegrasi." },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-sion-blue flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="font-medium">SION AI</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 SION AI. Built for the modular AI future.
          </p>
        </div>
      </footer>
    </div>
  );
}