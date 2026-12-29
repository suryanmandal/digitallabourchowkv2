import { AdminCardsSkeleton, AdminTableSkeleton, DarkSkeleton } from "@/components/ui/Skeleton";

export default function AdminLoading() {
  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-8">
      <div className="space-y-2 pb-6 border-b border-slate-800">
        <DarkSkeleton className="h-3 w-28" />
        <DarkSkeleton className="h-8 w-72 max-w-full" />
        <DarkSkeleton className="h-4 w-96 max-w-full" />
      </div>
      <AdminCardsSkeleton count={4} />
      <div className="rounded-2xl bg-[#0F172A] border border-slate-800 overflow-hidden">
        <AdminTableSkeleton rows={6} />
      </div>
    </div>
  );
}
