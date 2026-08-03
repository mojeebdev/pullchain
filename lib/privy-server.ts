import { createRemoteJWKSet, jwtVerify } from 'jose';

const JWKS = createRemoteJWKSet(
  new URL(`https://auth.privy.io/api/v1/apps/${process.env.NEXT_PUBLIC_PRIVY_APP_ID}/jwks.json`)
);

export async function getPrivyUser(req: Request) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) return null;
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: 'privy.io',
      audience: process.env.NEXT_PUBLIC_PRIVY_APP_ID,
    });
    if (typeof payload.sub !== 'string') return null;
    return {
      id: payload.sub as string,
      ...payload,
    };
  } catch {
    return null;
  }
}
