export interface PublicEnvironment {
  NEXT_PUBLIC_APP_NAME: string
}

export function getPublicEnvironment(): PublicEnvironment {
  return {
    NEXT_PUBLIC_APP_NAME:
      process.env.NEXT_PUBLIC_APP_NAME?.trim() || 'FSUDO Institute',
  }
}
