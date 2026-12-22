import { useEffect, useRef } from 'react'
import { Alert, Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useSendMessage } from '../api/queries.js'

const MessageForm = ({ channelId }) => {
  const inputRef = useRef(null)
  const { mutate, isPending, isError, isSuccess } = useSendMessage()
  const form = useForm({
    mode: 'controlled',
    initialValues: { body: '' },
  })

  const body = form.values.body.trim()
  const canSend = Boolean(body && channelId) && !isPending

  useEffect(() => {
    if (isSuccess) {
      inputRef.current?.focus()
    }
  }, [isSuccess])

  const handleSubmit = () => {
    if (!canSend) {
      return
    }
    // El texto solo se borra si el servidor confirma el mensaje
    mutate({ body, channelId }, {
      onSuccess: () => form.reset(),
    })
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      {isError && (
        <Alert color="red" variant="light" mb="xs">
          No se pudo confirmar el envío. Revisa la conexión e inténtalo de nuevo
        </Alert>
      )}
      <Group gap="xs" wrap="nowrap">
        <TextInput
          ref={inputRef}
          flex={1}
          placeholder="Escribe un mensaje..."
          aria-label="Nuevo mensaje"
          autoComplete="off"
          autoFocus
          readOnly={isPending}
          {...form.getInputProps('body')}
        />
        <Button type="submit" disabled={!canSend} loading={isPending}>Enviar</Button>
      </Group>
    </form>
  )
}

export default MessageForm
