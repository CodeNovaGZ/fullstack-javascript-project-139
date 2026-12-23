import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Text, TextInput, Title,
} from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { Link, useNavigate } from 'react-router-dom'
import { useSignUp } from '../api/queries.js'
import useAuthStore from '../store/authStore.js'

const REQUIRED = 'Campo obligatorio'

const validateUsernameLength = hasLength({ min: 3, max: 20 }, 'Debe tener entre 3 y 20 caracteres')

const validate = {
  username: (value) => (value.trim() ? validateUsernameLength(value) : REQUIRED),
  // Sin hasLength: recorta los espacios, que en una contraseña sí cuentan
  password: (value) => {
    if (!value) {
      return REQUIRED
    }
    return value.length < 6 ? 'Debe tener al menos 6 caracteres' : null
  },
  confirmPassword: (value, { password }) => {
    if (!value) {
      return REQUIRED
    }
    return value !== password ? 'Las contraseñas no coinciden' : null
  },
}

const SignupPage = () => {
  const logIn = useAuthStore((state) => state.logIn)
  const navigate = useNavigate()
  const { mutate, isPending, error } = useSignUp()

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { username: '', password: '', confirmPassword: '' },
    validate,
  })

  const isUsernameTaken = error?.status === 409

  const handleSubmit = ({ username, password }) => {
    mutate({ username: username.trim(), password }, {
      onSuccess: (data) => { // { token, username }
        logIn(data)
        navigate('/', { replace: true })
      },
      onError: ({ status }) => {
        if (status === 409) {
          form.setFieldError('username', 'Username already taken')
          form.getInputNode('username')?.focus()
        }
      },
    })
  }

  const focusFirstError = (errors) => form.getInputNode(Object.keys(errors)[0])?.focus()

  return (
    <Container size={420} py="xl">
      <Title order={2} ta="center" mb="lg">Registro</Title>
      <Paper withBorder shadow="sm" p="lg" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit, focusFirstError)}>
          <TextInput
            label="Nombre de usuario"
            autoComplete="username"
            withAsterisk
            autoFocus
            readOnly={isPending}
            key={form.key('username')}
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label="Contraseña"
            autoComplete="new-password"
            withAsterisk
            mt="md"
            readOnly={isPending}
            key={form.key('password')}
            {...form.getInputProps('password')}
          />
          <PasswordInput
            label="Confirma la contraseña"
            autoComplete="new-password"
            withAsterisk
            mt="md"
            readOnly={isPending}
            key={form.key('confirmPassword')}
            {...form.getInputProps('confirmPassword')}
          />
          {error && !isUsernameTaken && (
            <Alert color="red" variant="light" mt="md">
              No se pudo completar el registro, inténtalo de nuevo
            </Alert>
          )}
          <Button type="submit" fullWidth mt="lg" loading={isPending}>
            Registrarse
          </Button>
        </form>
      </Paper>
      <Text ta="center" size="sm" mt="md">
        {'¿Ya tienes cuenta? '}
        <Anchor component={Link} to="/login" inherit>Inicia sesión</Anchor>
      </Text>
    </Container>
  )
}

export default SignupPage
