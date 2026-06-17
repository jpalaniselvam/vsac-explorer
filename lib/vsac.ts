import { SVSClient, UtilityClient } from '@cql-labs/vsac-api';

const VSAC_BASE_URL = 'https://vsac.nlm.nih.gov/vsac/svs';
const VSAC_UTILITY_URL = 'https://vsac.nlm.nih.gov';

export function createSVSClient(apiKey: string): SVSClient {
  return new SVSClient({ baseURL: VSAC_BASE_URL, apiKey });
}

export function createUtilityClient(): UtilityClient {
  return new UtilityClient(VSAC_UTILITY_URL);
}
