import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems:'center', justifyContent:'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>Мій профіль 👤</Text>
      <Button title="Назад" onPress={() => navigation.goBack()} />
    </View>
  );
}