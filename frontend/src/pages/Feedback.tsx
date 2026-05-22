import React, { useEffect, useState } from 'react';
import { directusApi } from '../providers/DirectusDataProvider';

export const Feedback = () => {
  const [feedback, setFeedback] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    directusApi.getFeedback().then(setFeedback).catch(console.error);
  }, []);

  const submit = async () => {
    if (!message.trim()) return;
    await directusApi.createFeedback({ message, status: 'pending' });
    setMessage('');
    const updated = await directusApi.getFeedback();
    setFeedback(updated);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Feedback</h1>
      <div>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} cols={60} />
        <div>
          <button onClick={submit}>Submit Feedback</button>
        </div>
      </div>
      <section>
        <h2>Recent Feedback</h2>
        <ul>
          {feedback.map((item) => (
            <li key={item.id}>
              <strong>{item.status}</strong>: {item.message}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
