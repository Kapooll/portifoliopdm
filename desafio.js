import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, Image, TouchableOpacity, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// Tela Home
function HomeScreen({ navigation }) {
  return (
    <View style={styles.containerHome}>
      <View style={styles.headerHome}>
        <Text style={styles.tituloHome}>Bem-vindo!</Text>
        <Text style={styles.subtituloHome}>Escolha um perfil para visualizar</Text>
      </View>

      <View style={styles.menuHome}>
        <TouchableOpacity 
          style={styles.cardBotao}
          onPress={() => navigation.navigate('PortfolioKevin')}
          activeOpacity={0.7}
        >
          <View style={[styles.circuloIcone, { backgroundColor: '#378beb' }]}>
            <Text style={styles.letraIcone}>K</Text>
          </View>
          <Text style={styles.textoCard}>Portfólio do Kevin</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cardBotao}
          onPress={() => navigation.navigate('PortfolioNathan')}
          activeOpacity={0.7}
        >
          <View style={[styles.circuloIcone, { backgroundColor: '#993399' }]}>
            <Text style={styles.letraIcone}>N</Text>
          </View>
          <Text style={styles.textoCard}>Portfólio do Nathan</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footerHome}>
        <Text style={styles.textoFooter}>Desenvolvido com React Native</Text>
      </View>
    </View>
  );
}

// Tela Portfólio
function PortfolioKevin() {
  const [mostrar, setMostrar] = useState(false);

  const idade = 28;
  const objetivos = 'Terminar o Senai';
  const escolaridade = 'Ensino Médio';
  const profissao = 'Des. Software';
  const nome = 'Kevin';

  return (
    <View style={styles.container}>
      <View style={styles.portfolio1}>

        <Image
          source={{ uri: 'https://media.tenor.com/w_rTjTztDV0AAAAe/scooby-doo.png' }}
          style={{ width: 180, height: 180, borderRadius: 90, marginBottom: 10 }}
        />

        <Text style={{ fontSize: 40 }}>{nome}</Text>
        <Text style={{ fontSize: 20 }}>{profissao}</Text>

        <TouchableOpacity 
          style={styles.botao}
          onPress={() => setMostrar(!mostrar)}
        >
          <Text style={styles.textoBotao}>Mostrar Informações</Text>
        </TouchableOpacity>

        {mostrar && (
          <View style={styles.info}>
            <Text style={styles.textoInfo}>Idade: {idade}</Text>
            <Text style={styles.textoInfo}>Objetivo: {objetivos}</Text>
            <Text style={styles.textoInfo}>Profissão: {profissao}</Text>
            <Text style={styles.textoInfo}>Escolaridade: {escolaridade}</Text>
          </View>
        )}

      </View>
    </View>
  );
}

function PortfolioNathan() {
  const [mostrar, setMostrar] = useState(false);

  const idade = 18;
  const objetivos = 'ser rico';
  const escolaridade = 'Ensino Médio';
  const profissao = 'Desempregado';
  const nome = 'Nathan';

  return (
    <View style={styles.container}>
      <View style={styles.portfolio1}>

        <Image
          source={{ uri:'https://tse4.mm.bing.net/th/id/OIP.WRm2E1wOTnd3g-2qIuxALgHaIM?rs=1&pid=ImgDetMain&o=7&rm=3'}}
          style={{ width: 180, height: 180, borderRadius: 90, marginBottom: 10 }}
        />

        <Text style={{ fontSize: 40 }}>{nome}</Text>
        <Text style={{ fontSize: 20 }}>{profissao}</Text>

        <TouchableOpacity 
          style={styles.botao}
          onPress={() => setMostrar(!mostrar)}
        >
          <Text style={styles.textoBotao}>Mostrar Informações</Text>
        </TouchableOpacity>

        {mostrar && (
          <View style={styles.info}>
            <Text style={styles.textoInfo}>Idade: {idade}</Text>
            <Text style={styles.textoInfo}>Objetivo: {objetivos}</Text>
            <Text style={styles.textoInfo}>Profissão: {profissao}</Text>
            <Text style={styles.textoInfo}>Escolaridade: {escolaridade}</Text>
          </View>
        )}

      </View>
    </View>
  );
}

// App principal com navegação
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen name="PortfolioKevin" component={PortfolioKevin} />
        <Stack.Screen name="PortfolioNathan" component={PortfolioNathan} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  
  containerHome: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  headerHome: {
    marginTop: 60,
    marginBottom: 40,
    alignItems: 'center',
  },
  tituloHome: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtituloHome: {
    fontSize: 16,
    color: '#666',
  },
  menuHome: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  cardBotao: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
  },
  circuloIcone: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  letraIcone: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  textoCard: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  footerHome: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  textoFooter: {
    color: '#ffffff',
    fontSize: 12,
  },

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  },
  botao: {
    backgroundColor: '#993399',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  info: {
    width: '90%',
    margin: 8,
    padding: 20, 
    borderColor: 'black',
    borderWidth: 2,
    backgroundColor: '#ffffff',
  },
  textoInfo: {
    fontSize: 18,
    color: '#000',
  },
  portfolio1: {
    width: '50%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
  },
});
