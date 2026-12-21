import { useState } from 'react';
import {
  IonBackButton, IonButtons, IonContent, IonHeader, IonPage,
  IonTitle, IonToolbar, useIonRouter,
} from '@ionic/react';
import TreeForm from '../components/TreeForm';
import { addTree } from '../services/treeService';

const AddTree: React.FC = () => {
  const router = useIonRouter();
  const [formKey, setFormKey] = useState(0); // ganti key = kosongkan form

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Input Pohon</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <TreeForm
          key={formKey}
          submitLabel="Simpan Data"
          onSubmit={async (data) => {
            await addTree(data);
            setFormKey((k) => k + 1);
            router.push('/map'); // langsung ke peta
          }}
        />
      </IonContent>
    </IonPage>
  );
};

export default AddTree;
