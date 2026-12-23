import Layout from "@/layouts/Layout";
import InterestTable from "@/components/InterestTable";
import UserProfile from "@/components/UserProfile";

export default function Dashboard() {
  return (
    <Layout>
      <main className="space-y-6 p-4 lg:p-6">
        <InterestTable />
        <UserProfile />
      </main>
    </Layout>
  );
}
