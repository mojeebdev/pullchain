import { NextRequest, NextResponse } from 'next/server';
import { syncUserWithDatabase } from '@/lib/auth';
import { db } from '@/lib/db';
import { sendFounderWelcomeEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { privyId, wallet, email, username } = await request.json();

    if (!privyId) {
      return NextResponse.json({ error: 'Missing privyId' }, { status: 400 });
    }

    
    let user = await syncUserWithDatabase({
      id: privyId,
      wallet,
      email,
    });

    
    if (username && user) {
      const wasAnon = user.username?.startsWith('anon_');

      
      user = await db.user.update({
        where: { id: user.id },
        data: { username },
      });


      if (wasAnon && email) {
        sendFounderWelcomeEmail(email, username).catch(err =>
          console.error('Founder email failed:', err)
        );
      }
    }

   
    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    console.error('User sync error:', error);
    return NextResponse.json({ error: 'Failed to sync user' }, { status: 500 });
  }
}