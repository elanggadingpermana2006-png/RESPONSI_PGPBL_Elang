import { useState } from 'react';
import {
  IonBackButton, IonButton, IonButtons, IonCard, IonCardContent,
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
} from '@ionic/react';
import TreeEditModal from '../components/TreeEditModal';
import TreeMap from '../components/TreeMap';
import { useDeleteTree } from '../hooks/useDeleteTree';
import { useTrees } from '../hooks/useTrees';
import { Tree } from '../types/Tree';

const MapPage: React.FC = () => {
  const { trees, error } = useTrees();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Tree | null>(null);
  const confirmDelete = useDeleteTree();
  // Diambil dari data terbaru, jadi ikut berubah setelah edit/hapus
  const selected = trees.find((t) => t.id === selectedId);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Peta Pohon</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {error && <p className="ion-padding">{error}</p>}
        <TreeMap trees={trees} onSelect={setSelectedId} />
        {selected && (
          <IonCard>
            <IonCardContent>
              {selected.photo && (
                <img className="photo-preview" src={selected.photo} alt={selected.treeName} />
              )}
              <h2>{selected.treeName}</h2>
              <p>{selected.species} • {selected.condition}</p>
              <p>
                Diameter: {selected.diameterCm || '-'} cm • Tinggi: {selected.heightM || '-'} m
              </p>
              <p>{selected.description}</p>
              <p>Koordinat: {selected.latitude}, {selected.longitude}</p>
              <IonButton onClick={() => setEditing(selected)}>Edit</IonButton>
              <IonButton color="danger" onClick={() => confirmDelete(selected)}>
                Hapus
              </IonButton>
              <IonButton fill="clear" onClick={() => setSelectedId(null)}>
                Tutup
              </IonButton>
            </IonCardContent>
          </IonCard>
        )}
        <TreeEditModal tree={editing} onClose={() => setEditing(null)} />
      </IonContent>
    </IonPage>
  );
};

export default MapPage;
