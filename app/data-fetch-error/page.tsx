import { DataFetchThrow } from '@/lib/errors';

export const dynamic = "force-dynamic"

async function fetchData() {
  // Simulate a data fetch that throws DataFetchThrow
  // This error is NOT caught, causing process crash
  throw new DataFetchThrow('Failed to fetch critical data from database');
}

export default async function DataFetchErrorPage() {
  // UNSAFE: No try-catch around function that throws DataFetchThrow
  const data = await fetchData();

  return (
    <div>
      <h1>Data Fetch Result</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
