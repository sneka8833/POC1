import { getSauceDemoCredentials } from '../../src/support/environment.js';

export interface AvailableAccountProfile {
  readonly status: 'available';
  readonly username: string;
  readonly password: string;
}

export interface UnavailableAccountProfile {
  readonly status: 'unavailable';
  readonly missingData: readonly string[];
  readonly reason: string;
}

export type AccountProfile =
  | AvailableAccountProfile
  | UnavailableAccountProfile;

export function getStandardUserAccount(
  environment: NodeJS.ProcessEnv = process.env,
): AvailableAccountProfile {
  return {
    status: 'available',
    ...getSauceDemoCredentials(environment),
  };
}

export const lockedOutUserAccount: UnavailableAccountProfile = {
  status: 'unavailable',
  missingData: ['approved locked-out account username'],
  reason:
    'No approved environment-variable source is defined for the locked-out username. Configure one before using this profile; do not hard-code it.',
};
