import { useEffect, useRef } from "react";

// Next.js keeps the page you just left mounted but hidden, so going back is instant. A film left
// playing there would carry on in the background. Effects are cleaned up when a page is hidden, so this runs then.
export function useOnLeave(stop: () => void) {
  const latest = useRef(stop);
  useEffect(() => { latest.current = stop; });
  useEffect(() => () => latest.current(), []);
}
