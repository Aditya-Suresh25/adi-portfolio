type ArtworkVariant = "inventory" | "stream" | "store" | "resume" | "mind" | "script" | "blog" | "generic";

const variants: Record<string, ArtworkVariant> = {
  stocksage: "inventory",
  "stock sage": "inventory",
  "streamcarnia-desktop": "stream",
  "streamcarina desktop": "stream",
  "aurella-store": "store",
  "aurella store": "store",
  "resumegenius-ai": "resume",
  "resume genius ai": "resume",
  "mindease-next-app": "mind",
  "mindease next app": "mind",
  "vid-scripter-ai": "script",
  blogstack: "blog",
};

const palette: Record<ArtworkVariant, { paper: string; ink: string; accent: string; soft: string; label: string }> = {
  inventory: { paper: "#e8eadd", ink: "#354b3e", accent: "#768b62", soft: "#c6d0b5", label: "INVENTORY" },
  stream: { paper: "#e3e9e8", ink: "#293e48", accent: "#60919b", soft: "#a9c5c5", label: "PLAYBACK" },
  store: { paper: "#f1e5dc", ink: "#624a43", accent: "#bd8173", soft: "#e4c5b5", label: "STUDIO" },
  resume: { paper: "#ede7f1", ink: "#493e58", accent: "#8c729f", soft: "#cbbbd8", label: "PROFILE" },
  mind: { paper: "#e2ece9", ink: "#365851", accent: "#6b9d8f", soft: "#b1d0c3", label: "MINDEASE" },
  script: { paper: "#f1e6dc", ink: "#66473e", accent: "#cf8266", soft: "#e8c1ac", label: "SCRIPT" },
  blog: { paper: "#e5e9ef", ink: "#3c4d68", accent: "#7189aa", soft: "#bac9dd", label: "BLOGSTACK" },
  generic: { paper: "#eceae5", ink: "#4e4a43", accent: "#948778", soft: "#d7d0c5", label: "PROJECT" },
};

