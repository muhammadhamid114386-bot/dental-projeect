import AdminDashboard, { AdminLogin } from '@/components/Admin';
import { currentStaff } from '@/lib/auth';
import { db, getServices, getSettings, isDemo } from '@/lib/db';
import type { Appointment, Enquiry, Audit } from '@/lib/types';
import { hasPersistentStorage } from '@/lib/storage';
import { ButtonLink, PageHeading } from '@/components/ui';
export const metadata = { title: 'Staff Dashboard', robots: { index: false, follow: false } };
export default async function Admin() {
  if (!hasPersistentStorage())
    return (
      <div className="inner-page container">
        <PageHeading eyebrow="Lumora staff" title="Staff access is not configured yet." />
        <div className="empty-state">
          <h2>Online setup is pending.</h2>
          <p>
            The site owner needs to connect persistent storage before staff sign-in and request
            management can be enabled.
          </p>
          <ButtonLink href="/">Back to Lumora</ButtonLink>
        </div>
      </div>
    );
  const staff = await currentStaff();
  if (!staff)
    return (
      <AdminLogin
        configured={
          Number(
            (db().prepare('SELECT COUNT(*) AS count FROM staff').get() as { count: number }).count,
          ) > 0
        }
      />
    );
  return (
    <AdminDashboard
      initial={{
        staff,
        appointments: (
          db()
            .prepare('SELECT * FROM appointments ORDER BY created_at DESC LIMIT 1000')
            .all() as Appointment[]
        ).map((row) => ({ ...row })),
        enquiries: (
          db()
            .prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 500')
            .all() as Enquiry[]
        ).map((row) => ({ ...row })),
        audit: (
          db().prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 200').all() as Audit[]
        ).map((row) => ({ ...row })),
        settings: getSettings(),
        services: getServices(true),
        demo: isDemo(),
      }}
    />
  );
}
