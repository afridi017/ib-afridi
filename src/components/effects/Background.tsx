/** Fixed ambient backdrop: fine grid plus two slow, blurred aurora fields (transform-only motion). */
export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0" />
      <div
        className="aurora animate-drift-a -left-[10vw] top-[-10vh] h-[55vh] w-[55vw]"
        style={{ background: "radial-gradient(circle, var(--aurora-1), transparent 70%)" }}
      />
      <div
        className="aurora animate-drift-b right-[-12vw] top-[25vh] h-[60vh] w-[50vw]"
        style={{ background: "radial-gradient(circle, var(--aurora-2), transparent 70%)" }}
      />
      <div
        className="aurora bottom-[-20vh] left-[25vw] h-[45vh] w-[45vw]"
        style={{ background: "radial-gradient(circle, var(--aurora-3), transparent 70%)" }}
      />
    </div>
  );
}
