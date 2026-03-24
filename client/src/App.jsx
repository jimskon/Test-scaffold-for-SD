import { useEffect, useState } from 'react';

export default function App() {
  const [hello, setHello] = useState('Loading /api/hello ...');
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => res.json())
      .then((data) => setHello(data.message))
      .catch(() => setHello('Could not reach /api/hello'));

    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => setStatus(data))
      .catch(() => setStatus({ ok: false, error: 'Could not reach /api/status' }));
  }, []);

  return (
    <main className="page">
      <div className="card">
        <h1>Full-Stack Scaffold</h1>
        <p>{hello}</p>

        <h2>Server status</h2>
        <pre>{JSON.stringify(status, null, 2)}</pre>

        <p>
          Edit <code>client/src/App.jsx</code> and <code>server/index.js</code> to start building.
        </p>
      </div>
    </main>
  );
}
