// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

// ----------------------------------------------------
// 1. Définition des identifiants valides
// ----------------------------------------------------
const VALID_CREDENTIALS = [
  { email: 'user1@test.com', password: '12345' },
  { email: 'user2@test.com', password: '12345' },
  { email: 'user3@test.com', password: '12345' },
];

export default function LoginScreen({ navigation }) {
 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const[nom , setNom]=useState('');
  

  
  const handleLogin = () => {
 
    const isAuthenticated = VALID_CREDENTIALS.some(cred => 
      cred.email === email && cred.password === password
    );

    if (isAuthenticated) {
      // Authentification réussie : navigue vers l'écran 'Home'
      navigation.navigate('Home', {  nom: nom} );
    } else {
      // Échec de l'authentification : affiche une alerte
      Alert.alert('Erreur de connexion', 'Email ou mot de passe incorrect.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>
      
      <TextInput
              style={styles.input}
              placeholder="Pseudo nom"  
              value={nom}
              onChangeText={setNom} // Met à jour l'état de l'email à chaque saisie
             
            />


      {/* Champ Email */}
      <TextInput
        style={styles.input}
        placeholder="Email (ex: user1@test.com)"
        value={email}
        onChangeText={setEmail} // Met à jour l'état de l'email à chaque saisie
        keyboardType="email-address"
        autoCapitalize="none"
      />
      

      
      <TextInput
        style={styles.input}
        placeholder="Mot de passe "
        value={password}
        onChangeText={setPassword} 
        secureTextEntry // Cache le mot de passe lors de la saisie
      />
      
      {/* Bouton de Connexion */}
      <Button
        title="Se connecter"
        onPress={handleLogin} // Appelle la fonction de vérification
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    marginBottom: 40,
    fontWeight: 'bold',
  },
  input: {
    height: 50,
    width: '90%',
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 15,
    borderRadius: 8,
  }
});