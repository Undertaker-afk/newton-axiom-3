"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ArrowLeftRight, MoveRight, BookOpen, FlaskConical, Users, Info } from "lucide-react";

export default function NewtonAxiomPage() {
  const [force, setForce] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [bodies, setBodies] = useState({ bodyA: -40, bodyB: 40 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSimulating && force !== 0) {
      const interval = setInterval(() => {
        setBodies((prev) => {
          const movement = force / 40;
          // Abstoßung (positive Kraft) oder Anziehung (negative Kraft)
          const newA = prev.bodyA - movement;
          const newB = prev.bodyB + movement;

          // Kollisionsabfrage oder Ausbrechen verhindern
          if (newB - newA < 20 && movement < 0) return prev;

          return {
            bodyA: Math.max(Math.min(newA, 0), -300),
            bodyB: Math.min(Math.max(newB, 0), 300),
          };
        });
      }, 16);
      return () => clearInterval(interval);
    }
  }, [isSimulating, force]);

  const resetSimulation = () => {
    setIsSimulating(false);
    setBodies({ bodyA: -40, bodyB: 40 });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#050505] text-[#e0e0e0] font-sans selection:bg-accent-main-bg selection:text-accent-main-highlight">
      {/* Axiom Corners - Decorative */}
      <div className="fixed top-4 left-4 text-[10px] font-mono opacity-20 z-0 pointer-events-none uppercase tracking-widest leading-none">
        Newton III<br />Actio
      </div>
      <div className="fixed top-4 right-4 text-[10px] font-mono opacity-20 z-0 pointer-events-none uppercase tracking-widest text-right leading-none">
        Newton III<br />Reactio
      </div>
      <div className="fixed bottom-4 left-4 text-[10px] font-mono opacity-20 z-0 pointer-events-none uppercase tracking-widest leading-none">
        F1 = -F2
      </div>
      <div className="fixed bottom-4 right-4 text-[10px] font-mono opacity-20 z-0 pointer-events-none uppercase tracking-widest text-right leading-none">
        Mechanik<br />2026
      </div>

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <header className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-accent-main-highlight" />
            <span className="text-label-highlight tracking-[0.2em] text-accent-main-highlight uppercase">Physik Protokoll</span>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tighter leading-[0.9] text-white mb-12">
            DAS DRITTE <br />
            <span className="text-accent-main-highlight">AXIOM.</span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
            <div className="text-headline-small font-light leading-relaxed text-fg-secondary">
              Das Wechselwirkungsprinzip besagt, dass Kräfte nie isoliert auftreten.
              Jede Aktion erzeugt eine unmittelbare Gegenwirkung.
            </div>
            <div className="font-mono text-4xl md:text-6xl tracking-tighter text-white border-l border-stroke pl-8 py-2">
              F₁ = -F₂
            </div>
          </div>
        </header>

        <div className="space-y-32">
          {/* Simulation Section - Minimalist */}
          <section id="simulation" className="space-y-8">
            <div className="flex items-end justify-between border-b border-stroke pb-4">
              <h2 className="text-label-highlight tracking-widest uppercase opacity-50">01 / Simulation</h2>
              <span className="text-[10px] font-mono opacity-30">VIRTUAL ENVIRONMENT [STABLE]</span>
            </div>

            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-sm p-4 md:p-12 relative overflow-hidden group w-full lg:w-[150%] lg:-ml-[25%]">
              {/* Grid Background */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

              <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px]">
                <div className="flex items-center gap-0 relative" ref={containerRef}>
                  {/* Body A */}
                  <motion.div
                    animate={{ x: bodies.bodyA }}
                    className="w-32 h-32 bg-transparent border border-white/20 flex flex-col items-center justify-center relative z-20"
                  >
                    <span className="text-xs font-mono opacity-50 absolute top-2 left-2">KÖRPER_A</span>
                    <span className="text-xl font-light -translate-y-8">AKTION</span>

                    {/* Kraftvektor F2 an Körper A */}
                    <AnimatePresence>
                      {isSimulating && force !== 0 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-none z-30"
                        >
                          {/* Arrow Shaft */}
                          <motion.div
                            animate={{
                              width: (Math.abs(force) / 80) * 150 + 20,
                              rotate: force > 0 ? 180 : 0
                            }}
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-accent-error-highlight origin-left"
                          >
                            {/* Arrow Head */}
                            <div
                              className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-accent-error-highlight rotate-45"
                              style={{ marginRight: '-1px' }}
                            />
                          </motion.div>
                          {/* Label */}
                          <motion.div
                            animate={{ x: force > 0 ? -60 : 60 }}
                            className="absolute top-4 -translate-x-1/2 whitespace-nowrap"
                          >
                            <span className="text-[10px] font-mono text-accent-error-highlight bg-[#0a0a0a]/80 px-1.5 py-0.5 border border-[#1a1a1a] rounded">F₂</span>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Body B */}
                  <motion.div
                    animate={{ x: bodies.bodyB }}
                    className="w-32 h-32 bg-accent-main-highlight/5 border border-accent-main-highlight/40 flex flex-col items-center justify-center relative z-20"
                  >
                    <span className="text-xs font-mono opacity-50 absolute top-2 right-2">KÖRPER_B</span>
                    <span className="text-xl font-light text-accent-main-highlight -translate-y-8">REAKTION</span>

                    {/* Kraftvektor F1 an Körper B */}
                    <AnimatePresence>
                      {isSimulating && force !== 0 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-none z-30"
                        >
                          {/* Arrow Shaft */}
                          <motion.div
                            animate={{
                              width: (Math.abs(force) / 80) * 150 + 20,
                              rotate: force > 0 ? 0 : 180
                            }}
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-accent-main-highlight origin-left"
                          >
                            {/* Arrow Head */}
                            <div
                              className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-accent-main-highlight rotate-45"
                              style={{ marginRight: '-1px' }}
                            />
                          </motion.div>
                          {/* Label */}
                          <motion.div
                            animate={{ x: force > 0 ? 60 : -60 }}
                            className="absolute top-4 -translate-x-1/2 whitespace-nowrap"
                          >
                            <span className="text-[10px] font-mono text-accent-main-highlight bg-[#0a0a0a]/80 px-1.5 py-0.5 border border-[#1a1a1a] rounded">F₁</span>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>

                <div className="mt-24 w-full max-w-md space-y-12">
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-mono uppercase tracking-widest opacity-40">Impuls_Stärke</span>
                      <span className="text-xl font-light italic text-accent-main-highlight">{force}N</span>
                    </div>
                    <Slider
                      value={[force]}
                      onValueChange={(v: number | readonly number[]) => {
                        if (Array.isArray(v)) setForce(v[0]);
                        else if (typeof v === "number") setForce(v);
                      }}
                      min={-80}
                      max={80}
                      disabled={isSimulating}
                      className="py-4"
                    />
                  </div>

                  <div className="flex gap-4">
                    {!isSimulating ? (
                      <Button
                        onClick={() => setIsSimulating(true)}
                        className="flex-1 bg-white text-black hover:bg-zinc-200 rounded-none h-14 uppercase tracking-[0.2em] text-[10px] font-bold"
                      >
                        Experiment Starten
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        onClick={resetSimulation}
                        className="flex-1 border-white/20 text-white rounded-none h-14 uppercase tracking-[0.2em] text-[10px]"
                      >
                        Reset_System
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Explanation Section - Editorial Style */}
          <section id="content" className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="text-label-highlight tracking-widest uppercase opacity-50 sticky top-12">02 / Definition</h2>
            </div>
            <div className="md:col-span-8 space-y-16">
              <div className="space-y-8">
                <p className="text-2xl font-light leading-relaxed">
                  Übt ein Körper A eine Kraft auf einen Körper B aus, so wirkt zeitgleich eine <span className="text-white border-b border-white/20">identische aber entgegengesetzte</span> Kraft von B auf A.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-8">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-accent-main-highlight">Zwei Körper</h3>
                    <p className="text-sm leading-relaxed opacity-60">
                      Wichtig: Die Kräfte heben sich nicht auf, da sie auf unterschiedliche Körper wirken. Eine Resultierende Kraft von Null entstünde nur bei Einwirkung auf dasselbe Objekt.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-accent-main-highlight">Beispiel</h3>
                    <p className="text-sm leading-relaxed opacity-60">
                      Beim Laufen drückt der Fuß gegen den Boden. Das Fundament reagiert mit derselben Kraft in die Gegenrichtung – dies ermöglicht erst die Vorwärtsbewegung.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent-main-highlight">Im Alltag</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest">Schwimmen</h4>
                    <p className="text-sm leading-relaxed opacity-60">
                      Du drückst Wasser nach hinten, das Wasser drückt dich mit gleicher Kraft nach vorne.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest">Skateboard oder Rollstuhl</h4>
                    <p className="text-sm leading-relaxed opacity-60">
                      Wenn du dich von einer Wand abstößt, bewegst du dich weg – gleichzeitig wirkt auf die Wand die entgegengesetzte Kraft.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent-main-highlight">Selbst testen</h3>
                <div className="space-y-4 text-sm leading-relaxed opacity-60">
                  <p>
                    Stelle dich seitlich neben eine stabile Wand und drücke mit beiden Händen dagegen.
                    Du übst eine Kraft auf die Wand aus – die Wand übt sofort dieselbe Kraft zurück auf dich aus.
                  </p>
                  <p>
                    Auf glattem Boden (z. B. mit Socken) merkst du die Rückwirkung besonders gut:
                    Je stärker du gegen die Wand drückst, desto stärker wirst du nach hinten geschoben.
                  </p>
                </div>
              </div>

              {/* Credits / Footer info */}
              <div className="pt-16 border-t border-stroke grid grid-cols-2 sm:grid-cols-4 gap-8">
                {["Damian", "Elias", "Florian", "Tobi"].map((name) => (
                  <div key={name} className="space-y-1">
                    <div className="text-[10px] font-mono opacity-30 uppercase tracking-tighter text-label">Dokumentation</div>
                    <div className="text-sm font-medium">{name}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="px-6 py-12 border-t border-white/5 flex flex-col items-center gap-4">
        <div className="text-[10px] font-mono opacity-20 uppercase tracking-[0.5em]">Newton Axiom III / 2026</div>
      </footer>
    </div>
  );
}
