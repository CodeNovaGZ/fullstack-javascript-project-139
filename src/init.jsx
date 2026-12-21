import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'

// eslint-disable-next-line no-unused-vars -- socket se usará al conectar los mensajes en tiempo real
const init = async (socket) => {
  const queryClient = new QueryClient()

  return (
    <MantineProvider>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </MantineProvider>
  )
}

export default init
