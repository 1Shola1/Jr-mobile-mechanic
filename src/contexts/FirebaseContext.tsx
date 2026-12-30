import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  OWNER_ADMIN_EMAIL,
} from '../lib/firebase';
import { BUSINESS } from '../data/business';
import type { OwnerSettingsRecord } from '../lib/validation';

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  isOwner: boolean;
  ownerSettings: OwnerSettingsRecord;
  refreshOwnerSettings: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  authError: string | null;
}

const DEFAULT_SETTINGS: OwnerSettingsRecord = {
  hoursPublished: false,
  hoursSummary: '',
  acceptingRequests: true,
  availabilityNotice: BUSINESS.hoursFallback,
};

const FirebaseContext = createContext<FirebaseContextValue>({
  authReady: false,
  user: null,
  isOwner: false,
  ownerSettings: DEFAULT_SETTINGS,
  refreshOwnerSettings: async () => {},
  signInWithGoogle: async () => {},
  signOutUser: async () => {},
  authError: null,
});

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminDoc, setIsAdminDoc] = useState(false);
  const [ownerSettings, setOwnerSettings] = useState<OwnerSettingsRecord>(DEFAULT_SETTINGS);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshOwnerSettings = useCallback(async () => {
    try {
      const snap = await getDoc(doc(db, 'ownerSettings', 'public'));
      if (snap.exists()) {
        const data = snap.data() as OwnerSettingsRecord;
        setOwnerSettings({
          hoursPublished: Boolean(data.hoursPublished),
          hoursSummary: data.hoursSummary || '',
          acceptingRequests: data.acceptingRequests !== false,
          availabilityNotice: data.availabilityNotice || BUSINESS.hoursFallback,
          updatedAt: data.updatedAt ?? null,
        });
      }
    } catch {
      // Keep safe defaults when settings document does not exist yet
    }
  }, []);

  useEffect(() => {
    void refreshOwnerSettings();
  }, [refreshOwnerSettings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
          setIsAdminDoc(adminSnap.exists());
        } catch {
          setIsAdminDoc(false);
        }
      } else {
        setIsAdminDoc(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isOwner = Boolean(
    user &&
      ((user.email?.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase() &&
        user.emailVerified) ||
        isAdminDoc)
  );

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(message);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider
      value={{
        authReady,
        user,
        isOwner,
        ownerSettings,
        refreshOwnerSettings,
        signInWithGoogle,
        signOutUser,
        authError,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  return useContext(FirebaseContext);
}
