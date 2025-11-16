// Authentication Context - Manejo global del estado de autenticación
import { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Listener para cambios en el estado de autenticación

  const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    try {
      if (firebaseUser) {
        const ref = doc(db, 'users', firebaseUser.uid);

        let userData = {};
        try {
          const userDoc = await getDoc(ref); 
          if (userDoc.exists()) {
            userData = userDoc.data();
          }
        } catch (error) {
          console.error("Error obteniendo userDoc:", error);
        }

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          ...userData
        });
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("AuthContext listener error:", error);
    }

    setLoading(false);
  });

  return unsubscribe;
}, []);

    /* 
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Obtener datos adicionales del usuario desde Firestore
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        const userData = userDoc.exists() ? userDoc.data() : {};
        
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          ...userData
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  */
  // Registro de nuevo usuario
  const register = async (email, password, userData) => {
    try {
      setError(null);
      
      // Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Guardar datos adicionales en Firestore
      await setDoc(doc(db, 'users', firebaseUser.uid), {
        email,
        name: userData.name || '',
        phone: userData.phone || '',
        createdAt: new Date().toISOString(),
        smartShieldScore: 100,
        cards: []
      });

      // Registrar en backend
      const token = await firebaseUser.getIdToken();
      localStorage.setItem('authToken', token);
      
      await authAPI.register({
        uid: firebaseUser.uid,
        email,
        ...userData
      });

      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Inicio de sesión
  const login = async (email, password) => {
    try {
      setError(null);
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      localStorage.setItem('authToken', token);

      // Notificar al backend
      await authAPI.login({ email, uid: userCredential.user.uid });

      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Cierre de sesión
  const logout = async () => {
    try {
      await authAPI.logout();
      await signOut(auth);
      localStorage.removeItem('authToken');
      setUser(null);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Actualizar datos del usuario
  const updateUserData = async (newData) => {
    try {
      if (!user) throw new Error('No user logged in');
      
      await setDoc(doc(db, 'users', user.uid), newData, { merge: true });
      setUser({ ...user, ...newData });
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    updateUserData
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
