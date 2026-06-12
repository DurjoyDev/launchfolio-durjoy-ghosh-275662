"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#ec4899" }}>My Story</span>
          <h2 className="text-4xl font-bold" style={{color:"var(--color-heading)"}}>About Durjoy</h2>
        </div>
        <div className="relative pl-8 border-l-2" style={{ borderColor: "#ec489940" }}>
          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full" style={{ background: "#ec4899" }} />
          <div className="pb-8">
            <h3 className="text-xl font-bold mb-4" style={{color:"var(--color-heading)"}}>Introduction</h3>
            <p className="text-lg leading-relaxed" style={{color:"var(--color-body)"}}>I am a passionate photographer dedicated to capturing authentic moments, genuine emotions, and meaningful stories through my lens. With a keen eye for detail and a creative approach to every project, I strive to create timeless images that preserve memories and reflect the unique personality of every subject. From portraits and lifestyle photography to events and creative shoots, my goal is to transform fleeting moments into lasting visual narratives. I believe that every photograph has a story to tell, and I am committed to delivering images that inspire, connect, and leave a lasting impression. Through a blend of artistic vision, technical expertise, and a deep appreciation for human connection, I aim to create photographs that are both beautiful and meaningful.</p>
          </div>
        </div>
      </div>
    </section>
  );
}