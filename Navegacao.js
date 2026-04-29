import { Text, View, Button } from 'react-native';
import React, { useState } from 'react';

export default function App() {
  const [tela, setTela] = useState('Home');

  if (tela === 'Home') {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{fontSize: 20}}>Tela Home</Text>
        <Button title='Ir para Perfil' onPress={() => setTela('Perfil')} />
      </View>
    );
  }

  if (tela === 'Perfil') {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{fontSize: 20}}>Tela Perfil</Text>
        <Button title='Voltar para Home' onPress={() => setTela('Home')} />
      </View>
    );
  }
}