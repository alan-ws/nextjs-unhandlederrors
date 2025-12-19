import { NextResponse } from 'next/server';
import { DataFetchThrow } from '@/lib/errors';

async function getData() {
  // Simulate a critical data fetch failure
  throw new DataFetchThrow('Database connection failed - critical error');
}

export async function GET() {
  // UNSAFE: No try-catch around function that throws DataFetchThrow
  const data = await getData();

  return NextResponse.json({ data });
}
