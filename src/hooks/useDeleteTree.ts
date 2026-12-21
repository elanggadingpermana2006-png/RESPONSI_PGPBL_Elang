import { useIonAlert, useIonToast } from '@ionic/react';
import { deleteTree } from '../services/treeService';
import { Tree } from '../types/Tree';

// Konfirmasi sebelum menghapus, dipakai di Data dan Peta
export function useDeleteTree() {
  const [presentAlert] = useIonAlert();
  const [presentToast] = useIonToast();

  return (tree: Tree) =>
    presentAlert({
      header: 'Hapus data?',
      message: `${tree.treeName} akan dihapus permanen.`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          role: 'destructive',
          handler: () => {
            deleteTree(tree.id).catch(() =>
              presentToast({ message: 'Gagal menghapus data.', duration: 2500 }),
            );
          },
        },
      ],
    });
}
