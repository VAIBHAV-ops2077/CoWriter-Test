import { NextRequest, NextResponse } from 'next/server';

export async function generateStaticParams() {
  // Return empty array since we handle this dynamically
  return [];
}

// This ensures the page works with static export
export const dynamic = 'force-dynamic';
