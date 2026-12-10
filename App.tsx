import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Gabriel Salinas</Text>

      <Button title="Clases" 
        onPress={() => Alert.alert('Clases del viernes', 'Matemáticas a las 8am y Programación a las 10am.')} />
      
      <Button title="Actividades" 
        onPress={() => Alert.alert('Actividades', 'Tarea de React Native para el viernes.')} />
      
      <Button title="Recordatorios" 
        onPress={() => Alert.alert('Recordatorios', 'No olvidar comprar café.')} />
    </View>
  );
}