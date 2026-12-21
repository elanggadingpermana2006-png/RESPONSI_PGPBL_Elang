import { useEffect, useRef } from 'react';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Tree } from '../types/Tree';

// Tanpa ini ikon marker bawaan Leaflet sering hilang setelah di-bundle
const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  tooltipAnchor: [0, -36],
});

interface Props {
  trees: Tree[];
  onSelect: (id: string) => void;
}

const TreeMap: React.FC<Props> = ({ trees, onSelect }) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null); // menunggu ditampilkan
  const countRef = useRef(0);

  // 1. Buat peta sekali
  useEffect(() => {
    const element = elementRef.current!;
    const map = L.map(element).setView([-7.7707, 110.3776], 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    mapRef.current = map;
    markersRef.current = L.layerGroup().addTo(map);

    // Arahkan peta ke semua marker, hanya jika peta sedang terlihat
    const fit = () => {
      map.invalidateSize();
      if (boundsRef.current && element.clientWidth > 0) {
        map.fitBounds(boundsRef.current, { padding: [40, 40], maxZoom: 17 });
        boundsRef.current = null;
      }
    };
    // Ukur ulang saat halaman Ionic selesai tampil atau layar berubah
    const observer = new ResizeObserver(fit);
    observer.observe(element);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      countRef.current = 0;
    };
  }, []);

  // 2. Gambar ulang marker setiap data berubah
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    trees.forEach((tree) => {
      const label = document.createElement('span');
      label.textContent = tree.treeName; // teks biasa, bukan HTML
      L.marker([tree.latitude, tree.longitude], { icon })
        .bindTooltip(label)
        .on('click', () => onSelect(tree.id))
        .addTo(layer);
    });
    // Data pertama atau pohon baru: sesuaikan tampilan peta
    if (trees.length > countRef.current) {
      const bounds = L.latLngBounds(trees.map((t) => [t.latitude, t.longitude]));
      if (map.getContainer().clientWidth > 0) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 17 });
      } else {
        boundsRef.current = bounds;
      }
    }
    countRef.current = trees.length;
  }, [trees, onSelect]);

  return <div ref={elementRef} className="tree-map" />;
};

export default TreeMap;
