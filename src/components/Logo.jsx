// Own logo mark: a W drawn as one lime stroke inside a dark rounded tile with a thin lime frame, inline SVG.
export function LogoMark({ size = 34 }) {
  return (
    <svg className="wz-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="45" height="45" rx="10" fill="#111317" stroke="#B8E62E" strokeWidth="3" />
      <path d="M10 15l6.5 18L24 20l7.5 13L38 15" fill="none" stroke="#B8E62E" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="wz-logo">
      <LogoMark />
      <span className="wz-logo-word">Wizz<span>TV</span></span>
    </span>
  );
}
