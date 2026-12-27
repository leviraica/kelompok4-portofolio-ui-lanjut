
/* global process */
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const PORT = process.env.PORT || 3001
const DIR = path.dirname(fileURLToPath(import.meta.url))
const PROJECTS_FILE = path.join(DIR, 'db.json')
const MEMBERS_FILE = path.join(DIR, 'members.json')

// Login aktif kalau server dijalankan dengan ADMIN_PASSWORD.
const ADMIN_USER = process.env.ADMIN_USER || 'admin'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''
const LOGIN_REQUIRED = ADMIN_PASSWORD !== ''

const tokens = new Set()

async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf-8'))
  } catch {
    return fallback
  }
}

async function writeJson(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2))
}

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  })
  res.end(body === undefined ? '' : JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => (raw += chunk))
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch (e) {
        reject(e)
      }
    })
    req.on('error', reject)
  })
}

function isAuthed(req) {
  if (!LOGIN_REQUIRED) return true
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  return tokens.has(token)
}

const text = (v) => String(v ?? '').trim()
const list = (v) => (Array.isArray(v) ? v.map(text).filter(Boolean) : [])
const validLink = (v) => v === '' || /^https?:\/\//i.test(v)
const validMedia = (v) => v === '' || /^https?:\/\//i.test(v) || v.startsWith('/')
const validEmail = (v) => v === '' || /^\S+@\S+\.\S+$/.test(v)
const validPhone = (v) => v === '' || /^[+\d\s().-]{7,20}$/.test(v)

function normalizeMedia(v) {
  const cleaned = text(v).replace(/\\/g, '/')
  if (!cleaned) return ''
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith('/')) return cleaned
  return `/${cleaned}`
}

function normalizeProject(p) {
  return {
    id: p.id,
    title: text(p.title),
    summary: text(p.summary),
    category: text(p.category),
    tech: list(p.tech),
    background: text(p.background),
    objective: text(p.objective),
    features: list(p.features),
    contribution: text(p.contribution),
    image: normalizeMedia(p.image),
  }
}

function cleanProject(input) {
  const { id: _ignored, ...rest } = normalizeProject({ id: 0, ...input })
  return rest
}

// Bentuk lengkap data anggota.
function normalizeMember(m) {
  return {
    id: m.id,
    name: text(m.name),
    role: text(m.role),
    studyProgram: text(m.studyProgram),
    university: text(m.university),
    bio: text(m.bio),
    interests: list(m.interests),
    skills: list(m.skills),
    email: text(m.email),
    phone: text(m.phone),
    linkedin: text(m.linkedin),
    github: text(m.github),
    website: text(m.website),
    photo: normalizeMedia(m.photo),
  }
}

