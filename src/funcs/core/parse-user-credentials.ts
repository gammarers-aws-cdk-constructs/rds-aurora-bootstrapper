import { quietParse } from 'quiet-json-parser';
import { RdsAuroraBootstrapperValidateError } from './validate-errors';

/** Marks a credential string that is not JSON. A parsed `null` is a successful value. */
const INVALID_CREDENTIAL_JSON = Symbol('invalidCredentialJson');

/**
 * Username and password loaded from a Secrets Manager secret.
 */
export interface UserCredentials {
  /** PostgreSQL role name. */
  readonly username: string;
  /** Password assigned to the role. */
  readonly password: string;
}

/**
 * Parses a Secrets Manager secret string as database credentials.
 *
 * @param secretString - Raw secret string from Secrets Manager.
 * @param subject - Credential owner used in error messages, such as `Target user`.
 * @returns Username and password fields.
 * @throws RdsAuroraBootstrapperValidateError when the secret is missing, not JSON, or lacks string `username`/`password`.
 */
export const parseUserCredentials = (secretString: string | undefined, subject: string): UserCredentials => {
  if (secretString === undefined) {
    throw new RdsAuroraBootstrapperValidateError(`${subject} secret has no SecretString`);
  }

  const parsed = quietParse<unknown | typeof INVALID_CREDENTIAL_JSON>(secretString, {
    fallback: INVALID_CREDENTIAL_JSON,
  });
  // A unique symbol is the parse failure. `null` stays a successful JSON value.
  const value = parsed === INVALID_CREDENTIAL_JSON ? undefined : parsed;
  if (value === undefined) {
    throw new RdsAuroraBootstrapperValidateError(
      `${subject} secret must be a JSON object with username and password`,
    );
  }

  if (
    typeof value !== 'object'
    || value === null
    || !('username' in value)
    || !('password' in value)
  ) {
    throw new RdsAuroraBootstrapperValidateError(
      `${subject} secret must be a JSON object with username and password`,
    );
  }

  const { username, password } = value;
  if (typeof username !== 'string' || typeof password !== 'string') {
    throw new RdsAuroraBootstrapperValidateError(
      `${subject} secret username and password must be strings`,
    );
  }

  return { username, password };
};
