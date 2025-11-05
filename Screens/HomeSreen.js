// screens/HomeScreen.js
import React from 'react';
import { View, Text, Button,StyleSheet  } from 'react-native';
import Header from './Header';

export default function HomeScreen({ navigation,route }) { 
     
  return (
    
    <View style={{ flex: 1,  }}>
      <Header nom={route.params.nom} navigation={navigation} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 20, marginBottom: 20 }}>Bienvenue sur l'Accueil Principal</Text>

        <Button
          title="Aller aux détails"
          onPress={() => navigation.navigate('Details',{ nom: route.params.nom })} 
        />
        
        <View style={{ marginTop: 15 }}>
          <Button
            title="Aller aux paramètres"
            onPress={() => navigation.navigate('Settings',{ nom: route.params.nom })} 
          />
        </View>
      </View>
    </View>
  );
}
