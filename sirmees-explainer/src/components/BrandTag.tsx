import React from 'react';
import {BRAND, C} from '../brand';
import {LAYOUT} from '../timing';
import {LogoMark} from './Logo';

export const BrandTag: React.FC = () => (
  <div
    data-safe
    data-fit
    style={{
      position: 'absolute',
      left: 64,
      top: LAYOUT.tagTop,
      height: 52,
      padding: '0 22px 0 9px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      borderRadius: 26,
      background: 'rgba(255,255,255,0.9)',
      boxShadow: '0 4px 16px rgba(20,33,61,0.10)',
      fontFamily: BRAND.fonts.heading,
      fontWeight: 700,
      fontSize: 27,
      color: C.ink,
      whiteSpace: 'nowrap',
    }}
  >
    <LogoMark size={34} />
    {BRAND.tag}
  </div>
);
