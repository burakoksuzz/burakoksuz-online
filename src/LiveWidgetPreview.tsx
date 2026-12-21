import React from 'react';
import { renderLiveWidgetA } from './LiveWidgetDemosA';
import { renderLiveWidgetB } from './LiveWidgetDemosB';
import './live-widgets.css';

interface LiveWidgetPreviewProps {
  id: number;
  title: string;
  prefersReducedMotion: boolean;
}

export function LiveWidgetPreview({ id, title, prefersReducedMotion }: LiveWidgetPreviewProps) {
  if (id <= 18) {
    return <>{renderLiveWidgetA(id, title, prefersReducedMotion)}</>;
  }
  return <>{renderLiveWidgetB(id, title, prefersReducedMotion)}</>;
}
