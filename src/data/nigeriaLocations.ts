import type { Location } from '../types/business'

/**
 * Nigeria's 36 States + Federal Capital Territory (FCT)
 * Each state has LGAs (Local Government Areas) - 774 total across Nigeria
 * FCT has 6 Area Councils
 * Source: Official Nigerian government data
 */

export const nigerianStates: Location[] = [
  // North Central
  { id: 'benue', name: 'Benue', tagline: 'Explore businesses in Benue' },
  { id: 'kogi', name: 'Kogi', tagline: 'Explore businesses in Kogi' },
  { id: 'kwara', name: 'Kwara', tagline: 'Explore businesses in Kwara' },
  { id: 'nasarawa', name: 'Nasarawa', tagline: 'Explore businesses in Nasarawa' },
  { id: 'niger', name: 'Niger', tagline: 'Explore businesses in Niger' },
  { id: 'plateau', name: 'Plateau', tagline: 'Explore businesses in Plateau' },
  { id: 'fct', name: 'Federal Capital Territory', tagline: 'Explore businesses in FCT' },

  // North East
  { id: 'adamawa', name: 'Adamawa', tagline: 'Explore businesses in Adamawa' },
  { id: 'bauchi', name: 'Bauchi', tagline: 'Explore businesses in Bauchi' },
  { id: 'borno', name: 'Borno', tagline: 'Explore businesses in Borno' },
  { id: 'gombe', name: 'Gombe', tagline: 'Explore businesses in Gombe' },
  { id: 'taraba', name: 'Taraba', tagline: 'Explore businesses in Taraba' },
  { id: 'yobe', name: 'Yobe', tagline: 'Explore businesses in Yobe' },

  // North West
  { id: 'jigawa', name: 'Jigawa', tagline: 'Explore businesses in Jigawa' },
  { id: 'kaduna', name: 'Kaduna', tagline: 'Explore businesses in Kaduna' },
  { id: 'kano', name: 'Kano', tagline: 'Explore businesses in Kano' },
  { id: 'katsina', name: 'Katsina', tagline: 'Explore businesses in Katsina' },
  { id: 'kebbi', name: 'Kebbi', tagline: 'Explore businesses in Kebbi' },
  { id: 'sokoto', name: 'Sokoto', tagline: 'Explore businesses in Sokoto' },
  { id: 'zamfara', name: 'Zamfara', tagline: 'Explore businesses in Zamfara' },

  // South East
  { id: 'abia', name: 'Abia', tagline: 'Explore businesses in Abia' },
  { id: 'anambra', name: 'Anambra', tagline: 'Explore businesses in Anambra' },
  { id: 'ebonyi', name: 'Ebonyi', tagline: 'Explore businesses in Ebonyi' },
  { id: 'enugu', name: 'Enugu', tagline: 'Explore businesses in Enugu' },
  { id: 'imo', name: 'Imo', tagline: 'Explore businesses in Imo' },

  // South South
  { id: 'akwa-ibom', name: 'Akwa Ibom', tagline: 'Explore businesses in Akwa Ibom' },
  { id: 'bayelsa', name: 'Bayelsa', tagline: 'Explore businesses in Bayelsa' },
  { id: 'cross-river', name: 'Cross River', tagline: 'Explore businesses in Cross River' },
  { id: 'delta', name: 'Delta', tagline: 'Explore businesses in Delta' },
  { id: 'edo', name: 'Edo', tagline: 'Explore businesses in Edo' },
  { id: 'rivers', name: 'Rivers', tagline: 'Explore businesses in Rivers' },

  // South West
  { id: 'ekiti', name: 'Ekiti', tagline: 'Explore businesses in Ekiti' },
  { id: 'lagos', name: 'Lagos', tagline: 'Explore businesses in Lagos' },
  { id: 'ogun', name: 'Ogun', tagline: 'Explore businesses in Ogun' },
  { id: 'ondo', name: 'Ondo', tagline: 'Explore businesses in Ondo' },
  { id: 'osun', name: 'Osun', tagline: 'Explore businesses in Osun' },
  { id: 'oyo', name: 'Oyo', tagline: 'Explore businesses in Oyo' },
]

// For backward compatibility - export as 'locations'
export const locations = nigerianStates

/**
 * Get LGA names for each state/FCT.
 * Note: This is a simplified subset. Full data would be 774 LGAs + 6 Area Councils.
 * Complete data should be loaded from the backend API.
 */
