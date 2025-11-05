// screens/DetailsScreen.js
import React from 'react';
import { View, Text, Button } from 'react-native';
import Header from './Header';  

export default function DetailsScreen({ navigation, route }) { 
  return (
    <View style={{ flex: 1}}>
            <Header nom={route.params.nom} navigation={navigation} />

    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Page de détails</Text>
      <Button 
        title="Retour à l'écran précédent (Home)" 
        onPress={() => navigation.goBack()} // Retire l'écran courant de la pile [cite: 94, 201]
      />
    </View>
    </View>
  );
}