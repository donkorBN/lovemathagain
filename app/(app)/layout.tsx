import AppNav from "@/components/AppNav";
import SyncProvider from "@/components/SyncProvider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SyncProvider>
      <div className="min-h-dvh">
        <AppNav />
        <main className="lg:pl-60 pb-24 lg:pb-10">{children}</main>
      </div>
    </SyncProvider>
  );
}
