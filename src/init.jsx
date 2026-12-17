import { MantineProvider } from '@mantine/core'
import App from './App.jsx'

// eslint-disable-next-line no-unused-vars -- socket se usará al conectar los mensajes en tiempo real
const init = async (socket) => {
  // aquí aparecerán la instancia de i18n, el cliente de peticiones y los stores

  return (
    <MantineProvider>
      <App />
    </MantineProvider>
  )
}

export default init