export const townsByLocation: Record<string, string[]> = {
  // North Central - Major cities/LGAs
  benue: ['Makurdi', 'Gboko', 'Otukpo', 'Katsina-Ala', 'Vandeikya', 'Ugboju'],
  kogi: ['Lokoja', 'Okene', 'Kabba', 'Ankpa', 'Idah', 'Ajaokuta'],
  kwara: ['Ilorin', 'Offa', 'Omu-Aran', 'Lafiagi', 'Patigi', 'Igbaja'],
  nasarawa: ['Lafia', 'Keffi', 'Akwanga', 'Doma', 'Nasarawa-Eggon', 'Wamba'],
  niger: ['Minna', 'Bida', 'Kontagora', 'Suleja', 'Lapai', 'Mokwa'],
  plateau: ['Jos', 'Barkin Ladi', 'Pankshin', 'Shendam', 'Langtang', 'Mangu'],
  fct: ['Abuja Municipal', 'Bwari', 'Gwagwalada', 'Kuje', 'Kwali', 'Abaji'],

  // North East
  adamawa: ['Yola', 'Numan', 'Mubi', 'Ganye', 'Gombi', 'Michika'],
  bauchi: ['Bauchi', 'Azare', 'Misau', 'Jama\'are', 'Dass', 'Toro'],
  borno: ['Maiduguri', 'Biu', 'Bama', 'Gwoza', 'Dikwa', 'Konduga'],
  gombe: ['Gombe', 'Kaltungo', 'Bajoga', 'Dukku', 'Nafada', 'Yamaltu'],
  taraba: ['Jalingo', 'Wukari', 'Takum', 'Zing', 'Sardauna', 'Bali'],
  yobe: ['Damaturu', 'Potiskum', 'Gashua', 'Nguru', 'Fika', 'Geidam'],

  // North West
  jigawa: ['Dutse', 'Hadejia', 'Gumel', 'Kazaure', 'Ringim', 'Birnin Kudu'],
  kaduna: ['Kaduna', 'Zaria', 'Kafanchan', 'Kachia', 'Kagarko', 'Makarfi'],
  kano: ['Kano Municipal', 'Fagge', 'Dala', 'Gwale', 'Nassarawa', 'Tarauni'],
  katsina: ['Katsina', 'Daura', 'Funtua', 'Malumfashi', 'Musawa', 'Kankia'],
  kebbi: ['Birnin Kebbi', 'Argungu', 'Yauri', 'Zuru', 'Jega', 'Koko'],
  sokoto: ['Sokoto', 'Wamakko', 'Tambuwal', 'Illela', 'Gwadabawa', 'Sabon Birni'],
  zamfara: ['Gusau', 'Kaura Namoda', 'Talata Mafara', 'Bungudu', 'Maru', 'Anka'],

  // South East
  abia: ['Umuahia', 'Aba', 'Ohafia', 'Bende', 'Ikwuano', 'Arochukwu'],
  anambra: ['Awka', 'Onitsha', 'Nnewi', 'Ekwulobia', 'Ogidi', 'Ihiala'],
  ebonyi: ['Abakaliki', 'Afikpo', 'Onueke', 'Uburu', 'Ishielu', 'Ezza'],
  enugu: ['Enugu', 'Nsukka', 'Oji River', 'Udi', 'Awgu', 'Enugu East'],
  imo: ['Owerri', 'Orlu', 'Okigwe', 'Mbaise', 'Oguta', 'Ohaji-Egbema'],

  // South South
  'akwa-ibom': ['Uyo', 'Eket', 'Ikot Ekpene', 'Ikot Abasi', 'Etinan', 'Abak'],
  bayelsa: ['Yenagoa', 'Brass', 'Sagbama', 'Nembe', 'Kolokuma', 'Southern Ijaw'],
  'cross-river': ['Calabar', 'Ogoja', 'Ikom', 'Obudu', 'Bekwarra', 'Obanliku'],
  delta: ['Asaba', 'Warri', 'Sapele', 'Agbor', 'Ughelli', 'Ozoro'],
  edo: ['Benin City', 'Auchi', 'Ekpoma', 'Uromi', 'Igarra', 'Sabongida-Ora'],
  rivers: ['Port Harcourt', 'Obio-Akpor', 'Ahoada', 'Buguma', 'Bonny', 'Omoku'],

  // South West
  ekiti: ['Ado-Ekiti', 'Ikere', 'Ijero', 'Aramoko', 'Oye', 'Emure'],
  lagos: ['Ikeja', 'Lagos Island', 'Lagos Mainland', 'Surulere', 'Apapa', 'Eti-Osa', 'Epe', 'Ikorodu', 'Badagry', 'Agege', 'Mushin', 'Oshodi-Isolo', 'Somolu', 'Kosofe', 'Alimosho', 'Ifako-Ijaiye', 'Ojo', 'Amuwo-Odofin', 'Ajeromi-Ifelodun'],
  ogun: ['Abeokuta', 'Ijebu-Ode', 'Sagamu', 'Ifo', 'Ota', 'Ilishan'],
  ondo: ['Akure', 'Ondo', 'Owo', 'Ikare', 'Okitipupa', 'Ore'],
  osun: ['Osogbo', 'Ile-Ife', 'Ilesa', 'Ede', 'Iwo', 'Ejigbo'],
  oyo: ['Ibadan', 'Oyo', 'Ogbomoso', 'Saki', 'Iseyin', 'Kishi', 'Eruwa', 'Lanlate', 'Igboora', 'Awe', 'Ilora', 'Fiditi', 'Jobele'],
}

