export default {
  translation: {
    header: {
      brand: 'Hexlet Chat',
      logOut: 'Cerrar sesión',
    },
    login: {
      title: 'Iniciar sesión',
      username: 'Nombre de usuario',
      password: 'Contraseña',
      submit: 'Entrar',
      noAccount: '¿No tienes cuenta?',
      signupLink: 'Regístrate',
      errors: {
        credentials: 'Nombre de usuario o contraseña incorrectos',
        connection: 'No se pudo conectar con el servidor, inténtalo de nuevo',
      },
    },
    signup: {
      title: 'Registro',
      username: 'Nombre de usuario',
      password: 'Contraseña',
      confirmPassword: 'Confirma la contraseña',
      submit: 'Registrarse',
      hasAccount: '¿Ya tienes cuenta?',
      loginLink: 'Inicia sesión',
      errors: {
        usernameTaken: 'Ese nombre de usuario ya está en uso',
        failed: 'No se pudo completar el registro, inténtalo de nuevo',
      },
    },
    notFound: {
      title: '404',
      message: 'Página no encontrada',
      homeLink: 'Ir a la página principal',
    },
    chat: {
      loadError: 'No se pudieron cargar los datos del chat',
      disconnected: 'Sin conexión, reconectando…',
      messages_one: '{{count}} mensaje',
      // Intl.PluralRules distingue "many" en español (1 000 000)
      messages_many: '{{count}} mensajes',
      messages_other: '{{count}} mensajes',
    },
    messageForm: {
      label: 'Nuevo mensaje',
      placeholder: 'Escribe un mensaje...',
      submit: 'Enviar',
      error: 'No se pudo confirmar el envío. Revisa la conexión e inténtalo de nuevo',
    },
    channels: {
      title: 'Canales',
      add: 'Añadir canal',
      manage: 'Gestionar canal {{name}}',
      rename: 'Renombrar',
      remove: 'Eliminar',
    },
    modals: {
      close: 'Cerrar',
      cancel: 'Cancelar',
      channelName: 'Nombre del canal',
      saveError: 'No se pudo guardar el canal. Revisa la conexión e inténtalo de nuevo',
      adding: {
        title: 'Añadir canal',
        submit: 'Añadir',
      },
      renaming: {
        title: 'Renombrar canal',
        submit: 'Renombrar',
      },
      removing: {
        title: 'Eliminar canal',
        confirm: '¿Eliminar <b># {{name}}</b> y todos sus mensajes? Esta acción no se puede deshacer.',
        submit: 'Eliminar',
        error: 'No se pudo eliminar el canal. Revisa la conexión e inténtalo de nuevo',
      },
    },
    validation: {
      required: 'Campo obligatorio',
      length: 'Debe tener entre {{min}} y {{max}} caracteres',
      passwordMin: 'Debe tener al menos {{min}} caracteres',
      passwordsMismatch: 'Las contraseñas no coinciden',
      channelExists: 'Ya existe un canal con ese nombre',
    },
  },
}
