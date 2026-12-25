export default {
  translation: {
    header: {
      brand: 'Hexlet Chat',
      logOut: 'Log out',
    },
    login: {
      title: 'Log in',
      username: 'Username',
      password: 'Password',
      submit: 'Log in',
      noAccount: "Don't have an account?",
      signupLink: 'Sign up',
      errors: {
        credentials: 'Incorrect username or password',
        connection: 'Could not connect to the server, please try again',
      },
    },
    signup: {
      title: 'Sign up',
      username: 'Username',
      password: 'Password',
      confirmPassword: 'Confirm password',
      submit: 'Sign up',
      hasAccount: 'Already have an account?',
      loginLink: 'Log in',
      errors: {
        usernameTaken: 'Username already taken',
        failed: 'Could not complete the registration, please try again',
      },
    },
    notFound: {
      title: '404',
      message: 'Page not found',
      homeLink: 'Go to the main page',
    },
    chat: {
      loadError: 'Could not load the chat data',
      disconnected: 'No connection, reconnecting…',
      messages_one: '{{count}} message',
      messages_other: '{{count}} messages',
    },
    messageForm: {
      label: 'New message',
      placeholder: 'Type a message...',
      submit: 'Send',
      error: 'Could not confirm that the message was sent. Check your connection and try again',
    },
    channels: {
      title: 'Channels',
      add: 'Add channel',
      manage: 'Manage channel {{name}}',
      rename: 'Rename',
      remove: 'Remove',
    },
    modals: {
      close: 'Close',
      cancel: 'Cancel',
      channelName: 'Channel name',
      saveError: 'Could not save the channel. Check your connection and try again',
      adding: {
        title: 'Add channel',
        submit: 'Add',
      },
      renaming: {
        title: 'Rename channel',
        submit: 'Rename',
      },
      removing: {
        title: 'Remove channel',
        confirm: 'Remove <b># {{name}}</b> and all its messages? This action cannot be undone.',
        submit: 'Remove',
        error: 'Could not remove the channel. Check your connection and try again',
      },
    },
    validation: {
      required: 'Required field',
      length: 'Must be between {{min}} and {{max}} characters',
      passwordMin: 'Must be at least {{min}} characters',
      passwordsMismatch: 'Passwords do not match',
      channelExists: 'A channel with that name already exists',
    },
  },
}
