import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SalonOwnerLogin = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Implement salon owner login logic here
    console.log('Logging in salon owner:', { email, password });
    navigation.navigate('Home' as never);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <View className="mb-8 items-center">
          <Text className="text-2xl font-bold text-gray-800 mb-2">
            Salon Owner Login
          </Text>
          <Text className="text-base text-gray-600">Manage your business</Text>
        </View>

        <View className="w-full">
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Email Address
            </Text>
            <TextInput
              className="bg-gray-100 rounded-xl p-4 text-base text-gray-800 border border-gray-200"
              placeholder="owner@salon.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-800 mb-2">
              Password
            </Text>
            <TextInput
              className="bg-gray-100 rounded-xl p-4 text-base text-gray-800 border border-gray-200"
              placeholder="********"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity
            className="bg-gray-800 rounded-xl p-4 items-center mt-3"
            onPress={handleLogin}
          >
            <Text className="text-white text-base font-bold">
              Log In as Owner
            </Text>
          </TouchableOpacity>

          <View className="items-center mt-8">
            <TouchableOpacity
              onPress={() => navigation.navigate('UserLogin' as never)}
            >
              <Text className="text-sm text-gray-600 underline">
                Not a Salon Owner? User Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SalonOwnerLogin;
