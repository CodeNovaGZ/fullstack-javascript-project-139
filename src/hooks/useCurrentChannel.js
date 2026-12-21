import { useChannels } from '../api/queries.js'
import useUiStore from '../store/uiStore.js'

// Canal actual = el elegido en el store de la UI; si no hay ninguno
// (o ya no existe), el primero de la lista ("general")
const useCurrentChannel = () => {
  const { data: channels = [] } = useChannels()
  const currentChannelId = useUiStore((state) => state.currentChannelId)

  return channels.find(({ id }) => id === currentChannelId) ?? channels[0] ?? null
}

export default useCurrentChannel
