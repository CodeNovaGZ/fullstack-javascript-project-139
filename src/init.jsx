import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import App from './App.jsx'
import {
  addChannel, addMessage, queryKeys, refreshQuery, removeChannel, renameChannel,
} from './api/queries.js'
import resources from './locales/index.js'
import useUiStore from './store/uiStore.js'

const subscribe = (socket, queryClient) => {
  const { setConnected } = useUiStore.getState()

  socket.on('connect', () => {
    setConnected(true)
    // Socket.IO no reenvía los eventos perdidos durante un corte
    refreshQuery(queryClient, queryKeys.channels)
    refreshQuery(queryClient, queryKeys.messages)
  })
  socket.on('disconnect', () => setConnected(false))
  socket.on('connect_error', () => setConnected(false))
  socket.on('newMessage', (message) => addMessage(queryClient, message))
  socket.on('newChannel', (channel) => addChannel(queryClient, channel))
  socket.on('renameChannel', (channel) => renameChannel(queryClient, channel))
  socket.on('removeChannel', (channel) => removeChannel(queryClient, channel))
}

const createI18n = async () => {
  const i18n = i18next.createInstance()

  // Idioma fijo: no se detecta el del navegador
  await i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    // React ya escapa los valores al mostrarlos
    interpolation: { escapeValue: false },
  })

  return i18n
}

const init = async (socket) => {
  const i18n = await createI18n()
  const queryClient = new QueryClient()
  subscribe(socket, queryClient)

  return (
    <I18nextProvider i18n={i18n}>
      <MantineProvider>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </MantineProvider>
    </I18nextProvider>
  )
}

export default init
