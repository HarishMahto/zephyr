/**
 * HeatmapOverlay — Native Leaflet Canvas radial-gradient overlay for the India AQI map.
 *
 * Appends a zoom-animated `<canvas>` element into Leaflet's `overlayPane`
 * and redraws radial AQI gradients cleanly on map pan, zoom, and resize events.
 */
import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { alpha } from '@mui/material/styles';
import { getAQILevel } from '@/constants/aqi';
import type { HeatmapPoint } from '@/types';

interface HeatmapOverlayProps {
  /** AQI station data points to render as radial heat gradients. */
  points: HeatmapPoint[];
  /** Toggle visibility without tearing down map state. */
  visible: boolean;
}

/**
 * Leaflet canvas layer drawing colour-coded radial AQI intensity gradients.
 */
const HeatmapOverlay: React.FC<HeatmapOverlayProps> = ({ points, visible }) => {
  const map = useMap();

  useEffect(() => {
    if (!visible || points.length === 0) return undefined;

    const pane = map.getPanes?.().overlayPane;
    if (!pane) return undefined;

    const canvas = L.DomUtil.create('canvas', 'leaflet-zoom-animated') as HTMLCanvasElement;
    canvas.style.pointerEvents = 'none';
    pane.appendChild(canvas);

    const draw = () => {
      const size = map.getSize();
      canvas.width = size.x;
      canvas.height = size.y;
      const topLeft = map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(canvas, topLeft);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, size.x, size.y);

      const zoom = map.getZoom();
      const radius = Math.max(32, Math.min(90, zoom * 10));

      points.forEach((p) => {
        const pt = map.latLngToContainerPoint([p.lat, p.lon]);
        const lvl = getAQILevel(p.aqi);
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radius);
        grad.addColorStop(0, alpha(lvl.color, 0.58));
        grad.addColorStop(0.5, alpha(lvl.color, 0.25));
        grad.addColorStop(1, alpha(lvl.color, 0));

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    draw();
    map.invalidateSize?.();
    const timer = setTimeout(() => {
      map.invalidateSize?.();
      draw();
    }, 300);
    map.on('moveend zoomend resize', draw);

    return () => {
      clearTimeout(timer);
      map.off('moveend zoomend resize', draw);
      if (canvas.parentNode === pane) {
        pane.removeChild(canvas);
      }
    };
  }, [map, points, visible]);

  return null;
};

export default HeatmapOverlay;
