import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
export const notFound = () => NextResponse.json({ error: 'Not found' }, { status: 404 });
export const badRequest = (error = 'Invalid request') => NextResponse.json({ error }, { status: 400 });
export function apiError(error: unknown) {
  if (error instanceof ZodError) return badRequest('Invalid request');
  console.error('API request failed', error instanceof Error ? error.name : 'unknown error');
  return NextResponse.json({ error: 'Server error' }, { status: 500 });
}
