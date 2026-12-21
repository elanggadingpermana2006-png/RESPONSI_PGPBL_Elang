import { onValue, push, ref, remove, set, update } from 'firebase/database';
import { db } from '../firebaseConfig';
import { Tree, TreeInput } from '../types/Tree';

const PATH = 'trees';

// CREATE
export async function addTree(data: TreeInput): Promise<void> {
  const now = Date.now();
  await set(push(ref(db, PATH)), { ...data, createdAt: now, updatedAt: now });
}

// READ (realtime). Mengembalikan fungsi unsubscribe.
export function subscribeTrees(
  onData: (trees: Tree[]) => void,
  onError: (error: Error) => void,
) {
  return onValue(
    ref(db, PATH),
    (snapshot) => {
      const value: Record<string, Omit<Tree, 'id'>> = snapshot.val() ?? {};
      const trees = Object.entries(value)
        .map(([id, item]) => ({ ...item, description: item.description ?? '', id }))
        .sort((a, b) => b.createdAt - a.createdAt);
      onData(trees);
    },
    onError,
  );
}

// UPDATE
export async function updateTree(id: string, data: TreeInput): Promise<void> {
  await update(ref(db, `${PATH}/${id}`), { ...data, updatedAt: Date.now() });
}

// DELETE
export async function deleteTree(id: string): Promise<void> {
  await remove(ref(db, `${PATH}/${id}`));
}

// Status koneksi ke Firebase
export function subscribeConnection(onChange: (online: boolean) => void) {
  return onValue(ref(db, '.info/connected'), (s) => onChange(s.val() === true));
}
