import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Star, MapPin, BadgeCheck, Phone, MessageCircle } from 'lucide-react-native';

const profissionaisDb = [
  {
    id: '1',
    name: 'Ricardo Elétrica',
    category: 'Reparos Residenciais',
    rating: 5.0,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    about: 'Especialista em fiação elétrica, instalação de painéis e manutenção residencial. Trabalho focado na segurança e agilidade para sua casa.',
    location: 'Brasília, DF',
    jobs: 142
  },
  {
    id: '2',
    name: 'Ana Pinturas',
    category: 'Reformas e Acabamentos',
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    about: 'Pintora profissional com foco em acabamentos finos, texturas e pinturas externas. Transformo o seu ambiente com capricho e limpeza.',
    location: 'Cidade Ocidental, GO',
    jobs: 89
  }
];

export default function ProfessionalProfile() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const professional = profissionaisDb.find(p => p.id === id);

  if (!professional) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Profissional não encontrado.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="bg-zelo-purple pt-16 pb-6 px-6 rounded-b-[40px]">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <View className="flex-row items-center">
          <Image 
            source={{ uri: professional.image }} 
            className="w-24 h-24 rounded-full border-4 border-white"
          />
          <View className="ml-4 flex-1">
            <Text className="text-2xl font-bold text-white">{professional.name}</Text>
            <View className="flex-row items-center mt-1">
              <BadgeCheck size={16} color="#FFFFFF" />
              <Text className="text-white font-medium ml-1">Perfil Verificado</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <View className="flex-row justify-between bg-white p-4 rounded-2xl shadow-sm mb-6">
          <View className="items-center">
            <Text className="text-gray-500 text-sm">Avaliação</Text>
            <View className="flex-row items-center mt-1">
              <Star size={16} color="#EAB308" fill="#EAB308" />
              <Text className="text-lg font-bold ml-1">{professional.rating.toFixed(1)}</Text>
            </View>
          </View>
          <View className="w-[1px] bg-gray-200" />
          <View className="items-center">
            <Text className="text-gray-500 text-sm">Serviços</Text>
            <Text className="text-lg font-bold mt-1">{professional.jobs}</Text>
          </View>
          <View className="w-[1px] bg-gray-200" />
          <View className="items-center">
            <Text className="text-gray-500 text-sm">Região</Text>
            <View className="flex-row items-center mt-1">
              <MapPin size={16} color="#5B21B6" />
              <Text className="text-sm font-bold ml-1">{professional.location}</Text>
            </View>
          </View>
        </View>

        <Text className="text-xl font-bold text-gray-900 mb-3">Sobre</Text>
        <Text className="text-gray-600 leading-6 mb-8">{professional.about}</Text>
      </ScrollView>

      <View className="px-6 pb-8 pt-4 bg-white border-t border-gray-100 flex-row justify-between">
        <TouchableOpacity className="bg-zelo-purple flex-1 mr-2 py-4 rounded-xl flex-row justify-center items-center">
          <MessageCircle size={20} color="#FFFFFF" />
          <Text className="text-white font-bold text-lg ml-2">Mensagem</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-100 py-4 px-6 rounded-xl justify-center items-center">
          <Phone size={20} color="#5B21B6" />
        </TouchableOpacity>
      </View>
    </View>
  );
}