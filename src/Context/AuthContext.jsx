import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useRef,
  useState,
} from "react";

import {
  loginAdmin,
  getCurrentAdmin,
  logoutAdmin,
} from "../API/authApi";

const AuthContext = createContext(null);

// Validate authenticated administrator
const isActiveAdmin = (admin) => {
  return Boolean(
    admin?.id &&
    admin.is_active === true &&
    ["admin", "super_admin"].includes(admin.role)
  );
};

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const requestRef = useRef(0);

  // Verify existing session
  const refreshSession = useCallback(
    async ({ signal } = {}) => {
      const requestId = ++requestRef.current;

      setAuthLoading(true);
      setAuthError("");

      try {
        const currentAdmin = await getCurrentAdmin({
          signal,
        });

        if (requestId !== requestRef.current) {
          return null;
        }

        if (!isActiveAdmin(currentAdmin)) {
          setAdmin(null);
          return null;
        }

        setAdmin(currentAdmin);

        return currentAdmin;
      } catch (error) {
        if (
          error.name === "AbortError" ||
          requestId !== requestRef.current
        ) {
          return null;
        }

        setAdmin(null);

        // Unauthorized means no valid session
        if (
          error.status !== 401 &&
          error.status !== 403
        ) {
          setAuthError(
            error.message ||
              "Unable to verify administrator session."
          );
        }

        return null;
      } finally {
        if (requestId === requestRef.current) {
          setAuthLoading(false);
        }
      }
    },
    []
  );

  // Restore authenticated session after refresh
  useEffect(() => {
    const controller = new AbortController();

    refreshSession({
      signal: controller.signal,
    });

    return () => {
      requestRef.current += 1;
      controller.abort();
    };
  }, [refreshSession]);

  // Admin login
  const login = useCallback(async ({ email, password }) => {
    const requestId = ++requestRef.current;

    setAuthLoading(true);
    setAuthError("");

    try {
      // Backend verifies credentials and sets session cookie
      await loginAdmin({
        email,
        password,
      });

      // Verify that the new session is available
      const currentAdmin = await getCurrentAdmin();

      if (requestId !== requestRef.current) {
        throw new Error("Authentication request was interrupted.");
      }

      if (!isActiveAdmin(currentAdmin)) {
        throw new Error(
          "This administrator account is unavailable."
        );
      }

      setAdmin(currentAdmin);

      return currentAdmin;
    } catch (error) {
      if (requestId === requestRef.current) {
        setAdmin(null);
      }

      throw error;
    } finally {
      if (requestId === requestRef.current) {
        setAuthLoading(false);
      }
    }
  }, []);

  // Admin logout
  const logout = useCallback(async () => {
    const requestId = ++requestRef.current;

    setAuthError("");

    try {
      // Backend revokes session and deletes the cookie
      await logoutAdmin();
    } catch (error) {
      if (requestId !== requestRef.current) {
        return false;
      }

      // If the session is already invalid, clear local state
      if (error.status !== 401) {
        setAuthError(
          "Unable to log out. Please try again."
        );

        return false;
      }
    }

    if (requestId !== requestRef.current) {
      return false;
    }

    setAdmin(null);
    setAuthLoading(false);

    return true;
  }, []);

  // Authentication status
  const isAuthenticated = isActiveAdmin(admin);

  // Super admin role
  const isSuperAdmin =
    isAuthenticated &&
    admin.role === "super_admin";

  return (
    <AuthContext.Provider
      value={{
        admin,
        authLoading,
        authError,
        isAuthenticated,
        isSuperAdmin,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom authentication hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
};