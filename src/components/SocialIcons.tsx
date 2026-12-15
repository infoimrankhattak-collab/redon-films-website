import { site } from "@/content/site";

const paths: Record<string, React.ReactNode> = {
  Instagram: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></>),
  LinkedIn: (<><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17" /><circle cx="8" cy="7.3" r="0.6" fill="currentColor" /><path d="M12 17v-6.5" /><path d="M12 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6V17" /></>),
  YouTube: (<><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" /></>),
  Facebook: (<path d="M14.5 3.5h-2a3.5 3.5 0 0 0-3.5 3.5v2.5H6.8v3.3H9v7.7h3.3v-7.7h2.5l.6-3.3h-3.1V7.4c0-.5.4-.8.8-.8h1.4z" />),
  X: (<><path d="M4 4l16 16" /><path d="M20 4l-6.8 7.6" /><path d="M10.8 12.4L4 20" /></>),
};

export default function SocialIcons({ size = 16, button = 36, gap = 8 }: { size?: number; button?: number; gap?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap }}>
      {site.socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Redon Films on ${s.name}`}
          style={{ width: button, height: button, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #3a3a3e", borderRadius: "50%" }}>
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {paths[s.name]}
          </svg>
        </a>
      ))}
    </div>
  );
}
