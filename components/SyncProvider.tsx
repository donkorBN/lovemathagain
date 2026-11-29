"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { startSync, syncEnabled } from "@/lib/sync";

const Ctx = createContext<{ session: Session | null; enabled: boolean }>({ session: null, enabled: false });
export const useSession = () => useContext(Ctx);

export default function SyncProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => startSync(setSession), []);
  return <Ctx.Provider value={{ session, enabled: syncEnabled }}>{children}</Ctx.Provider>;
}
