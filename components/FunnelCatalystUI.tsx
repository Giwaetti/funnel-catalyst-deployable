'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const CanvasComponent = dynamic(() => import('./FunnelCatalystUICanvas'), { ssr: false });

export default function FunnelCatalystUI() {
  return <CanvasComponent />;
}
