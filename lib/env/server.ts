import { getPublicEnvironment, type PublicEnvironment } from './public'

export interface ServerEnvironment extends PublicEnvironment {
  APP_URL: string
  APP_TIMEZONE: string
}

export function getServerEnvironment(): ServerEnvironment {
  const publicEnvironment = getPublicEnvironment()
  const appUrl = process.env.APP_URL?.trim() || 'http://localhost:3000'
  const appTimezone = process.env.APP_TIMEZONE?.trim() || 'Asia/Manila'

  try {
    new URL(appUrl)
  } catch {
    throw new Error(
      'Invalid server environment variable: APP_URL. See .env.example.'
    )
  }

  try {
    new Intl.DateTimeFormat('en-US', { timeZone: appTimezone })
  } catch {
    throw new Error(
      'Invalid server environment variable: APP_TIMEZONE. See .env.example.'
    )
  }

  return {
    ...publicEnvironment,
    APP_URL: appUrl,
    APP_TIMEZONE: appTimezone,
  }
}
