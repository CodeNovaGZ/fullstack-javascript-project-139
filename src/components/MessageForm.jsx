import { Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'

const MessageForm = () => {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { body: '' },
  })

  // El envío (POST /messages + evento newMessage del socket) se conecta
  // en el paso de websockets
  const handleSubmit = () => {}

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Group gap="xs" wrap="nowrap">
        <TextInput
          flex={1}
          placeholder="Escribe un mensaje..."
          aria-label="Nuevo mensaje"
          autoComplete="off"
          key={form.key('body')}
          {...form.getInputProps('body')}
        />
        <Button type="submit">Enviar</Button>
      </Group>
    </form>
  )
}

export default MessageForm
