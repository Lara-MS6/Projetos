import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../components/ui/Button';

export default function EntryScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-zelo-light justify-between p-6">
      <View className="flex-1 justify-center items-center">
        <Text className="text-5xl font-bold text-zelo-purple mb-2">Zelo</Text>
        <Text className="text-gray-500 text-center px-6">
          Cuidado em cada detalhe. Conectando você a profissionais de confiança.
        </Text>
      </View>

      <View className="space-y-4">
        <Button 
          title="Entrar no Aplicativo" 
          onPress={() => router.replace('/(tabs)')} 
          variant="primary"
        />
      </View>
    </SafeAreaView>
  );
}