import React from 'react';
import {
  Blocks,
  Braces,
  Cpu,
  Crosshair,
  Database,
  Flame,
  Gamepad2,
  GitBranch,
  Layers,
  LayoutGrid,
  MapPin,
  Palette,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';

export type TechIconKey =
  | 'unity'
  | 'unreal'
  | 'csharp'
  | 'cpp'
  | 'ai'
  | 'animation'
  | 'kotlin'
  | 'android'
  | 'web'
  | 'php'
  | 'api'
  | 'firebase'
  | 'database'
  | 'maps'
  | 'architecture'
  | 'figma'
  | 'hud'
  | 'wireframe'
  | 'visual';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'unity':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-white`} aria-hidden="true">
          <path d="M10.4 17.8 5.2 14.8l1.6-2.8-1.6-2.8 5.2-3 1.6 2.8 3.2-.01 2.6-4.5-6.2-3.6L2.2 6.3v11.4l9.4 5.4 6.2-3.6-2.6-4.5-3.2-.01-1.6 2.81zm11.4-11.5L19.1 7.9l-2.6 4.5 2.6 4.5 2.7 1.6V6.3z" />
        </svg>
      );
    case 'unreal':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-[#8AB8FF]`} aria-hidden="true">
          <path d="M12 1.75A10.25 10.25 0 1 0 22.25 12 10.26 10.26 0 0 0 12 1.75Zm0 18.8A8.55 8.55 0 1 1 20.55 12 8.56 8.56 0 0 1 12 20.55Zm3.8-12.9c-.74.5-1.18 1.24-1.18 2.35v4.92c0 .54-.27.86-.71.86-.35 0-.64-.2-.81-.46V8.53c0-.88.36-1.49.94-1.88a4.7 4.7 0 0 0-2.82 2.21c.35-.14.69.08.69.62v5.36a1.94 1.94 0 0 1-1.17.46c-.53 0-.82-.32-.82-.95V9.25c0-.66-.34-1.08-.91-1.08a2.1 2.1 0 0 0-1.58.95c.49-.16.86.11.86.71v4.78c0 1.46.91 2.41 2.26 2.41a2.7 2.7 0 0 0 1.98-.88l.91.81 2.54-1.92-.14-.32c-.35.22-.64.11-.64-.35V9.7c0-.95.24-1.56.8-2.05Z" />
        </svg>
      );
    case 'csharp':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#A879FF]`} fill="none" aria-hidden="true">
          <path
            d="M12 2.2 20.4 7v10L12 21.8 3.6 17V7L12 2.2Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="currentColor"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            C#
          </text>
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#5E9BFF]`} fill="none" aria-hidden="true">
          <path
            d="M12 2.2 20.4 7v10L12 21.8 3.6 17V7L12 2.2Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fill="currentColor"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="monospace"
          >
            C++
          </text>
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="kotlinGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7F52FF" />
              <stop offset="55%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path d="M3 3h18l-9 9 9 9H3V3z" fill="url(#kotlinGrad)" />
        </svg>
      );
    case 'android':
      return <Smartphone className={`${className} text-[#3DDC84]`} />;
    case 'web':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#F7DF1E" />
          <text
            x="14.5"
            y="17.5"
            textAnchor="middle"
            fill="#030407"
            fontSize="10"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'php':
      return <Server className={`${className} text-[#8892BF]`} />;
    case 'api':
      return <Braces className={`${className} text-[#D4FF24]`} />;
    case 'firebase':
      return <Flame className={`${className} text-[#FFCA28]`} />;
    case 'database':
      return <Database className={`${className} text-[#4B8BFF]`} />;
    case 'maps':
      return <MapPin className={`${className} text-[#34A853]`} />;
    case 'architecture':
      return <Blocks className={`${className} text-[#D4FF24]`} />;
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" fill="#FF7262" />
          <path d="M12 11.75A3.25 3.25 0 1 1 15.25 15 3.25 3.25 0 0 1 12 11.75Z" fill="#1ABCFE" />
          <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#A259FF" />
          <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" fill="#0ACF83" />
        </svg>
      );
    case 'hud':
      return <Gamepad2 className={`${className} text-[#D4FF24]`} />;
    case 'wireframe':
      return <LayoutGrid className={`${className} text-[#5E9BFF]`} />;
    case 'visual':
      return <Palette className={`${className} text-[#D4FF24]`} />;
    case 'ai':
      return <Crosshair className={`${className} text-[#D4FF24]`} />;
    case 'animation':
      return <Sparkles className={`${className} text-[#5E9BFF]`} />;
    default:
      return <Cpu className={`${className} text-[#D4FF24]`} />;
  }
};

export const TECH_STACK_CHIPS: { label: string; icon: TechIconKey }[] = [
  { label: 'Unity 3D/2D', icon: 'unity' },
  { label: 'Unreal Engine', icon: 'unreal' },
  { label: 'C#', icon: 'csharp' },
  { label: 'C++', icon: 'cpp' },
  { label: 'Enemy AI', icon: 'ai' },
  { label: 'Raycasting', icon: 'hud' },
  { label: 'Kotlin', icon: 'kotlin' },
  { label: 'Android Studio', icon: 'android' },
  { label: 'Firebase', icon: 'firebase' },
  { label: 'REST API', icon: 'api' },
  { label: 'Figma', icon: 'figma' },
  { label: 'HTML/CSS/JS', icon: 'web' },
  { label: 'PHP & MySQL', icon: 'php' },
];

export { GitBranch, Layers };
