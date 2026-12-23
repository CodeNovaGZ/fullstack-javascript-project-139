import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'
import {
  addChannel, addMessage, queryKeys, refreshQuery, removeChannel, renameChannel,
} from './api/queries.js'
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

const init = async (socket) => {
  const queryClient = new QueryClient()
  subscribe(socket, queryClient)

  return (
    <MantineProvider>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </MantineProvider>
  )
}

export default init
