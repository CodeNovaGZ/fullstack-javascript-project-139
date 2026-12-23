import useAuthStore from '../store/authStore.js'

// Una petición sin respuesta en este tiempo se da por fallida
const REQUEST_TIMEOUT = 10_000

// Cliente HTTP común: añade el token JWT en el encabezado Authorization
// y cierra la sesión si el servidor responde 401 (token inválido o caducado,
// por ejemplo tras reiniciar el servidor, que guarda los usuarios en memoria)
const request = async (method, path, body) => {
  const { token, logOut } = useAuthStore.getState()

  const response = await fetch(`/api/v1${path}`, {
    method,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  if (response.status === 401) {
    logOut()
  }
  if (!response.ok) {
    throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status })
  }

  return response.json()
}

export default request
