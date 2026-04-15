import { PERSONAL } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(0,255,65,0.08)] py-8 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <p className="font-orbitron font-bold text-text-secondary text-xs tracking-[4px] mb-2">
          {PERSONAL.name.toUpperCase()} {"  //  "} CYBER SECURITY SPECIALIST
        </p>
        <p className="font-mono text-[11px] text-text-dim tracking-wider">
          © {new Date().getFullYear()} {"  //  "} Built with intent. Secured by design.
        </p>
      </div>
    </footer>
  );
}
