import { useEffect, useState } from 'react';
import { subscribeTrees } from '../services/treeService';
import { Tree } from '../types/Tree';

export function useTrees() {
  const [trees, setTrees] = useState<Tree[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(
    () =>
      subscribeTrees(
        (data) => {
          setTrees(data);
          setLoading(false);
        },
        () => {
          setError('Data gagal dibaca. Periksa konfigurasi dan rules Firebase.');
          setLoading(false);
        },
      ),
    [],
  );

  return { trees, loading, error };
}
