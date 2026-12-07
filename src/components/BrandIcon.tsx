import {
  siGooglemaps,
  siInstagram,
  siWaze,
  siWhatsapp,
} from 'simple-icons';

export type BrandIconName = 'whatsapp' | 'instagram' | 'google-maps' | 'waze';

const BRAND_ICON_MAP = {
  whatsapp: siWhatsapp,
  instagram: siInstagram,
  'google-maps': siGooglemaps,
  waze: siWaze,
} as const;

interface BrandIconProps {
  name: BrandIconName;
  className?: string;
}

export function BrandIcon({ name, className = 'w-4 h-4' }: BrandIconProps) {
  const icon = BRAND_ICON_MAP[name];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
