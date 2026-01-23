'use client';

import { useUser, useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export function useAdmin() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const adminRoleDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleDocRef);

  // We need to know if ANY admin exists to decide if we are in bootstrap mode.
  const allAdminsCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, "roles_admin") : null),
    [firestore]
  );
  const { data: allAdmins, isLoading: isAllAdminsLoading } = useCollection(allAdminsCollection);

  const isAdmin = !!adminRole;
  const canBootstrap = allAdmins !== null && allAdmins.length === 0;

  return {
    isAdmin,
    canBootstrap, // A new flag to indicate if the 'Claim Admin' UI should be shown
    isAdminLoading: isUserLoading || isAdminRoleLoading || isAllAdminsLoading,
  };
}
