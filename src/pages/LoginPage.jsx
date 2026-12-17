import { Button, Container, Paper, PasswordInput, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
      password: '',
    },
  })

  // El envío se implementará más adelante
  const handleSubmit = () => {}

  return (
    <Container size={420} py="xl">
      <Title order={2} ta="center" mb="lg">Iniciar sesión</Title>
      <Paper withBorder shadow="sm" p="lg" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Nombre de usuario"
            autoComplete="username"
            required
            key={form.key('username')}
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label="Contraseña"
            autoComplete="current-password"
            required
            mt="md"
            key={form.key('password')}
            {...form.getInputProps('password')}
          />
          <Button type="submit" fullWidth mt="lg">Entrar</Button>
        </form>
      </Paper>
    </Container>
  )
}

export default LoginPage
