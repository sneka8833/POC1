export interface SauceDemoCredentials {
  readonly username: string;
  readonly password: string;
}

function isNonEmpty(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function getSauceDemoCredentials(
  environment: NodeJS.ProcessEnv = process.env,
): SauceDemoCredentials {
  const username = environment.SAUCEDEMO_USERNAME;
  const password = environment.SAUCEDEMO_PASSWORD;

  if (!isNonEmpty(username) || !isNonEmpty(password)) {
    const missingVariables = [
      !isNonEmpty(username) && 'SAUCEDEMO_USERNAME',
      !isNonEmpty(password) && 'SAUCEDEMO_PASSWORD',
    ].filter((name): name is string => typeof name === 'string');

    throw new Error(
      `Missing or empty required environment variable(s): ${missingVariables.join(', ')}.`,
    );
  }

  return { username, password };
}