/**
 * Bus stops / transport points / popular landmarks by state.
 * These are intended as user-friendly location selectors,
 * not as an official exhaustive government register.
 * Complete data should be loaded from the backend API.
 */
export const busStopsByLocation: Record<string, string[]> = {
  // North Central
  benue: ['Makurdi', 'Makurdi Park', 'Wurukum', 'Wadata', 'North Bank', 'High Level'],
  kogi: ['Lokoja', 'Lokoja Park', 'Ganaja', 'Felele', 'Kabba', 'Okene'],
  kwara: ['Ilorin', 'Ilorin Park', 'Post Office', 'Unity', 'Offa', 'Omu-Aran'],
  nasarawa: ['Lafia', 'Lafia Park', 'Keffi', 'Akwanga', 'Doma'],
  niger: ['Minna', 'Minna Park', 'Bida', 'Kontagora', 'Suleja'],
  plateau: ['Jos', 'Jos Park', 'Terminus', 'Barkin Ladi', 'Pankshin'],
  fct: ['Abuja', 'Wuse', 'Garki', 'Maitama', 'Asokoro', 'Gwagwalada', 'Bwari', 'Kuje'],

  // North East
  adamawa: ['Yola', 'Yola Park', 'Jimeta', 'Numan', 'Mubi'],
  bauchi: ['Bauchi', 'Bauchi Park', 'Azare', 'Misau', 'Jama\'are'],
  borno: ['Maiduguri', 'Maiduguri Park', 'Biu', 'Bama', 'Gwoza'],
  gombe: ['Gombe', 'Gombe Park', 'Kaltungo', 'Bajoga', 'Dukku'],
  taraba: ['Jalingo', 'Jalingo Park', 'Wukari', 'Takum', 'Zing'],
  yobe: ['Damaturu', 'Damaturu Park', 'Potiskum', 'Gashua', 'Nguru'],

  // North West
  jigawa: ['Dutse', 'Dutse Park', 'Hadejia', 'Gumel', 'Kazaure'],
  kaduna: ['Kaduna', 'Kaduna Park', 'Zaria', 'Kafanchan', 'Kachia'],
  kano: ['Kano', 'Kano Park', 'Bompai', 'Sabon Gari', 'Fagge', 'Dala'],
  katsina: ['Katsina', 'Katsina Park', 'Daura', 'Funtua', 'Malumfashi'],
  kebbi: ['Birnin Kebbi', 'Kebbi Park', 'Argungu', 'Yauri', 'Zuru'],
  sokoto: ['Sokoto', 'Sokoto Park', 'Wamakko', 'Tambuwal', 'Illela'],
  zamfara: ['Gusau', 'Gusau Park', 'Kaura Namoda', 'Talata Mafara', 'Bungudu'],

  // South East
  abia: ['Umuahia', 'Umuahia Park', 'Aba', 'Ohafia', 'Bende'],
  anambra: ['Awka', 'Awka Park', 'Onitsha', 'Nnewi', 'Ekwulobia'],
  ebonyi: ['Abakaliki', 'Abakaliki Park', 'Afikpo', 'Onueke', 'Uburu'],
  enugu: ['Enugu', 'Enugu Park', 'Nsukka', 'Oji River', 'Udi'],
  imo: ['Owerri', 'Owerri Park', 'Orlu', 'Okigwe', 'Mbaise'],

  // South South
  'akwa-ibom': ['Uyo', 'Uyo Park', 'Eket', 'Ikot Ekpene', 'Ikot Abasi'],
  bayelsa: ['Yenagoa', 'Yenagoa Park', 'Brass', 'Sagbama', 'Nembe'],
  'cross-river': ['Calabar', 'Calabar Park', 'Ogoja', 'Ikom', 'Obudu'],
  delta: ['Asaba', 'Asaba Park', 'Warri', 'Sapele', 'Agbor'],
  edo: ['Benin City', 'Benin Park', 'Auchi', 'Ekpoma', 'Uromi'],
  rivers: ['Port Harcourt', 'Port Harcourt Park', 'Obio-Akpor', 'Ahoada', 'Buguma'],

  // South West
  ekiti: ['Ado-Ekiti', 'Ado Park', 'Ikere', 'Ijero', 'Aramoko'],
  lagos: ['Ikeja', 'Ikeja Park', 'Ojota', 'Yaba', 'Surulere', 'Victoria Island', 'Lekki', 'Ajah', 'Ikorodu', 'Epe', 'Badagry', 'Agege', 'Oshodi', 'Mushin', 'Maryland', 'Ketu', 'Mile 2', 'Berger'],
  ogun: ['Abeokuta', 'Abeokuta Park', 'Ijebu-Ode', 'Sagamu', 'Ota', 'Ilishan'],
  ondo: ['Akure', 'Akure Park', 'Ondo', 'Owo', 'Ikare', 'Okitipupa'],
  osun: ['Osogbo', 'Osogbo Park', 'Ile-Ife', 'Ilesa', 'Ede', 'Iwo'],
  oyo: ['Ibadan', 'Ibadan Park', 'Mokola', 'Dugbe', 'Ring Road', 'Iwo Road', 'Bodija', 'Ogbomoso', 'Ogbomoso Park', 'Saki', 'Iseyin', 'Kishi'],
}

