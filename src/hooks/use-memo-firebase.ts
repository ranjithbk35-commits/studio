// hooks/use-memo-firebase.ts
'use client';
import { useMemo } from 'react';
import { isEqual } from 'lodash-es';
import type { Query, DocumentReference } from 'firebase/firestore';

type FirebaseRef = Query | DocumentReference | null;

let PREVIOUS_REF: FirebaseRef = null;

export const useMemoFirebase = <T extends FirebaseRef>(
  createQuery: () => T,
  deps: any[]
): T => {
  const memoizedDeps = useMemo(() => {
    return deps;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const query = useMemo<T>(() => {
    const newQuery = createQuery();
    if (isEqual(newQuery, PREVIOUS_REF)) {
      return PREVIOUS_REF as T;
    }
    PREVIOUS_REF = newQuery;
    return newQuery;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memoizedDeps, createQuery]);

  return query;
};
