import { useRef, useState } from 'react';
import {
  IonButton, IonButtons, IonContent, IonHeader, IonModal,
  IonTitle, IonToolbar,
} from '@ionic/react';
import { compressImage } from '../utils/image';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (photo: string) => void;
}

const CameraModal: React.FC<Props> = ({ isOpen, onClose, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const activeRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  const start = async () => {
    activeRef.current = true;
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }, // kamera belakang bila ada
      });
      // Modal sudah ditutup saat menunggu izin: matikan lagi kameranya
      if (!activeRef.current || !videoRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
    } catch {
      setError('Kamera tidak bisa diakses. Izinkan kamera di browser, atau pakai "Pilih Foto".');
    }
  };

  const stop = () => {
    activeRef.current = false;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setReady(false);
  };

  const capture = async () => {
    const video = videoRef.current!;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')!.drawImage(video, 0, 0);
    canvas.toBlob(async (blob) => {
      if (!blob) return setError('Gagal mengambil foto.');
      onCapture(await compressImage(new File([blob], 'foto.jpg')));
      onClose();
    }, 'image/jpeg');
  };

  return (
    <IonModal
      isOpen={isOpen}
      onDidPresent={start}
      onWillDismiss={stop}
      onDidDismiss={onClose}
    >
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Kamera</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>Batal</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {error && <p>{error}</p>}
        <video
          ref={videoRef}
          className="camera-video"
          autoPlay
          playsInline
          muted
          onLoadedMetadata={() => setReady(true)}
        />
        <IonButton expand="block" disabled={!ready} onClick={capture}>
          Jepret
        </IonButton>
      </IonContent>
    </IonModal>
  );
};

export default CameraModal;
