import React from 'react';

interface KaheLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const KaheLogo: React.FC<KaheLogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = false
}) => {
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24'
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className={`relative ${dimensions} shrink-0 flex items-center justify-center rounded-xl bg-white p-1 border border-slate-200/80 dark:border-[#2A2D35] shadow-sm`}>
        <svg
          viewBox="0 0 300 290"
          className="w-full h-full object-contain"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <path id="kaheArc" d="M 32,158 A 118,118 0 0,1 268,158" />
          </defs>

          {/* Curved Header Text */}
          <text font-family="sans-serif" font-weight="900" font-size="14" fill="#006A38" letter-spacing="0.8">
            <textPath href="#kaheArc" startOffset="50%" text-anchor="middle">
              KARPAGAM ACADEMY OF HIGHER EDUCATION
            </textPath>
          </text>

          {/* Green Semicircle */}
          <path d="M 38,158 A 112,112 0 0,1 262,158 Z" fill="#006A38" />

          {/* White Sunburst Rays */}
          <polygon points="150,155 42,150 150,153" fill="#FFFFFF" />
          <polygon points="150,155 58,105 150,150" fill="#FFFFFF" />
          <polygon points="150,155 88,68 150,148" fill="#FFFFFF" />
          <polygon points="150,155 120,48 150,148" fill="#FFFFFF" />
          <polygon points="150,155 150,38 150,150" fill="#FFFFFF" />
          <polygon points="150,155 180,48 150,148" fill="#FFFFFF" />
          <polygon points="150,155 212,68 150,148" fill="#FFFFFF" />
          <polygon points="150,155 242,105 150,150" fill="#FFFFFF" />
          <polygon points="150,155 258,150 150,153" fill="#FFFFFF" />

          {/* Book / Leaf curves */}
          <path d="M 150,195 C 95,160 35,145 5,135 C 35,178 95,202 150,195 Z" fill="#3D3D3D" />
          <path d="M 150,195 C 205,160 265,145 295,135 C 265,178 205,202 150,195 Z" fill="#3D3D3D" />
          <path d="M 150,205 C 105,182 45,170 20,165 C 45,195 105,212 150,205 Z" fill="#5A5A5A" />
          <path d="M 150,205 C 195,182 255,170 280,165 C 255,195 195,212 150,205 Z" fill="#5A5A5A" />

          {showSubtitle && (
            <>
              <text x="150" y="235" font-family="sans-serif" font-weight="700" font-size="13" fill="#111827" text-anchor="middle">
                Enable | Enlighten | Enrich
              </text>
              <text x="150" y="258" font-family="sans-serif" font-weight="600" font-size="12" fill="#374151" text-anchor="middle">
                (Deemed to be University)
              </text>
              <text x="150" y="278" font-family="sans-serif" font-weight="500" font-size="9.5" fill="#6B7280" text-anchor="middle">
                (Under Section 3 of UGC Act 1956)
              </text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
};
