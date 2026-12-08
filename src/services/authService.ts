import { devAuthRepository } from './auth/devAuthRepository'
import { backendAuthRepository } from './auth/backendAuthRepository'
import type { AuthRepository } from './auth/types'
import type { AuthUser, LoginCredentials, RegisterData, Capability } from './auth/types'
import { AuthError } from './auth/types'
import { migrateStorageKeys } from '../utils/storageMigration'

export const AUTH_STORAGE_KEY = 'damyra_auth'
export const USER_STORAGE_KEY = 'damyra_user'
if (typeof window !== 'undefined') migrateStorageKeys([
  { oldKey: 'oyoconnect_auth', newKey: AUTH_STORAGE_KEY },
  { oldKey: 'oyoconnect_user', newKey: USER_STORAGE_KEY },
])
export const AUTH_PROVIDER = import.meta.env.VITE_AUTH_PROVIDER === 'dev' ? 'dev' : 'backend'

export type { AuthUser, Capability, LoginCredentials, RegisterData }

class AuthService {
  private repository: AuthRepository = AUTH_PROVIDER === 'dev' ? devAuthRepository : backendAuthRepository

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    return this.repository.login(credentials)
  }

  async register(data: RegisterData): Promise<AuthUser> {
    return this.repository.register(data)
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    return this.repository.getCurrentUser()
  }

  async logout(): Promise<void> {
    await this.repository.logout()
  }

  async updateProfile(data: Partial<AuthUser>): Promise<AuthUser | null> {
    const user = await this.repository.getCurrentUser()
    if (!user) return null
    return this.repository.updateProfile(user.id, data)
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const user = await this.repository.getCurrentUser()
    if (!user) throw new AuthError('NO_ACCOUNT', 'No authenticated user')
    await this.repository.changePassword(user.id, currentPassword, newPassword)
  }

  async refreshUser(): Promise<AuthUser | null> {
    return this.repository.refreshSession()
  }

  async upgradeToBusinessOwner(): Promise<{ success: boolean; message: string }> {
    const user = await this.repository.getCurrentUser()
    if (!user) {
      return { success: false, message: 'No authenticated user' }
    }
    try {
      await this.repository.updateProfile(user.id, {
        role: 'business_owner',
        capabilities: Array.from(new Set<Capability>([...user.capabilities, 'business_owner'])),
      })
      return { success: true, message: 'Account upgraded to business owner' }
    } catch (err) {
      return { success: false, message: err instanceof Error ? err.message : 'Upgrade failed' }
    }
  }

  async upgradeToServiceProvider(): Promise<{ success: boolean; message: string }> {
    const user = await this.repository.getCurrentUser()
    if (!user) {
      return { success: false, message: 'No authenticated user' }
    }
    try {
      await this.repository.updateProfile(user.id, {
        role: 'service_provider',
        capabilities: Array.from(new Set<Capability>([...user.capabilities, 'service_provider'])),
      })
      return { success: true, message: 'Account upgraded to service provider' }
    } catch (err) {
      return { success: false, message: err instanceof Error ? err.message : 'Upgrade failed' }
    }
  }

  async forgotPassword(data: { email: string }): Promise<{ success: boolean; message: string }> {
    return this.repository.forgotPassword(data)
  }

  async resetPassword(data: { token: string; password: string; confirmPassword: string }): Promise<{ success: boolean; message: string }> {
    return this.repository.resetPassword(data)
  }
}

export const authService = new AuthService()
