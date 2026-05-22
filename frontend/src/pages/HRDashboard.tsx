import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../auth/AuthProvider';
import { directusApi } from '../providers/DirectusDataProvider';

export const HRDashboard = () => {
  const { user } = useContext(UserContext);
  const [announcements, setAnnouncements] = useState<any[]>([]);

  useEffect(() => {
    directusApi.getAnnouncements().then(setAnnouncements).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>HR Admin Dashboard</h1>
      <p>Welcome, {user?.firstName}. This dashboard is scoped to announcements, feedback moderation, and department management.</p>
      <section>
        <h2>Latest Published Announcements</h2>
        <ul>
          {announcements.map((announcement) => (
            <li key={announcement.id}>{announcement.title}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
