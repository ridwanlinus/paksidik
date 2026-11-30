// Sesi disimpan backend di cookie httpOnly, jadi frontend hanya bertanya status.

export async function cekSesi() {
  try {
    const res = await fetch('/api/auth/me')
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function login(username, password) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Login gagal.')
  return data
}

export async function logout() {
  try {
    await fetch('/api/auth/logout', { method: 'POST' })
  } catch {
    // Abaikan: cookie tetap dihapus saat sesi kedaluwarsa.
  }
}
