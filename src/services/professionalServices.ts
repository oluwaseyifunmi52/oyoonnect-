import { apiClient, ApiError, type ApiResponse } from './apiClient'
import { getGeographyChildren, getGeographyStates } from './geographyClient'

export interface GeographicLocation { _id?: string; id?: string | number; code: string; name: string; level: string; parentId?: string; parentCode?: string; stateCode?: string; type?: string; coordinates?: { latitude: number; longitude: number } }
export interface ServiceCategory { _id: string; name: string; slug: string; description?: string; regulated?: boolean; requiredCredentialTypes?: string[]; parentId?: string; sortOrder?: number }
export interface ProviderProfile { _id: string; businessName: string; description: string; category: string; skills: string[]; experienceYears: number; serviceAreas?: string[]; serviceAreaCodes?: string[]; stateCode?: string; lgaCode?: string; profileStatus: string; verificationStatus: string; isVerified: boolean; rating: number; reviewCount: number }
export interface ProviderService { _id: string; name: string; description: string; category: string; pricingType: 'fixed' | 'hourly' | 'daily' | 'negotiable'; price: number; duration?: string; requirements?: string; isActive: boolean; moderationStatus?: string; providerId?: ProviderProfile }
export interface ServiceRequestRecord { _id: string; title: string; description: string; status: string; proposedPrice: number; finalPrice?: number; quote?: { amount: number; message?: string; validUntil?: string }; location?: { state: string; lga: string; town: string; address: string }; serviceId?: { name?: string; category?: string }; clientId?: { name?: string }; providerId?: { businessName?: string } }

type ApiEnvelope<T> = ApiResponse<T> | T

function unwrap<T>(value: ApiEnvelope<T>): T {
  if (typeof value === 'object' && value !== null && 'success' in value && 'data' in value) {
    return value.success ? value.data : value as T
  }
  return value as T
}

export async function getLocationChildren(parentCode: string): Promise<GeographicLocation[]> {
  return getGeographyChildren(parentCode)
}

export async function getNigeriaStates(): Promise<GeographicLocation[]> {
  return getGeographyStates()
}

export async function getProfessionalCategories(): Promise<ServiceCategory[]> {
  const response = await apiClient.get<{ items: ServiceCategory[] }>('/marketplace/categories')
  return unwrap<{ items: ServiceCategory[] }>(response).items || []
}

export async function discoverProfessionalServices(params: Record<string, string>): Promise<{ items: ProviderService[]; total: number; totalPages: number }> {
  const query = new URLSearchParams(params)
  return unwrap(await apiClient.get<{ items: ProviderService[]; total: number; totalPages: number }>(`/marketplace/discovery?${query}`))
}

export async function getProfessionalService(id: string): Promise<ProviderService> {
  return unwrap(await apiClient.get<ProviderService>(`/marketplace/services/${encodeURIComponent(id)}`))
}

export async function getProviderProfile(): Promise<ProviderProfile | null> {
  try {
    return unwrap(await apiClient.get<ProviderProfile>('/marketplace/profile'))
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function createProviderProfile(data: Record<string, unknown>): Promise<ProviderProfile> {
  return unwrap(await apiClient.post<ProviderProfile>('/marketplace/profile', data))
}

export async function updateProviderProfile(data: Record<string, unknown>): Promise<ProviderProfile> {
  return unwrap(await apiClient.patch<ProviderProfile>('/marketplace/profile', data))
}

export async function getMyProviderServices(page = 1): Promise<{ items: ProviderService[]; total: number }> {
  return unwrap(await apiClient.get<{ items: ProviderService[]; total: number }>(`/marketplace/services?page=${page}&limit=50`))
}

export async function createProviderService(data: Record<string, unknown>): Promise<ProviderService> {
  return unwrap(await apiClient.post<ProviderService>('/marketplace/services', data))
}

export async function updateProviderService(id: string, data: Record<string, unknown>): Promise<ProviderService> {
  return unwrap(await apiClient.patch<ProviderService>(`/marketplace/services/${encodeURIComponent(id)}`, data))
}

export async function getClientServiceRequests(): Promise<{ items: ServiceRequestRecord[]; total: number }> {
  return unwrap(await apiClient.get<{ items: ServiceRequestRecord[]; total: number }>('/marketplace/requests?page=1&limit=50'))
}

export async function getProviderServiceRequests(): Promise<{ items: ServiceRequestRecord[]; total: number }> {
  return unwrap(await apiClient.get<{ items: ServiceRequestRecord[]; total: number }>('/marketplace/provider/requests?page=1&limit=50'))
}

export async function updateProviderRequest(id: string, status: string): Promise<ServiceRequestRecord> {
  return unwrap(await apiClient.patch<ServiceRequestRecord>(`/marketplace/requests/${encodeURIComponent(id)}/status`, { status }))
}

export async function sendProviderQuote(id: string, amount: number, message?: string): Promise<ServiceRequestRecord> {
  return unwrap(await apiClient.post<ServiceRequestRecord>(`/marketplace/requests/${encodeURIComponent(id)}/quote`, { amount, message }))
}

export async function respondServiceQuote(id: string, accepted: boolean): Promise<ServiceRequestRecord> {
  return unwrap(await apiClient.post<ServiceRequestRecord>(`/marketplace/requests/${encodeURIComponent(id)}/quote/decision`, { accepted }))
}

export async function submitServiceRequest(data: Record<string, unknown>, key: string): Promise<ServiceRequestRecord> {
  return unwrap(await apiClient.post<ServiceRequestRecord>('/marketplace/requests', data, { 'Idempotency-Key': key }))
}
