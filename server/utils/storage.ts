import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Get the directory name properly in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Path to data directory - adjusting to project root
// In development, process.cwd() is project root.
// In production (bundled), we need to ensure we can find the data dir.
const dataDir = path.resolve(process.cwd(), 'data')
const newsFile = path.join(dataDir, 'news.json')
const eventsFile = path.join(dataDir, 'events.json')
const galleryFile = path.join(dataDir, 'gallery.json')
const participationsFile = path.join(dataDir, 'participations.json')
const partnersFile = path.join(dataDir, 'partners.json')
const contactsFile = path.join(dataDir, 'contacts.json')
const statsFile = path.join(dataDir, 'stats.json')
const usersFile = path.join(dataDir, 'users.json')
const teamFile = path.join(dataDir, 'team.json')
const historyFile = path.join(dataDir, 'history.json')
const invitationsFile = path.join(dataDir, 'invitations.json')
const termsFile = path.join(dataDir, 'terms.json')

// Helper to safely write JSON
const safeWrite = (filePath: string, data: any) => {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf-8')
    return true
  } catch (error) {
    console.error(`[Storage] Failed to write to ${filePath}:`, error)
    return false
  }
}

export const getNews = () => {
  if (!fs.existsSync(newsFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(newsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveNews = (news: any[]) => {
  return safeWrite(newsFile, news)
}

export const getEvents = () => {
  if (!fs.existsSync(eventsFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(eventsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveEvents = (events: any[]) => {
  return safeWrite(eventsFile, events)
}

export const getGallery = () => {
  if (!fs.existsSync(galleryFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(galleryFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveGallery = (gallery: any[]) => {
  return safeWrite(galleryFile, gallery)
}

export const getParticipations = () => {
  if (!fs.existsSync(participationsFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(participationsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveParticipations = (participations: any[]) => {
  return safeWrite(participationsFile, participations)
}

export const getPartners = () => {
  if (!fs.existsSync(partnersFile)) {
    // Fallback for partners
    return [
      { id: 1, name: 'Mairie de Porto-Novo', logo: 'https://placehold.co/200x100/2E7D32/white?text=Mairie+Porto-Novo', website: 'https://villedemaitresse.bj' },
      { id: 2, name: 'Ministère de la Jeunesse', logo: 'https://placehold.co/200x100/2E7D32/white?text=MTFP', website: 'https://travail.gouv.bj' }
    ]
  }
  try {
    const data = fs.readFileSync(partnersFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const savePartners = (partners: any[]) => {
  return safeWrite(partnersFile, partners)
}

export const getContacts = () => {
  if (!fs.existsSync(contactsFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(contactsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveContacts = (contacts: any[]) => {
  return safeWrite(contactsFile, contacts)
}

export const getStats = () => {
  if (!fs.existsSync(statsFile)) {
    return [
      { value: '200+', label: 'Membres actifs' },
      { value: '15+', label: 'Projets réalisés' },
      { value: '3', label: 'Ans d\'action' }
    ]
  }
  try {
    const data = fs.readFileSync(statsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveStats = (stats: any[]) => {
  return safeWrite(statsFile, stats)
}

export const getUsers = () => {
  let users: any[] = []
  if (fs.existsSync(usersFile)) {
    try {
      const data = fs.readFileSync(usersFile, 'utf-8')
      users = JSON.parse(data)
    } catch (e) {
      users = []
    }
  }

  // Inject default admin from env
  const envEmail = process.env.ADMIN_EMAIL
  const envPass = process.env.ADMIN_PASSWORD
  const envName = process.env.ADMIN_NAME || 'Super'
  const envSurname = process.env.ADMIN_SURNAME || 'Admin'

  if (envEmail && envPass) {
    // Remove admin from file if it exists (we want ONLY env version)
    users = users.filter((u: any) => u.email !== envEmail)

    // Always inject admin from env at the beginning
    users.unshift({
      email: envEmail,
      name: envName,
      surname: envSurname,
      password: envPass,
      role: 'super_admin'
    })
  }

  return users
}

export const saveUsers = (users: any[]) => {
  return safeWrite(usersFile, users)
}

export const getTeam = () => {
  if (!fs.existsSync(teamFile)) {
    // Fallback team
    return [
      { id: 1, name: 'Président CJPN', role: 'Direction', bio: 'Engagé pour la jeunesse.' }
    ]
  }
  try {
    const data = fs.readFileSync(teamFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveTeam = (team: any[]) => {
  return safeWrite(teamFile, team)
}

export const getHistory = () => {
  if (!fs.existsSync(historyFile)) {
    // Fallback history
    return [
      { year: '2022', title: 'Création', description: 'Naissance du Creuset des Jeunes de Porto-Novo.' }
    ]
  }
  try {
    const data = fs.readFileSync(historyFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveHistory = (history: any[]) => {
  return safeWrite(historyFile, history)
}

export const getInvitations = () => {
  if (!fs.existsSync(invitationsFile)) {
    return []
  }
  try {
    const data = fs.readFileSync(invitationsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveInvitations = (invitations: any[]) => {
  return safeWrite(invitationsFile, invitations)
}

export const getTerms = () => {
  if (!fs.existsSync(termsFile)) {
    return { title: '', lastUpdated: '', sections: [] }
  }
  try {
    const data = fs.readFileSync(termsFile, 'utf-8')
    return JSON.parse(data)
  } catch (e) {
    return { title: '', lastUpdated: '', sections: [] }
  }
}

export const saveTerms = (terms: any) => {
  return safeWrite(termsFile, terms)
}

