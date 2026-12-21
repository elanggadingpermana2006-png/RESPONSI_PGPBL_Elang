import { useState } from 'react';
import {
  IonBackButton, IonBadge, IonButton, IonButtons, IonContent, IonHeader,
  IonIcon, IonPage, IonSpinner, IonTitle, IonToolbar,
} from '@ionic/react';
import { create, leaf, location, trash } from 'ionicons/icons';
import TreeEditModal from '../components/TreeEditModal';
import { useDeleteTree } from '../hooks/useDeleteTree';
import { useTrees } from '../hooks/useTrees';
import { Tree } from '../types/Tree';
import './ViewTrees.css';

const warna = { Sehat: 'success', Sedang: 'warning', Rusak: 'danger' };

const ViewTrees: React.FC = () => {
  const { trees, loading, error } = useTrees();
  const [editing, setEditing] = useState<Tree | null>(null);
  const confirmDelete = useDeleteTree();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Data Pohon</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="data-page">
        {loading && <IonSpinner className="ion-margin" />}
        {error && <p className="ion-padding">{error}</p>}
        {!loading && !error && (
          <p className="total">Total: <b>{trees.length}</b> pohon</p>
        )}
        <div className="tree-grid">
          {trees.map((tree) => (
            <div className="tree-card" key={tree.id}>
              {tree.photo && (
                <img className="photo-preview" src={tree.photo} alt={tree.treeName} />
              )}
              <div className="tree-head">
                <IonIcon icon={leaf} color="primary" />
                <div>
                  <h2>{tree.treeName}</h2>
                  <small>{tree.species}</small>
                </div>
                <IonBadge color={warna[tree.condition]}>{tree.condition}</IonBadge>
              </div>
              <p>
                Diameter: <b>{tree.diameterCm || '-'} cm</b> • Tinggi:{' '}
                <b>{tree.heightM || '-'} m</b>
              </p>
              <p>
                <IonIcon icon={location} /> {tree.latitude.toFixed(6)},{' '}
                {tree.longitude.toFixed(6)}
              </p>
              <div className="tree-actions">
                <IonButton size="small" fill="outline" onClick={() => setEditing(tree)}>
                  <IonIcon slot="start" icon={create} />
                  Edit
                </IonButton>
                <IonButton size="small" fill="outline" color="danger" onClick={() => confirmDelete(tree)}>
                  <IonIcon slot="start" icon={trash} />
                  Hapus
                </IonButton>
              </div>
            </div>
          ))}
        </div>
        <TreeEditModal tree={editing} onClose={() => setEditing(null)} />
      </IonContent>
    </IonPage>
  );
};

export default ViewTrees;
