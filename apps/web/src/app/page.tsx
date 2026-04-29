'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState<{ message: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">Next.js + Go Monorepo</h1>
        
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Backend Status:</h2>
          {loading ? (
            <p className="text-blue-500">Fetching from Go API...</p>
          ) : data ? (
            <p className="text-green-500 font-medium">Response: {data.message}</p>
          ) : (
            <p className="text-red-500">Failed to connect to Go backend.</p>
          )}
        </div>
      </div>
    </main>
  );
}
