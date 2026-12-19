import Image from "next/image";
import type { Person } from "@/content/site";

const initials = (name: string) => name.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");

function Card({ p, i, big }: { p: Person; i: number; big?: boolean }) {
  return (
    <li className={`tg-card${big ? " is-big" : ""}`} data-reveal data-delay={(i % 4) * 0.08}>
      <div className="tg-photo">
        {p.photo
          ? <Image src={p.photo} alt={p.name} fill sizes={big ? "(max-width: 900px) 50vw, 25vw" : "(max-width: 900px) 50vw, 20vw"} style={{ objectFit: "cover" }} />
          : <span className="tg-init display" aria-hidden="true">{initials(p.name)}</span>}
        <span className="tg-no label">{String(i + 1).padStart(2, "0")}</span>
        {big && <p className="tg-bio">{p.bio}</p>}
      </div>
      <div className="tg-meta">
        <span className="tg-name">{p.name}</span>
        <span className="tg-role">{p.role}</span>
      </div>
    </li>
  );
}

// Everyone gets the same card. Portraits are black and white; hovering one turns it Redon red.
export default function TeamGrid({ team }: { team: Person[] }) {
  return (
    <div className="tg">
      <ul className="tg-lead">{team.map((p, i) => <Card key={p.name} p={p} i={i} big />)}</ul>
    </div>
  );
}
