import {
  IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton,
  IonTabs, setupIonicReact,
} from '@ionic/react';
import { addCircle, home, list, map } from 'ionicons/icons';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';
import AddTree from './pages/AddTree';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import ViewTrees from './pages/ViewTrees';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import 'leaflet/dist/leaflet.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/home" element={<Home />} />
          <Route path="/input" element={<AddTree />} />
          <Route path="/data" element={<ViewTrees />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon icon={home} />
            <IonLabel>Beranda</IonLabel>
          </IonTabButton>
          <IonTabButton tab="input" href="/input">
            <IonIcon icon={addCircle} />
            <IonLabel>Input</IonLabel>
          </IonTabButton>
          <IonTabButton tab="map" href="/map">
            <IonIcon icon={map} />
            <IonLabel>Peta</IonLabel>
          </IonTabButton>
          <IonTabButton tab="data" href="/data">
            <IonIcon icon={list} />
            <IonLabel>Data</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
