import type { Metadata } from "next";
import { AdvertisementAdmin } from "@/components/advertisement-admin";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin · Advertisement uploads",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="admin-page">
      <div className="admin-container">
        <a className="admin-back-link" href="/advertisement">
          ← Advertisement page
        </a>
        <div className="admin-page-intro">
          <span className="eyebrow">ECCLESIA COOPERATIVE</span>
          <h1>
            Advertisement <em>admin</em>
          </h1>
          <p>Sign in to add flyers to the public advertisement gallery.</p>
        </div>
        <AdvertisementAdmin />
      </div>
    </main>
  );
}
