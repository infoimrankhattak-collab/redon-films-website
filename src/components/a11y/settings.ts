// Shared between the boot script (runs before paint) and the panel.
export const A11Y_KEY = "redon-a11y";

export type A11ySettings = {
  text: 0 | 1 | 2 | 3; // 100%, 115%, 130%, 150%
  contrast: boolean;
  gray: boolean;
  readable: boolean;
  spacing: boolean;
  links: boolean;
  motion: boolean;
  cursor: boolean;
  guide: boolean;
};

export const A11Y_DEFAULTS: A11ySettings = {
  text: 0, contrast: false, gray: false, readable: false, spacing: false,
  links: false, motion: false, cursor: false, guide: false,
};

export const TEXT_STEPS = ["100%", "115%", "130%", "150%"] as const;

// Inline script: applies saved classes to <html> before the page paints, so there is no flash.
export const bootScript = `(function(){try{var s=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"{}"),c=document.documentElement.classList;if(s.text>0)c.add("a11y-t"+s.text);["contrast","gray","readable","spacing","links","motion","cursor","guide"].forEach(function(k){if(s[k])c.add("a11y-"+k)});if(s.motion)document.addEventListener("DOMContentLoaded",function(){document.body.setAttribute("data-lenis-prevent","")})}catch(e){}})();`;
