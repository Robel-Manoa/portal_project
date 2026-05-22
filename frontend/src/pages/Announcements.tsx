import React, { useEffect, useState } from 'react';
import { directusApi } from '../providers/DirectusDataProvider';

export const Announcements = () => {
  const [announcements, setAnnouncements] = useState<any[]>([]);

  useEffect(() => {
    directusApi.getAnnouncements().then(setAnnouncements).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Announcements</h1>
      <ul>
        {announcements.map((announcement) => (
          <li key={announcement.id}>
            <strong>{announcement.title}</strong>
            <p>{announcement.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
