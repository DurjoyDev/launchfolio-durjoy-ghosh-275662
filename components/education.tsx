"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
          <h2 className="text-4xl md:text-5xl font-bold" style={{color:"var(--color-heading)"}}>Education</h2>
          <div className="h-1 flex-1 max-w-md hidden md:block" style={{background:"var(--color-border)"}} />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
        <div key={0} className="p-8 border-l-4" style={{borderColor:"#ec4899", background:"var(--color-card-bg)"}}>
          <span className="text-xs font-bold uppercase tracking-widest mb-2 block" style={{color:"var(--color-text-muted)"}}>2022 — 2026</span>
          <h3 className="text-xl font-bold mb-2" style={{color:"var(--color-heading)"}}>B.Sc in Computer Science and Engineering</h3>
          <p className="mb-4" style={{ color: "#ec4899" }}>Jashore University of Science and Technology</p>
          <p className="text-sm leading-relaxed" style={{color:"var(--color-body)"}}>Lots off memories, lots of struggle here. I really miss my campus!</p>
        </div>
        </div>
      </div>
    </section>
  );
}