import {
  IonCard, IonCardContent, IonContent, IonHeader, IonIcon,
  IonPage, IonTitle, IonToolbar,
} from '@ionic/react';
import { leaf, person } from 'ionicons/icons';
import { useTrees } from '../hooks/useTrees';
import './Home.css';

const kelas = ['Sehat', 'Sedang', 'Rusak'] as const;

const Home: React.FC = () => {
  const { trees, loading, error } = useTrees();

  return (
  <IonPage>
    <IonHeader>
      <IonToolbar color="primary">
        <IonTitle>TreeTrack</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="home">
      <div className="home-wrap">
        <div className="hero">
          <IonIcon icon={leaf} />
          <h1>TreeTrack</h1>
          <p>Aplikasi Inventarisasi dan Pemetaan Persebaran Pohon</p>
        </div>
        <div className="stats">
          {kelas.map((k) => (
            <div className={`stat ${k.toLowerCase()}`} key={k}>
              <b>{loading || error ? '-' : trees.filter((t) => t.condition === k).length}</b>
              <span>{k}</span>
            </div>
          ))}
        </div>
        <IonCard className="author">
          <IonCardContent>
            <IonIcon icon={person} />
            <div>
              <small>Dibuat oleh</small>
              <h2>Elang Gading Permana</h2>
              <p>24/536178/SV/24399</p>
            </div>
          </IonCardContent>
        </IonCard>
      </div>
    </IonContent>
  </IonPage>
  );
};

export default Home;
