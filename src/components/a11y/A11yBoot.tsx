import { bootScript } from "./settings";

// Server component: restores saved accessibility settings before paint, plus a skip link.
export default function A11yBoot() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      <a href="#main" className="a11y-skip">Skip to main content</a>
    </>
  );
}
