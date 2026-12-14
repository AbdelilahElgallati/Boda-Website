import React from 'react';
import { cn } from '@/lib/utils';

interface EssaouiraMapProps {
  variant?: 'compact' | 'large';
  className?: string;
}

export function EssaouiraMap({ variant = 'compact', className }: EssaouiraMapProps) {
  const isLarge = variant === 'large';

  return (
    <svg
      viewBox={isLarge ? '0 0 640 320' : '0 0 520 220'}
      className={cn(
        'w-full rounded-lg border-2 border-navy bg-lavender-soft',
        isLarge ? 'h-52 md:h-80' : 'h-48',
        className
      )}
      aria-label="Carte stylisée de BODA à Essaouira, 29 Avenue de l'Istiqlal"
      role="img"
    >
      {isLarge ? (
        <>
          {/* Atlantic Ocean */}
          <path
            d="M0 0 H185 C205 90 165 210 195 320 H0 Z"
            fill="#43C6DB"
            stroke="#162B44"
            strokeWidth="2.5"
          />
          <path
            d="M35 80 Q65 65 95 80 T155 80"
            stroke="#162B44"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M25 170 Q55 155 85 170 T145 170"
            stroke="#162B44"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M40 250 Q70 235 100 250 T160 250"
            stroke="#162B44"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Medina Streets */}
          <path
            d="M220 75 L600 75 M210 165 L610 165 M220 250 L600 250 M290 25 L290 300 M440 25 L440 300"
            stroke="#162B44"
            strokeWidth="2"
            strokeDasharray="7 7"
            opacity="0.4"
          />
          {/* Avenue de l'Istiqlal */}
          <path d="M205 165 L615 165" stroke="#162B44" strokeWidth="10" strokeLinecap="round" />
          <path d="M205 165 L615 165" stroke="#F5CE75" strokeWidth="5" strokeLinecap="round" />
          <text
            x="465"
            y="150"
            fontFamily="var(--font-jakarta), Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="13"
            fill="#162B44"
          >
            Av. de l&apos;Istiqlal
          </text>
          {/* BODA Pin */}
          <g transform="translate(365, 118)">
            <rect
              x="-58"
              y="-32"
              width="116"
              height="44"
              rx="22"
              fill="#E9BFE0"
              stroke="#162B44"
              strokeWidth="2.5"
            />
            <text
              x="0"
              y="-4"
              textAnchor="middle"
              fontFamily="var(--font-bricolage), Bricolage Grotesque, sans-serif"
              fontWeight="800"
              fontSize="16"
              fill="#162B44"
            >
              BODA بوظة
            </text>
            <circle cx="0" cy="47" r="10" fill="#43C6DB" stroke="#162B44" strokeWidth="2.5" />
          </g>
        </>
      ) : (
        <>
          {/* Atlantic Ocean Strip */}
          <path
            d="M0 0 H145 C165 60 130 140 155 220 H0 Z"
            fill="#43C6DB"
            stroke="#162B44"
            strokeWidth="2"
          />
          <path
            d="M25 60 Q50 48 75 60 T125 60"
            stroke="#162B44"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M20 140 Q45 128 70 140 T120 140"
            stroke="#162B44"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          {/* Medina Streets */}
          <path
            d="M180 55 L480 55 M170 115 L490 115 M230 20 L230 200 M360 20 L360 200"
            stroke="#162B44"
            strokeWidth="2"
            strokeDasharray="6 6"
            opacity="0.45"
          />
          {/* Avenue de l'Istiqlal Highlight */}
          <path d="M165 115 L485 115" stroke="#162B44" strokeWidth="6" strokeLinecap="round" />
          <path d="M165 115 L485 115" stroke="#F5CE75" strokeWidth="3" strokeLinecap="round" />
          {/* BODA Pin */}
          <g transform="translate(310, 82)">
            <rect
              x="-46"
              y="-26"
              width="92"
              height="36"
              rx="18"
              fill="#E9BFE0"
              stroke="#162B44"
              strokeWidth="2.5"
            />
            <text
              x="0"
              y="-3"
              textAnchor="middle"
              fontFamily="var(--font-bricolage), Bricolage Grotesque, sans-serif"
              fontWeight="800"
              fontSize="14"
              fill="#162B44"
            >
              BODA بوظة
            </text>
            <circle cx="0" cy="33" r="8" fill="#43C6DB" stroke="#162B44" strokeWidth="2.5" />
          </g>
        </>
      )}
    </svg>
  );
}
