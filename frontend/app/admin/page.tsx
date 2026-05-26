import { AdminDashboard } from "../../components/AdminDashboard";
import { getAdminOverview } from "../../lib/api";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const overview = await getAdminOverview();

  return (
    <div className="shell py-8">
      <section className="mb-8 rounded-[32px] bg-white p-6 shadow-soft md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Admin panel</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-ink">Content operations</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/70">
          Review AI articles, control auto publishing, and monitor which teams are drawing the most attention.
        </p>
      </section>
      <AdminDashboard initialData={overview} />
    </div>
  );
}
