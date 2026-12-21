import {
  IonButton, IonButtons, IonContent, IonHeader, IonModal,
  IonTitle, IonToolbar,
} from '@ionic/react';
import TreeForm from './TreeForm';
import { updateTree } from '../services/treeService';
import { Tree } from '../types/Tree';
import { toFormValues } from '../utils/validation';

interface Props {
  tree: Tree | null;
  onClose: () => void;
}

const TreeEditModal: React.FC<Props> = ({ tree, onClose }) => (
  <IonModal isOpen={tree !== null} onDidDismiss={onClose}>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Edit Pohon</IonTitle>
        <IonButtons slot="end">
          <IonButton onClick={onClose}>Batal</IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      {tree && (
        <TreeForm
          key={tree.id}
          initialValues={toFormValues(tree)}
          submitLabel="Simpan Perubahan"
          onSubmit={async (data) => {
            await updateTree(tree.id, data);
            onClose();
          }}
        />
      )}
    </IonContent>
  </IonModal>
);

export default TreeEditModal;
