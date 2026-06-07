'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged, 
  User,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

// Define a custom type that extends Firebase User
interface AuthUser extends User {
  role?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(Object.assign({}, user, { role: 'user' }));
        setLoading(false);

        user.getIdTokenResult()
          .then((idTokenResult) => {
            const role = (idTokenResult.claims.role as string) || 'user';
            setUser(Object.assign({}, user, { role }));
            setIsAdmin(role === 'admin');
          })
          .catch((error) => {
            console.error('Role lookup error:', error);
            setIsAdmin(false);
          });
      } else {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idTokenResult = await userCredential.user.getIdTokenResult();
      const role = idTokenResult.claims.role as string || 'user';

      // Create an extended user object with role
      const authUser: AuthUser = Object.assign({}, userCredential.user, { role });

      setUser(authUser);
      setIsAdmin(role === 'admin');
      
      return { success: true };
    } catch (error) {
      console.error('Sign in error:', error);
      return { 
        success: false, 
        error: 'Invalid email or password'
      };
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setIsAdmin(false);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const idTokenResult = await userCredential.user.getIdTokenResult();
      const role = (idTokenResult.claims.role as string) || 'user';
      const authUser: AuthUser = Object.assign({}, userCredential.user, { role });

      setUser(authUser);
      setIsAdmin(role === 'admin');

      return { success: true };
    } catch (error) {
      console.error('Google sign in error:', error);
      return {
        success: false,
        error: 'Google sign in could not be completed',
      };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error) {
      console.error('Password reset error:', error);
      return {
        success: false,
        error: 'Enter a valid email address to reset your password',
      };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signInWithGoogle, resetPassword, signOut, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
