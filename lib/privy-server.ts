import { createRemoteJWKSet, jwtVerify } from 'jose';
import { PrivyClient, verifyAccessToken } from '@privy-io/node';
import type { LinkedAccount } from '@privy-io/node';

function appId(): string {
  return process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '';
}

function appSecret(): string {
  return process.env.PRIVY_APP_SECRET ?? '';
}

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;
let privyClient: PrivyClient | null = null;

function getJwks() {
  const id = appId();
  if (!id) return null;
  if (!jwks) {
    jwks = createRemoteJWKSet(
      new URL(`https://auth.privy.io/api/v1/apps/${id}/jwks.json`),
    );
  }
  return jwks;
}

export function getPrivyClient(): PrivyClient {
  const id = appId();
  const secret = appSecret();
  if (!id || !secret) {
    throw new Error('Privy server credentials are not configured');
  }
  if (!privyClient) {
    privyClient = new PrivyClient({ appId: id, appSecret: secret });
  }
  return privyClient;
}

export type VerifiedAccessToken = {
  id: string;
  sessionId?: string;
};

/**
 * Verify a Privy *access* token from getAccessToken().
 *
 * Never pass this token to users().get({ id_token }) — that requires an
 * identity token. Access tokens only prove authentication and carry the DID.
 *
 * @see https://docs.privy.io/authentication/user-authentication/access-tokens
 */
export async function verifyPrivyAccessToken(
  token: string | null | undefined,
): Promise<VerifiedAccessToken | null> {
  if (!token?.trim()) return null;
  const id = appId();
  const keySet = getJwks();
  if (!id || !keySet) return null;

  try {
    const claims = await verifyAccessToken({
      access_token: token,
      app_id: id,
      verification_key: keySet,
    });
    if (!claims.user_id) return null;
    return { id: claims.user_id, sessionId: claims.session_id };
  } catch {
    // Fallback jose verify (same ES256 / iss / aud rules as Privy SDK).
    try {
      const { payload } = await jwtVerify(token, keySet, {
        issuer: 'privy.io',
        audience: id,
        algorithms: ['ES256'],
      });
      if (typeof payload.sub !== 'string' || !payload.sub) return null;
      return {
        id: payload.sub,
        sessionId: typeof payload.sid === 'string' ? payload.sid : undefined,
      };
    } catch {
      return null;
    }
  }
}

export async function getPrivyUser(req: Request): Promise<VerifiedAccessToken | null> {
  const token = req.headers.get('authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
  return verifyPrivyAccessToken(token);
}

/** Load full Privy user by DID using app credentials (not the access token). */
export async function fetchPrivyUserProfile(privyUserId: string) {
  return getPrivyClient().users()._get(privyUserId);
}

export function extractWalletAndEmail(linkedAccounts: LinkedAccount[] | undefined): {
  wallet?: string;
  email?: string;
} {
  if (!linkedAccounts?.length) return {};

  let wallet: string | undefined;
  let email: string | undefined;

  for (const account of linkedAccounts) {
    if (!wallet && account.type === 'wallet' && 'address' in account && account.address) {
      wallet = account.address;
    }
    if (!email && account.type === 'email' && 'address' in account && account.address) {
      email = account.address;
    }
  }

  return { wallet, email };
}
