import { useMemo, useSyncExternalStore } from "react";
import { readDatabase } from "../services/localDatabase";

const DATABASE_KEY = "scynara_local_database_v1";

const subscribe = (callback) => {
  const handleStorage = (event) => {
    if (!event.key || event.key === DATABASE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener("scynara:database-change", callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("scynara:database-change", callback);
  };
};

const getSnapshot = () => localStorage.getItem(DATABASE_KEY) || "";
const getServerSnapshot = () => "";

export default function useLocalDatabase() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  return useMemo(() => {
    if (!snapshot) return readDatabase();
    try {
      return JSON.parse(snapshot);
    } catch {
      return readDatabase();
    }
  }, [snapshot]);
}
