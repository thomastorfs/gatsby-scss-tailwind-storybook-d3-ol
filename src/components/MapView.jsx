import React, { useEffect, useRef, useState } from 'react';
import './MapView.scss';

// OpenLayers imports - using dynamic import pattern for SSR compatibility
let Map, View, TileLayer, VectorLayer, OSM, VectorSource, Feature, Point, Style, Circle, Fill, Stroke, fromLonLat;

// Only load OpenLayers on client side
if (typeof window !== 'undefined') {
  Map = require('ol/Map').default;
  View = require('ol/View').default;
  TileLayer = require('ol/layer/Tile').default;
  VectorLayer = require('ol/layer/Vector').default;
  OSM = require('ol/source/OSM').default;
  VectorSource = require('ol/source/Vector').default;
  Feature = require('ol/Feature').default;
  Point = require('ol/geom/Point').default;
  Style = require('ol/style/Style').default;
  Circle = require('ol/style/Circle').default;
  Fill = require('ol/style/Fill').default;
  Stroke = require('ol/style/Stroke').default;
  fromLonLat = require('ol/proj').fromLonLat;
}

/**
 * OpenLayers Map Component
 * @param {Object} props
 * @param {Array} props.center - [longitude, latitude] for initial center
 * @param {number} props.zoom - Initial zoom level
 * @param {Array} props.markers - Array of { lon, lat, label } objects
 * @param {Function} props.onMapClick - Callback when map is clicked
 */
const MapView = ({
  center = [0, 0],
  zoom = 2,
  markers = [],
  onMapClick,
  className = '',
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  // Handle client-side only rendering
  useEffect(() => {
    setIsClient(typeof window !== 'undefined');
  }, []);

  // Initialize map
  useEffect(() => {
    if (!isClient || !mapRef.current || mapInstanceRef.current) return;

    // Create marker features
    const markerFeatures = markers.map((marker) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([marker.lon, marker.lat])),
        name: marker.label || '',
      });
      return feature;
    });

    // Create vector source and layer for markers
    const vectorSource = new VectorSource({
      features: markerFeatures,
    });

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      style: new Style({
        image: new Circle({
          radius: 8,
          fill: new Fill({ color: '#3b82f6' }),
          stroke: new Stroke({ color: '#ffffff', width: 2 }),
        }),
      }),
    });

    // Initialize map
    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        vectorLayer,
      ],
      view: new View({
        center: fromLonLat(center),
        zoom: zoom,
      }),
    });

    // Add click handler
    if (onMapClick) {
      map.on('click', (event) => {
        const coordinate = event.coordinate;
        onMapClick(coordinate);
      });
    }

    mapInstanceRef.current = map;

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setTarget(null);
        mapInstanceRef.current = null;
      }
    };
  }, [isClient, center, zoom, markers, onMapClick]);

  // Update markers when they change
  useEffect(() => {
    if (!mapInstanceRef.current || !isClient) return;

    const layers = mapInstanceRef.current.getLayers().getArray();
    const vectorLayer = layers.find(layer => layer instanceof VectorLayer);
    
    if (vectorLayer) {
      const source = vectorLayer.getSource();
      source.clear();
      
      markers.forEach((marker) => {
        const feature = new Feature({
          geometry: new Point(fromLonLat([marker.lon, marker.lat])),
          name: marker.label || '',
        });
        source.addFeature(feature);
      });
    }
  }, [markers, isClient]);

  // Show placeholder during SSR
  if (!isClient) {
    return (
      <div 
        className={`map-container bg-gray-200 flex items-center justify-center ${className}`}
        style={{ minHeight: '400px' }}
      >
        <p className="text-gray-500">Loading map...</p>
      </div>
    );
  }

  return (
    <div
      ref={mapRef}
      className={`map-container ${className}`}
      style={{ width: '100%', height: '400px' }}
    />
  );
};

export default MapView;