function ArtworkMotif({ variant, ink, accent, soft }: { variant: ArtworkVariant; ink: string; accent: string; soft: string }) {
  if (variant === "inventory") return <>
    <path d="M218 263h208M240 259v-97h164v97M240 199h164M240 228h164" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <rect x="257" y="172" width="34" height="24" rx="5" fill={soft} /><rect x="306" y="172" width="36" height="24" rx="5" fill={accent} /><rect x="357" y="172" width="30" height="24" rx="5" fill={soft} />
    <path d="M317 133c12-21 37-26 51-20-2 25-18 42-42 41m8 0 24-27" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="420" cy="133" r="26" fill={soft} /><path d="M420 118v30m-11-11 11 11 11-11" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </>;
  if (variant === "stream") return <>
    <rect x="196" y="112" width="250" height="162" rx="17" fill="#f8f7f2" stroke={ink} strokeWidth="5" />
    <path d="M197 148h248" stroke={ink} strokeWidth="4" /><circle cx="217" cy="130" r="5" fill={accent} /><circle cx="235" cy="130" r="5" fill={soft} />
    <rect x="218" y="167" width="205" height="85" rx="9" fill={soft} />
    <path d="m305 188 0 44 38-22z" fill={ink} />
    <path d="M226 286h198m-154-13v13m109-13v13" stroke={ink} strokeWidth="5" strokeLinecap="round" />
  </>;
  if (variant === "store") return <>
    <path d="M228 155h190l-16 130H244z" fill="#f8f3ed" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M275 158v-18a48 48 0 0 1 96 0v18" fill="none" stroke={ink} strokeWidth="6" />
    <path d="M322 185c-22 22-20 50 1 66 23-16 26-44-1-66Zm0 60v34" fill={soft} stroke={accent} strokeWidth="4" strokeLinejoin="round" />
    <path d="M372 177v38m-19-19h38" stroke={accent} strokeWidth="4" strokeLinecap="round" />
  </>;
  if (variant === "resume") return <>
    <path d="M250 94h133l48 48v171H250z" fill="#faf8fb" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M383 94v50h48" fill={soft} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="289" cy="174" r="20" fill={soft} /><path d="M271 211c7-18 29-18 37 0" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />
    <path d="M326 166h61m-61 17h42m-98 49h115m-115 17h100m-100 17h71" stroke={ink} strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
    <path d="m410 184 8 16 17 2-13 11 4 17-16-9-15 9 3-17-13-11 17-2z" fill={accent} />
  </>;
  if (variant === "mind") return <>
    <path d="M321 105c-54 0-94 41-94 94 0 31 14 53 35 71v25h118v-25c21-18 35-40 35-71 0-53-40-94-94-94Z" fill="#f5f8f5" stroke={ink} strokeWidth="5" />
    <path d="M321 127v117m0-85c-25-22-51-5-48 20 2 16 19 20 27 32m21-42c25-22 51-5 48 20-2 16-19 20-27 32m-21 17c-10 13-8 25 0 34m0-34c10 13 8 25 0 34" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />
    <path d="M294 295h54m-48 15h42" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M219 155c-17-9-26-2-30 13 18 2 28-3 30-13Zm204 87c18-8 27 0 30 15-18 1-28-4-30-15Z" fill={soft} />
  </>;
  if (variant === "script") return <>
    <rect x="203" y="111" width="243" height="174" rx="18" fill="#fbf7f2" stroke={ink} strokeWidth="5" />
    <path d="M203 151h243" stroke={ink} strokeWidth="4" /><circle cx="224" cy="132" r="5" fill={accent} /><circle cx="241" cy="132" r="5" fill={soft} />
    <path d="m242 180 20 17-20 17m48-34-20 34m44-31h65m-65 26h45" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M255 244h152" stroke={soft} strokeWidth="9" strokeLinecap="round" />
    <path d="m409 91 8 17 19 2-14 12 4 19-17-10-16 10 3-19-14-12 19-2z" fill={accent} />
  </>;
  if (variant === "blog") return <>
    <path d="m222 147 128-38 93 49-128 39z" fill={soft} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="m222 147 0 99 93 49v-98z" fill="#f6f7fa" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="m315 197 128-39v99l-128 38z" fill="#d7dfeb" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="m247 175 47 24m-47-5 47 24m50 1 96-29m-96 50 96-29" stroke={accent} strokeWidth="5" strokeLinecap="round" />
    <path d="m270 127 81-24 34 17-81 24z" fill="#f6f7fa" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
  </>;
  return <>
    <rect x="230" y="107" width="181" height="145" rx="18" fill="#f8f7f2" stroke={ink} strokeWidth="5" />
    <rect x="270" y="133" width="183" height="145" rx="18" fill={soft} stroke={ink} strokeWidth="5" />
    <path d="M304 181h99m-99 21h70m-70 21h86" stroke={accent} strokeWidth="6" strokeLinecap="round" />
    <circle cx="234" cy="270" r="18" fill={accent} /><circle cx="435" cy="105" r="14" fill={soft} />
  </>;
}

export function ProjectArtwork({ name }: { name: string }) {
  const variant = variants[name.toLowerCase()] ?? "generic";
  const colors = palette[variant];
  return (
    <svg className="project-art" viewBox="0 0 640 360" role="img" aria-label={`Illustrated cover for ${name}`}>
      <rect width="640" height="360" rx="1" fill={colors.paper} />
      <circle cx="109" cy="85" r="72" fill={colors.soft} opacity=".52" />
      <circle cx="540" cy="282" r="102" fill={colors.soft} opacity=".36" />
      <path d="M40 314h560" stroke={colors.ink} strokeOpacity=".12" strokeWidth="2" />
      <text x="42" y="48" fill={colors.ink} fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700" letterSpacing="3">{colors.label}</text>
      <ArtworkMotif variant={variant} ink={colors.ink} accent={colors.accent} soft={colors.soft} />
      <path d="M564 50h31m-15-15v31" stroke={colors.accent} strokeWidth="3" strokeLinecap="round" opacity=".72" />
    </svg>
  );
}
