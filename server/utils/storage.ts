import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Get the directory name properly in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Path to data directory - adjusting to project root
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

export const getNews = () => {
  if (!fs.existsSync(newsFile)) {
    return []
  }
  const data = fs.readFileSync(newsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveNews = (news: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(newsFile, JSON.stringify(news, null, 4), 'utf-8')
}

export const getEvents = () => {
  if (!fs.existsSync(eventsFile)) {
    return []
  }
  const data = fs.readFileSync(eventsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveEvents = (events: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(eventsFile, JSON.stringify(events, null, 4), 'utf-8')
}

export const getGallery = () => {
  if (!fs.existsSync(galleryFile)) {
    return []
  }
  const data = fs.readFileSync(galleryFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveGallery = (gallery: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(galleryFile, JSON.stringify(gallery, null, 4), 'utf-8')
}

export const getParticipations = () => {
  if (!fs.existsSync(participationsFile)) {
    return []
  }
  const data = fs.readFileSync(participationsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveParticipations = (participations: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(participationsFile, JSON.stringify(participations, null, 4), 'utf-8')
}

export const getPartners = () => {
  if (!fs.existsSync(partnersFile)) {
    return []
  }
  const data = fs.readFileSync(partnersFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const savePartners = (partners: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(partnersFile, JSON.stringify(partners, null, 4), 'utf-8')
}

export const getContacts = () => {
  if (!fs.existsSync(contactsFile)) {
    return []
  }
  const data = fs.readFileSync(contactsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveContacts = (contacts: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 4), 'utf-8')
}

export const getStats = () => {
  if (!fs.existsSync(statsFile)) {
    return [
      { value: '200+', label: 'Membres actifs' },
      { value: '15+', label: 'Projets réalisés' },
      { value: '3', label: 'Ans d\'action' }
    ]
  }
  const data = fs.readFileSync(statsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveStats = (stats: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(statsFile, JSON.stringify(stats, null, 4), 'utf-8')
}

export const getUsers = () => {
  let users: any[] = []
  if (fs.existsSync(usersFile)) {
    const data = fs.readFileSync(usersFile, 'utf-8')
    try {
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
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 4), 'utf-8')
}

export const getTeam = () => {
  if (!fs.existsSync(teamFile)) {
    return []
  }
  const data = fs.readFileSync(teamFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveTeam = (team: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(teamFile, JSON.stringify(team, null, 4), 'utf-8')
}

export const getHistory = () => {
  if (!fs.existsSync(historyFile)) {
    return []
  }
  const data = fs.readFileSync(historyFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveHistory = (history: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(historyFile, JSON.stringify(history, null, 4), 'utf-8')
}

export const getInvitations = () => {
  if (!fs.existsSync(invitationsFile)) {
    return []
  }
  const data = fs.readFileSync(invitationsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return []
  }
}

export const saveInvitations = (invitations: any[]) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(invitationsFile, JSON.stringify(invitations, null, 4), 'utf-8')
}

export const getTerms = () => {
  if (!fs.existsSync(termsFile)) {
    return { title: '', lastUpdated: '', sections: [] }
  }
  const data = fs.readFileSync(termsFile, 'utf-8')
  try {
    return JSON.parse(data)
  } catch (e) {
    return { title: '', lastUpdated: '', sections: [] }
  }
}

export const saveTerms = (terms: any) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(termsFile, JSON.stringify(terms, null, 4), 'utf-8')
}

