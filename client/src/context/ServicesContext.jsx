import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Baby,
  ClipboardPen,
  FileBadge,
  FileText,
  HeartHandshake,
  IdCard,
  ScrollText,
  SearchCheck,
  Users,
} from "lucide-react";
import { http } from "../api/http";

const iconMap = {
  Baby,
  ClipboardPen,
  FileBadge,
  FileText,
  HeartHandshake,
  IdCard,
  ScrollText,
  SearchCheck,
  Users,
};
const normalize = (service) => ({
  ...service,
  icon: iconMap[service.icon] || FileText,
  docs: Array.isArray(service.docs) ? service.docs : [],
  steps: Array.isArray(service.steps) ? service.steps : [],
});
const ServicesContext = createContext(null);

export function ServicesProvider({ children, initialServices }) {
  const [services, setServices] = useState(() =>
    Array.isArray(initialServices) ? initialServices.map(normalize) : [],
  );
  const [loading, setLoading] = useState(!Array.isArray(initialServices));
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await http.get("/services");
      const items = Array.isArray(data) ? data : data.items;
      if (!Array.isArray(items)) throw new Error("Invalid services payload");
      setServices(items.map(normalize));
    } catch (err) {
      setError(err.message || "تعذر تحميل الخدمات");
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (Array.isArray(initialServices)) return undefined;
    let cancelled = false;
    http
      .get("/services")
      .then(({ data }) => {
        if (cancelled) return;
        const items = Array.isArray(data) ? data : data.items;
        if (!Array.isArray(items)) throw new Error("Invalid services payload");
        setServices(items.map(normalize));
        setError("");
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "تعذر تحميل الخدمات");
          setServices([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialServices]);
  const value = useMemo(
    () => ({
      services,
      loading,
      error,
      refresh,
      getService: (id) => services.find((service) => service.id === id),
    }),
    [services, loading, error, refresh],
  );
  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const context = useContext(ServicesContext);
  if (!context)
    throw new Error("useServices must be used inside ServicesProvider");
  return context;
}
