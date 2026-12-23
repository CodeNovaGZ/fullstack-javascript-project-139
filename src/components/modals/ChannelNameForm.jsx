import { Alert, Button, Group, TextInput } from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useChannels } from '../../api/queries.js'

const normalize = (name) => name.trim().toLowerCase()

const validateLength = hasLength({ min: 3, max: 20 }, 'Debe tener entre 3 y 20 caracteres')

// Formulario común para crear y renombrar. channel: el canal que se renombra
const ChannelNameForm = ({
  channel, submitLabel, isPending, isError, onSubmit, onCancel,
}) => {
  const { data: channels = [] } = useChannels()

  const isNameTaken = (value) => channels.some(
    ({ id, name }) => id !== channel?.id && normalize(name) === normalize(value),
  )

  const form = useForm({
    mode: 'controlled',
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => validateLength(value)
        ?? (isNameTaken(value) ? 'Ya existe un canal con ese nombre' : null),
    },
  })

  const handleSubmit = ({ name }) => onSubmit(name.trim())

  const focusInput = () => form.getInputNode('name')?.focus()

  return (
    <form onSubmit={form.onSubmit(handleSubmit, focusInput)}>
      <TextInput
        label="Nombre del canal"
        autoComplete="off"
        data-autofocus
        readOnly={isPending}
        {...form.getInputProps('name')}
        onFocus={(event) => event.currentTarget.select()}
      />
      {isError && (
        <Alert color="red" variant="light" mt="md">
          No se pudo guardar el canal. Revisa la conexión e inténtalo de nuevo
        </Alert>
      )}
      <Group justify="flex-end" mt="lg">
        <Button variant="default" disabled={isPending} onClick={onCancel}>Cancelar</Button>
        <Button type="submit" loading={isPending}>{submitLabel}</Button>
      </Group>
    </form>
  )
}

export default ChannelNameForm
