import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { message } = route.params;

  return (
    <View>
      <Text>Detail Screen</Text>
      <Text>{message}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
