import { useQuery } from '@tanstack/react-query'
import request from './client.js'

// Las keys identifican los datos en el caché de TanStack Query;
// los eventos del socket actualizarán estas mismas keys con setQueryData
export const queryKeys = {
  channels: ['channels'],
  messages: ['messages'],
}

export const useChannels = () => useQuery({
  queryKey: queryKeys.channels,
  queryFn: () => request('GET', '/channels'),
})

// El servidor devuelve los mensajes de todos los canales: se filtran en el cliente
export const useMessages = () => useQuery({
  queryKey: queryKeys.messages,
  queryFn: () => request('GET', '/messages'),
})
