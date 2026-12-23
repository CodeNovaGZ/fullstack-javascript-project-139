import { useEffect, useRef } from 'react'
import { ScrollArea, Text } from '@mantine/core'

const MessagesList = ({ messages }) => {
  const viewportRef = useRef(null)
  const lastMessageId = messages.at(-1)?.id

  // Baja al final al llegar un mensaje o al cambiar de canal
  useEffect(() => {
    const viewport = viewportRef.current
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight
    }
  }, [lastMessageId])

  return (
    <ScrollArea flex={1} mih={0} py="sm" viewportRef={viewportRef}>
      {messages.map(({ id, username, body }) => (
        <Text key={id} mb={4} style={{ wordBreak: 'break-word' }}>
          <b>{username}</b>
          {': '}
          {body}
        </Text>
      ))}
    </ScrollArea>
  )
}

export default MessagesList
