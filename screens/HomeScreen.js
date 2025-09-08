import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems:'center', justifyContent:'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>Головна 🎙️</Text>
      <Button title="Записати історію" onPress={() => navigation.navigate('Record')} />
      <View style={{ height: 12 }} />
      <Button title="Мій профіль" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
}