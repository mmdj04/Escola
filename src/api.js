const API_URL = window.frappe_api_url || ''

async function frappeRequest(options) {
  const { url, method = 'POST', params = {}, body = null, headers = {} } = options
  
  let fullUrl = `${API_URL}/api/method/${url}`
  
  // Handle params for GET requests
  if (method === 'GET' && Object.keys(params).length > 0) {
    const queryString = new URLSearchParams(params).toString()
    fullUrl += `?${queryString}`
  }

  const fetchOptions = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Frappe-CSRF-Token': window.csrf_token || '',
      ...headers,
    },
    credentials: 'include',
  }

  if (body && method !== 'GET') {
    fetchOptions.body = JSON.stringify(body)
  }

  const response = await fetch(fullUrl, fetchOptions)
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw {
      status: response.status,
      message: error.message || 'Request failed',
      ...error,
    }
  }

  return response.json()
}

async function login(email, password) {
  return frappeRequest({
    url: 'login',
    body: { usr: email, pwd: password },
  })
}

async function logout() {
  return frappeRequest({
    url: 'logout',
  })
}

async function call(method, params = {}) {
  return frappeRequest({
    url: method,
    params,
  })
}

async function callPost(method, body = {}) {
  return frappeRequest({
    url: method,
    body,
  })
}

export { frappeRequest, login, logout, call, callPost, API_URL }
