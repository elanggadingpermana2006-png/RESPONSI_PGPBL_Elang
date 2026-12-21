import { useEffect, useState } from 'react';
import { subscribeConnection } from '../services/treeService';

export function useOnline() {
  const [online, setOnline] = useState(false);
  useEffect(() => subscribeConnection(setOnline), []);
  return online;
}
