// Shown while the site loads: a ring with a red dot in the middle of a black screen, then the
// picture switches on like an old television. It lasts at least 1.1 s and never more than 5 s.
// The script runs before React does, so the loader reacts to the real loading of the page.
const script = `(function(){var t=document.currentScript.previousElementSibling,s=Date.now(),d=0;
function go(){if(d)return;d=1;setTimeout(function(){t.setAttribute("data-on","")},Math.max(0,1100-(Date.now()-s)))}
if(document.readyState==="complete")go();else{addEventListener("load",go);setTimeout(go,3900)}})()`;

export default function TvIntro() {
  return (
    <>
      <div className="tv" aria-hidden="true" suppressHydrationWarning>
        <svg className="tv-load" viewBox="0 0 100 100">
          <circle className="tv-track" cx="50" cy="50" r="46" />
          <circle className="tv-arc" cx="50" cy="50" r="46" pathLength="100" />
          <circle className="tv-dot" cx="50" cy="50" r="9" />
        </svg>
        <div className="tv-screen" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