function cleanMember(input) {
  const { id: _ignored, ...rest } = normalizeMember({ id: 0, ...input })
  return rest
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204)

  const url = new URL(req.url, `http://${req.headers.host}`)

  try {
    // ---------- LOGIN ----------
    if (url.pathname === '/api/login') {
      if (req.method !== 'POST') {
        return send(res, 405, { message: 'Metode tidak didukung' })
      }

      if (!LOGIN_REQUIRED) {
        return send(res, 400, { message: 'Login belum diaktifkan di server' })
      }

      const { username, password } = await readBody(req)

      if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
        const token = crypto.randomUUID()
        tokens.add(token)
        return send(res, 200, { token })
      }

      return send(res, 401, { message: 'Username atau password salah' })
    }

    // ---------- PROYEK dan ANGGOTA ----------
    const match = url.pathname.match(/^\/api\/(projects|members)(?:\/(\d+))?$/)
    if (!match) return send(res, 404, { message: 'Alamat tidak ditemukan' })

    const resource = match[1]
    const id = match[2] ? Number(match[2]) : null
    const file = resource === 'projects' ? PROJECTS_FILE : MEMBERS_FILE
    const items = await readJson(file, [])
    const shape = resource === 'members' ? normalizeMember : normalizeProject

    // Membaca data terbuka untuk semua pengunjung.
    if (req.method === 'GET' && id === null) {
      return send(res, 200, items.map(shape))
    }

    if (req.method === 'GET') {
      const item = items.find((x) => x.id === id)
      return item
        ? send(res, 200, shape(item))
        : send(res, 404, { message: 'Data tidak ditemukan' })
    }

    // Mengubah data hanya untuk admin.
    if (!isAuthed(req)) {
      return send(res, 401, { message: 'Perlu login admin' })
    }

    // ----- Anggota: hanya bisa diubah -----
    if (resource === 'members') {
      if (req.method !== 'PUT' || id === null) {
        return send(res, 405, { message: 'Metode tidak didukung' })
      }

      const index = items.findIndex((m) => m.id === id)
      if (index === -1) {
        return send(res, 404, { message: 'Anggota tidak ditemukan' })
      }

      const data = cleanMember(await readBody(req))

      if (!data.name) {
        return send(res, 400, { message: 'Nama wajib diisi' })
      }

      if (!validEmail(data.email)) {
        return send(res, 400, { message: 'Format email tidak valid' })
      }

      if (!validPhone(data.phone)) {
        return send(res, 400, { message: 'Format nomor telepon tidak valid' })
      }

      if (!validLink(data.linkedin) || !validLink(data.github) || !validLink(data.website)) {
        return send(res, 400, {
          message: 'Tautan harus diawali http:// atau https://',
        })
      }

      if (!validMedia(data.photo)) {
        return send(res, 400, {
          message: 'Foto profil harus berupa URL http(s) atau path diawali /',
        })
      }

      items[index] = { id, ...data }
      await writeJson(file, items)
      return send(res, 200, items[index])
    }

    // ----- Proyek: tambah, ubah, hapus -----
    if (req.method === 'POST' && id === null) {
      const data = cleanProject(await readBody(req))

      if (!data.title || !data.category) {
        return send(res, 400, {
          message: 'Judul dan kategori wajib diisi',
        })
      }

      if (!validMedia(data.image)) {
        return send(res, 400, {
          message: 'Gambar proyek harus berupa URL http(s) atau path diawali /',
        })
      }

      const created = {
        id: items.reduce((max, p) => Math.max(max, p.id), 0) + 1,
        ...data,
      }

      items.push(created)
      await writeJson(file, items)
      return send(res, 201, created)
    }

    if (req.method === 'PUT' && id !== null) {
      const index = items.findIndex((p) => p.id === id)

      if (index === -1) {
        return send(res, 404, { message: 'Proyek tidak ditemukan' })
      }

      const data = cleanProject(await readBody(req))

      if (!data.title || !data.category) {
        return send(res, 400, {
          message: 'Judul dan kategori wajib diisi',
        })
      }

      if (!validMedia(data.image)) {
        return send(res, 400, {
          message: 'Gambar proyek harus berupa URL http(s) atau path diawali /',
        })
      }

      items[index] = { id, ...data }
      await writeJson(file, items)
      return send(res, 200, items[index])
    }

    if (req.method === 'DELETE' && id !== null) {
      const index = items.findIndex((p) => p.id === id)

      if (index === -1) {
        return send(res, 404, { message: 'Proyek tidak ditemukan' })
      }

      items.splice(index, 1)
      await writeJson(file, items)
      return send(res, 200, { message: 'Proyek dihapus' })
    }

    return send(res, 405, { message: 'Metode tidak didukung' })
  } catch {
    return send(res, 500, {
      message: 'Terjadi kesalahan pada server',
    })
  }
})

server.listen(PORT, () => {
  console.log(`API berjalan di http://localhost:${PORT}/api/projects`)
  console.log(
    LOGIN_REQUIRED
      ? 'Login admin: AKTIF'
      : 'Login admin: belum aktif (jalankan dengan ADMIN_PASSWORD untuk mengaktifkan)',
  )
})
