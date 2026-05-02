import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { login } from '../api';

export default function LoginScreen() {
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    try {
      await login('teste', '123');
      alert('Login feito!');
    } catch (e) {
      setError('Erro no login');
    }
  };

  return (
    <View>
      <TextInput placeholder="Usuário" />
      <TextInput placeholder="Senha" secureTextEntry />
      <Button title="Login" onPress={handleLogin} />
      {error && <Text>{error}</Text>}
    </View>
  );
}