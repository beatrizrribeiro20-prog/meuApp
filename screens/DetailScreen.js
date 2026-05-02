import React from 'react';
import { View, Text } from 'react-native';

export default function DetailScreen({ route }) {
  const { user } = route.params;

  return (
    <View>
      <Text>Nome: {user.name.first}</Text>
      <Text>Email: {user.email}</Text>
      <Text>País: {user.location.country}</Text>
    </View>
  );
}