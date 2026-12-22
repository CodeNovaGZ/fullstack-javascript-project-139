import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import request from './client.js'
import useAuthStore from '../store/authStore.js'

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

// Descarta la carga en curso (su respuesta puede ser antigua) y pide los datos de nuevo.
// Hace falta cancelar a mano: invalidateQueries no reinicia una carga inicial
export const refreshQuery = async (queryClient, queryKey) => {
  await queryClient.cancelQueries({ queryKey })
  await queryClient.invalidateQueries({ queryKey })
}

// El autor recibe su mensaje dos veces (respuesta del POST y socket): se compara el id
export const addMessage = (queryClient, message) => {
  const queryKey = queryKeys.messages

  if (queryClient.isFetching({ queryKey }) > 0) {
    refreshQuery(queryClient, queryKey)
    return
  }

  queryClient.setQueryData(queryKey, (messages) => {
    if (!messages || messages.some(({ id }) => id === message.id)) {
      return messages
    }
    return [...messages, message]
  })
}

export const useSendMessage = () => {
  const queryClient = useQueryClient()
  const username = useAuthStore((state) => state.username)

  return useMutation({
    mutationFn: ({ body, channelId }) => request('POST', '/messages', { body, channelId, username }),
    // Sin conexión falla enseguida, en lugar de quedar en pausa.
    // No se reintenta solo: podría duplicar un mensaje que el servidor ya guardó
    networkMode: 'always',
    onSuccess: (message) => addMessage(queryClient, message),
  })
}