/**
 * Get one state/FCT by name.
 */
export function locationByName(name: string): Location | undefined {
  return nigerianStates.find(
    (location) =>
      location.name.toLowerCase() === name.toLowerCase(),
  )
}

/**
 * Get state/FCT by ID.
 */
export function locationById(id: string): Location | undefined {
  return nigerianStates.find((location) => location.id === id)
}

/**
 * Get towns/cities for a state/FCT.
 */
export function getTownsForLocation(locationId: string): string[] {
  return townsByLocation[locationId] || []
}

/**
 * Get bus stops for a state/FCT.
 */
export function getBusStopsForLocation(locationId: string): string[] {
  return busStopsByLocation[locationId] || []
}

/**
 * Get all state/FCT names.
 */
export function getAllLocationNames(): string[] {
  return nigerianStates.map((location) => location.name)
}

/**
 * Get areas for a location (alias for getTownsForLocation for backward compatibility).
 */
export function getAreasForLocation(locationName: string): string[] {
  const location = nigerianStates.find((l) => l.name === locationName)
  return location ? getTownsForLocation(location.id) : []
}

/**
 * Get all state/FCT IDs.
 */
export function getAllLocationIds(): string[] {
  return nigerianStates.map((location) => location.id)
}

/**
 * Get the center coordinates for a state/FCT (approximate).
 * Used for initial map positioning.
 */
export function getLocationCenter(locationId: string): { lat: number; lng: number } | undefined {
  const centers: Record<string, { lat: number; lng: number }> = {
    benue: { lat: 7.3369, lng: 8.7402 },
    kogi: { lat: 7.8023, lng: 6.7333 },
    kwara: { lat: 8.5000, lng: 4.5500 },
    nasarawa: { lat: 8.5200, lng: 8.5200 },
    niger: { lat: 9.6139, lng: 6.5466 },
    plateau: { lat: 9.8965, lng: 8.8583 },
    fct: { lat: 9.0765, lng: 7.3986 },

    adamawa: { lat: 9.3265, lng: 12.3984 },
    bauchi: { lat: 10.3158, lng: 9.8442 },
    borno: { lat: 11.8333, lng: 13.1500 },
    gombe: { lat: 10.2897, lng: 11.1674 },
    taraba: { lat: 8.8919, lng: 11.3697 },
    yobe: { lat: 12.0000, lng: 11.5000 },

    jigawa: { lat: 11.8000, lng: 9.3500 },
    kaduna: { lat: 10.5222, lng: 7.4383 },
    kano: { lat: 12.0022, lng: 8.5920 },
    katsina: { lat: 12.9870, lng: 7.6000 },
    kebbi: { lat: 12.4600, lng: 4.2000 },
    sokoto: { lat: 13.0600, lng: 5.2400 },
    zamfara: { lat: 12.1667, lng: 6.2333 },

    abia: { lat: 5.4527, lng: 7.5248 },
    anambra: { lat: 6.2108, lng: 6.9361 },
    ebonyi: { lat: 6.3249, lng: 8.1137 },
    enugu: { lat: 6.4584, lng: 7.5120 },
    imo: { lat: 5.4800, lng: 7.0300 },

    'akwa-ibom': { lat: 5.0381, lng: 7.9068 },
    bayelsa: { lat: 4.7500, lng: 6.0500 },
    'cross-river': { lat: 5.8700, lng: 8.3200 },
    delta: { lat: 5.7500, lng: 5.7500 },
    edo: { lat: 6.6400, lng: 5.6300 },
    rivers: { lat: 4.8156, lng: 7.0498 },

    ekiti: { lat: 7.6190, lng: 5.2200 },
    lagos: { lat: 6.5244, lng: 3.3792 },
    ogun: { lat: 7.1608, lng: 3.3483 },
    ondo: { lat: 7.1000, lng: 5.1500 },
    osun: { lat: 7.5629, lng: 4.5197 },
    oyo: { lat: 7.8500, lng: 3.9333 },
  }
  return centers[locationId]
}