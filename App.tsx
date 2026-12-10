import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UNIDAD EDUCATIVA TECNICO SALESIANO</Text>
      <Text>¡Bienvenido!</Text>

      <Button title="Oferta académica" 
        onPress={() => Alert.alert('Oferta académica', 'Aquí verás las carreras disponibles.')} />
      
      <Button title="Horarios" 
        onPress={() => Alert.alert('Horarios', 'Aquí puedes consultar tus clases.')} />
      
      <Button title="Contacto" 
        onPress={() => Alert.alert('Contacto', 'Escríbenos a contacto@institucion.edu')} />
    </View>
  );
}