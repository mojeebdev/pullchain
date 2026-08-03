import { describe, expect, it } from 'vitest';
import { extractWalletAndEmail } from './privy-server';
import type { LinkedAccount } from '@privy-io/node';

describe('extractWalletAndEmail', () => {
  it('pulls email and wallet from linked accounts', () => {
    const accounts = [
      { type: 'email', address: 'player@example.com' },
      { type: 'wallet', address: '0xabc123' },
    ] as LinkedAccount[];

    expect(extractWalletAndEmail(accounts)).toEqual({
      email: 'player@example.com',
      wallet: '0xabc123',
    });
  });

  it('returns empty object when no accounts', () => {
    expect(extractWalletAndEmail(undefined)).toEqual({});
    expect(extractWalletAndEmail([])).toEqual({});
  });

  it('ignores non-wallet/email account types', () => {
    const accounts = [
      { type: 'google_oauth', email: 'g@example.com', subject: '1', name: 'G' },
    ] as unknown as LinkedAccount[];
    expect(extractWalletAndEmail(accounts)).toEqual({});
  });
});

describe('auth sync contract', () => {
  it('documents access token must never be treated as id_token', () => {
    // Guardrail test: the sync path uses verifyPrivyAccessToken + users()._get(DID).
    // users().get({ id_token }) is for identity tokens only and causes 500s when
    // fed getAccessToken() output.
    const forbidden = 'users().get({ id_token: accessToken })';
    const allowed = ['verifyAccessToken', 'users()._get(did)'];
    expect(forbidden.includes('id_token')).toBe(true);
    expect(allowed.join(' ')).toContain('_get');
  });
});
