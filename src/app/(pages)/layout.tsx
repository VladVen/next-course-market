import Header from '@/components/Header';
import { RoleProvider } from '@/components/RoleProvider';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <RoleProvider />
      <Header />
      <div className="px-4 pt-2">{children}</div>
    </section>
  );
}
