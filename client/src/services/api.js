const API_BASE = 'http://localhost:5206/api'

async function request(url, { method = 'GET', body = null, headers = {} } = {}) {
  const opts = { method, headers: { 'Content-Type': 'application/json', ...headers } }
  if (body) opts.body = JSON.stringify(body)
  const res = await fetch((API_BASE ? API_BASE + url : url), opts)
  if (!res.ok) {
    const text = await res.text()
    const err = new Error(`API error ${res.status}: ${text}`)
    err.status = res.status
    err.body = text
    throw err
  }
  const ct = res.headers.get('content-type') || ''
  if (ct.includes('application/json')) return res.json()
  return res.text()
}

export default { request }
