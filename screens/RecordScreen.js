import { View, Text, Button } from 'react-native';

export default function RecordScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems:'center', justifyContent:'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>Екран запису 🎤</Text>
      <Button title="Назад" onPress={() => navigation.goBack()} />
    </View>
  );
}