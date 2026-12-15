import React, { useEffect, useRef, useState } from 'react';
import { Layers, MapPin, Maximize2, RotateCcw } from 'lucide-react';
import L from 'leaflet';
import { GeoLocation, TempUnit } from '../types';
import { formatTemp } from '../utils/weather';

interface WeatherMapProps {
  location: GeoLocation;
  currentTemp: number;
  tempUnit: TempUnit;
  isDarkMode: boolean;
  onSelectCoordinates?: (lat: number, lon: number) => void;
}

export const WeatherMap: React.FC<WeatherMapProps> = ({
  location,
  currentTemp,
  tempUnit,
  isDarkMode,
  onSelectCoordinates,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const radarLayerRef = useRef<L.TileLayer | null>(null);
  const [showRadar, setShowRadar] = useState(true);
  const [mapType, setMapType] = useState<'standard' | 'satellite' | 'dark'>('standard');

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [location.latitude, location.longitude],
        zoom: 9,
        zoomControl: true,
      });

      // Default base tile
      const baseTile = isDarkMode
        ? L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap &copy; CARTO',
          })
        : L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
          });

      baseTile.addTo(map);

      // Add real-time RainViewer radar tile overlay
      // RainViewer provides free public radar overlays
      fetch('https://api.rainviewer.com/public/weather-maps.json')
        .then((res) => res.json())
        .then((data) => {
          if (data?.radar?.past?.length) {
            const latestRadar = data.radar.past[data.radar.past.length - 1];
            const radarPath = latestRadar.path;
            const radar = L.tileLayer(`https://tilecache.rainviewer.com${radarPath}/256/{z}/{x}/{y}/2/1_1.png`, {
              opacity: 0.65,
              zIndex: 10,
            });
            radar.addTo(map);
            radarLayerRef.current = radar;
          }
        })
        .catch((err) => console.warn('Radar layer fetch error:', err));

      // Click to select new coordinate
      map.on('click', (e: L.LeafletMouseEvent) => {
        if (onSelectCoordinates) {
          onSelectCoordinates(e.latlng.lat, e.latlng.lng);
        }
      });

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    map.setView([location.latitude, location.longitude], 9);

    // Update or create custom marker with temperature badge
    if (markerRef.current) {
      markerRef.current.setLatLng([location.latitude, location.longitude]);
    } else {
      const customIcon = L.divIcon({
        className: 'custom-weather-pin',
        html: `
          <div style="transform: translate(-50%, -50%);" class="flex flex-col items-center">
            <div class="px-2.5 py-1 rounded-full bg-sky-500 text-white font-extrabold text-xs shadow-lg shadow-sky-500/50 flex items-center gap-1 border border-white whitespace-nowrap">
              <span>${location.name}</span>
              <span class="bg-white/20 px-1 rounded font-black">${formatTemp(currentTemp, tempUnit)}</span>
            </div>
            <div class="w-2.5 h-2.5 bg-sky-600 rotate-45 -mt-1.5 border-r border-b border-white"></div>
          </div>
        `,
        iconSize: [120, 40],
        iconAnchor: [60, 20],
      });

      const marker = L.marker([location.latitude, location.longitude], { icon: customIcon }).addTo(map);
      markerRef.current = marker;
    }

    setTimeout(() => {
      map.invalidateSize();
    }, 200);
  }, [location.latitude, location.longitude, location.name, currentTemp, tempUnit, isDarkMode]);

  // Toggle radar layer
  const toggleRadar = () => {
    if (!mapInstanceRef.current) return;
    if (radarLayerRef.current) {
      if (showRadar) {
        mapInstanceRef.current.removeLayer(radarLayerRef.current);
      } else {
        radarLayerRef.current.addTo(mapInstanceRef.current);
      }
    }
    setShowRadar(!showRadar);
  };

  // Recenter map
  const recenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([location.latitude, location.longitude], 9);
    }
  };

  return (
    <div
      id="weather-map-container"
      className="p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-sky-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
            Interactive Weather Radar Map
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleRadar}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
              showRadar
                ? 'bg-blue-500 text-white border-blue-500 shadow-sm shadow-blue-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {showRadar ? 'Radar Active' : 'Show Radar'}
          </button>

          <button
            onClick={recenter}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-sky-500 transition-all"
            title="Recenter on current location"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Map display */}
      <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/80 z-0">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Legend */}
        {showRadar && (
          <div className="absolute bottom-3 left-3 z-[1000] p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-300 pointer-events-none shadow-md">
            <span className="font-bold block mb-1">Precipitation Radar</span>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Light
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 ml-1.5"></span> Moderate
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 ml-1.5"></span> Heavy
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 z-[1000] px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 pointer-events-none shadow-sm">
          Click any location on map to view its weather
        </div>
      </div>
    </div>
  );
};
