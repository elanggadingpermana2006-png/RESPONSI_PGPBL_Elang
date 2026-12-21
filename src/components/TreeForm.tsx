import { useRef, useState } from 'react';
import {
  IonButton, IonIcon, IonInput, IonItem, IonList, IonSelect,
  IonSelectOption, IonTextarea, useIonToast,
} from '@ionic/react';
import { camera, image } from 'ionicons/icons';
import { useOnline } from '../hooks/useOnline';
import CameraModal from './CameraModal';
import { compressImage } from '../utils/image';
import { TreeInput } from '../types/Tree';
import { emptyForm, TreeFormValues, validateTree } from '../utils/validation';

interface Props {
  initialValues?: TreeFormValues;
  submitLabel: string;
  onSubmit: (data: TreeInput) => Promise<void>;
}

const TreeForm: React.FC<Props> = ({
  initialValues = emptyForm, submitLabel, onSubmit,
}) => {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);
  const [presentToast] = useIonToast();
  const online = useOnline();
  const [cameraOpen, setCameraOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const setField = (field: keyof TreeFormValues, value: string) =>
    setValues((old) => ({ ...old, [field]: value }));

  const notify = (message: string) => presentToast({ message, duration: 2500 });

  const pickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // agar foto yang sama bisa dipilih lagi
    if (!file) return;
    try {
      setField('photo', await compressImage(file));
    } catch {
      await notify('Foto gagal diproses.');
    }
  };

  // Kamera langsung hanya tersedia di localhost atau HTTPS
  const openCamera = () => {
    if (window.isSecureContext && navigator.mediaDevices) setCameraOpen(true);
    else fileRef.current?.click();
  };

  const submit = async () => {
    const result = validateTree(values);
    if ('error' in result) return notify(result.error);
    if (!online) return notify('Tidak terhubung ke database. Coba lagi.');
    setSaving(true);
    try {
      await onSubmit(result.data);
    } catch {
      await notify('Gagal menyimpan. Periksa rules database.');
    } finally {
      setSaving(false);
    }
  };

  const input = (
    field: keyof TreeFormValues,
    label: string,
    placeholder: string,
    inputmode: 'text' | 'decimal' = 'text',
  ) => (
    <IonItem>
      <IonInput
        label={label}
        labelPlacement="stacked"
        placeholder={placeholder}
        inputmode={inputmode}
        value={values[field]}
        onIonInput={(e) => setField(field, e.detail.value ?? '')}
      />
    </IonItem>
  );

  return (
    <div className="page-wrap">
      <IonList>
        {input('treeName', 'Nama pohon *', 'Trembesi depan perpustakaan')}
        {input('species', 'Jenis/spesies *', 'Samanea saman')}
        {input('diameterCm', 'Diameter batang (cm)', '45', 'decimal')}
        {input('heightM', 'Tinggi (m)', '12', 'decimal')}
        <IonItem>
          <IonSelect
            label="Kondisi"
            labelPlacement="stacked"
            value={values.condition}
            onIonChange={(e) => setField('condition', e.detail.value)}
          >
            <IonSelectOption value="Sehat">Sehat</IonSelectOption>
            <IonSelectOption value="Sedang">Sedang</IonSelectOption>
            <IonSelectOption value="Rusak">Rusak</IonSelectOption>
          </IonSelect>
        </IonItem>
        <IonItem>
          <IonTextarea
            label="Deskripsi"
            labelPlacement="stacked"
            autoGrow
            value={values.description}
            onIonInput={(e) => setField('description', e.detail.value ?? '')}
          />
        </IonItem>
        {/* Koordinat diketik manual. Keyboard teks agar tanda minus bisa diketik */}
        {input('latitude', 'Latitude *', '-7.770700')}
        {input('longitude', 'Longitude *', '110.377600')}
      </IonList>

      {/* Cadangan: galeri, atau kamera bawaan HP */}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
      {values.photo && (
        <img className="photo-preview" src={values.photo} alt="Pratinjau foto pohon" />
      )}
      <IonButton expand="block" fill="outline" onClick={openCamera}>
        <IonIcon slot="start" icon={camera} />
        Buka Kamera
      </IonButton>
      <IonButton expand="block" fill="outline" onClick={() => fileRef.current?.click()}>
        <IonIcon slot="start" icon={image} />
        Pilih Foto
      </IonButton>
      <CameraModal
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={(photo) => setField('photo', photo)}
      />
      {values.photo && (
        <IonButton expand="block" fill="clear" color="danger" onClick={() => setField('photo', '')}>
          Hapus Foto
        </IonButton>
      )}
      <IonButton expand="block" disabled={saving} onClick={submit}>
        {saving ? 'Menyimpan...' : submitLabel}
      </IonButton>
    </div>
  );
};

export default TreeForm;
