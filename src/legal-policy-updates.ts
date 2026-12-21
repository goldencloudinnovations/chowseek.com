export type LegalPolicyKey = 'terms' | 'privacy';

export interface LegalPolicyIndexEntry {
  revision: number;
  version: string;
  url: string;
  versionUrl: string;
}

export interface LegalPolicyIndex {
  schemaVersion: number;
  versionHash: string;
  lastUpdatedAt: string;
  notification: {
    id: string;
    updatedAt: string;
    title: string;
    body: string;
    policies: LegalPolicyKey[];
  };
  terms: LegalPolicyIndexEntry;
  privacy: LegalPolicyIndexEntry;
}

export interface LegalPolicyUpdateDecision {
  index: LegalPolicyIndex;
  versionHash: string;
  notificationId: string;
  shouldNotify: boolean;
  isFirstCheck: boolean;
}

/**
 * Fetch the lightweight legal-policy index (version numbers + SHA-256 hash only)
 * without downloading full policy documents or historical arrays.
 */
export async function checkForLegalPolicyUpdate(
  lastSeenHashOrId: string | null,
  indexUrl = '/legal/index.json',
): Promise<LegalPolicyUpdateDecision> {
  const response = await fetch(indexUrl, {
    cache: 'no-cache',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Unable to check legal policy index (${response.status})`);
  }

  const index = (await response.json()) as LegalPolicyIndex;
  const versionHash = index.versionHash;
  const notificationId = index.notification.id;
  const isFirstCheck = lastSeenHashOrId === null;

  return {
    index,
    versionHash,
    notificationId,
    isFirstCheck,
    shouldNotify:
      !isFirstCheck &&
      lastSeenHashOrId !== versionHash &&
      lastSeenHashOrId !== notificationId,
  };
}
