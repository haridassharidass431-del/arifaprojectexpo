import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_EVENT_CATEGORIES } from '../config/defaultCategories';
import {
  APPS_SCRIPT_URL,
  CAMPUS_CONTACT_NUMBERS,
  DEFAULT_EVENT_SETTINGS,
  EVENT_HELP_PHONE_INTERNATIONAL,
  EVENT_REGISTRATION_DEADLINE,
} from '../config/eventConfig';
import { fetchPublicConfig } from '../services/api';
import type { EventCategory, EventSettings } from '../types/expo';

interface EventContextValue {
  settings: EventSettings;
  categories: EventCategory[];
  loading: boolean;
  syncError: string | null;
  refreshConfig: () => Promise<void>;
  setLocalCategories: (categories: EventCategory[]) => void;
  setLocalSettings: (settings: EventSettings) => void;
}

const EventContext = createContext<EventContextValue | undefined>(undefined);

export function EventProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<EventSettings>(DEFAULT_EVENT_SETTINGS);
  const [categories, setCategories] = useState<EventCategory[]>(DEFAULT_EVENT_CATEGORIES);
  const [loading, setLoading] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const refreshConfig = useCallback(async () => {
    if (!APPS_SCRIPT_URL) {
      return;
    }
    setLoading(true);
    setSyncError(null);
    try {
      const remote = await fetchPublicConfig();
      if (remote) {
        if (remote.settings) {
          setSettings((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(remote.settings).filter(([key, val]) =>
                key !== 'contactNumber' &&
                key !== 'whatsappNumber' &&
                key !== 'address' &&
                key !== 'eventDate' &&
                key !== 'eventIsoDate' &&
                key !== 'registrationDeadline' &&
                typeof val === 'string' &&
                val.trim() !== '',
              ),
            ),
            eventName: DEFAULT_EVENT_SETTINGS.eventName,
            address: DEFAULT_EVENT_SETTINGS.address,
            registrationDeadline: EVENT_REGISTRATION_DEADLINE,
            contactNumber: CAMPUS_CONTACT_NUMBERS[0],
            whatsappNumber: EVENT_HELP_PHONE_INTERNATIONAL,
          }));
        }
        if (Array.isArray(remote.categories) && remote.categories.length > 0) {
          setCategories(remote.categories);
        }
      }
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Unable to sync remote event settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!APPS_SCRIPT_URL) {
      return;
    }
    let cancelled = false;
    void fetchPublicConfig()
      .then((remote) => {
        if (cancelled || !remote) return;
        if (remote.settings) {
          setSettings((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(remote.settings).filter(([key, val]) =>
                key !== 'contactNumber' &&
                key !== 'whatsappNumber' &&
                key !== 'address' &&
                key !== 'eventDate' &&
                key !== 'eventIsoDate' &&
                key !== 'registrationDeadline' &&
                typeof val === 'string' &&
                val.trim() !== '',
              ),
            ),
            eventName: DEFAULT_EVENT_SETTINGS.eventName,
            address: DEFAULT_EVENT_SETTINGS.address,
            registrationDeadline: EVENT_REGISTRATION_DEADLINE,
            contactNumber: CAMPUS_CONTACT_NUMBERS[0],
            whatsappNumber: EVENT_HELP_PHONE_INTERNATIONAL,
          }));
        }
        if (Array.isArray(remote.categories) && remote.categories.length > 0) {
          setCategories(remote.categories);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setSyncError(err instanceof Error ? err.message : 'Unable to sync remote event settings.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <EventContext.Provider
      value={{
        settings,
        categories,
        loading,
        syncError,
        refreshConfig,
        setLocalCategories: setCategories,
        setLocalSettings: (nextSettings) =>
          setSettings({
            ...nextSettings,
            address: DEFAULT_EVENT_SETTINGS.address,
            eventDate: DEFAULT_EVENT_SETTINGS.eventDate,
            eventIsoDate: DEFAULT_EVENT_SETTINGS.eventIsoDate,
            registrationDeadline: EVENT_REGISTRATION_DEADLINE,
          }),
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEventConfig(): EventContextValue {
  const ctx = useContext(EventContext);
  if (!ctx) {
    throw new Error('useEventConfig must be used inside EventProvider');
  }
  return ctx;
}
