import { NavLink, ScrollArea, Title } from '@mantine/core'
import { useChannels } from '../api/queries.js'
import useCurrentChannel from '../hooks/useCurrentChannel.js'
import useUiStore from '../store/uiStore.js'

const ChannelsList = () => {
  const { data: channels = [] } = useChannels()
  const currentChannel = useCurrentChannel()
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel)

  return (
    <>
      <Title order={4} mb="sm">Canales</Title>
      <ScrollArea flex={1}>
        {channels.map(({ id, name }) => (
          <NavLink
            key={id}
            component="button"
            label={`# ${name}`}
            active={id === currentChannel?.id}
            onClick={() => setCurrentChannel(id)}
          />
        ))}
      </ScrollArea>
    </>
  )
}

export default ChannelsList
