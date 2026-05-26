import React from 'react';
import { View, Text, ScrollView, TextInput, SafeAreaView } from 'react-native';
import { Search } from 'lucide-react-native';
import { ProfessionalCard } from '../../components/ProfessionalCard';

const profissionais = [
  { id: '1', name: 'Ricardo Elétrica', category: 'Reparos Residenciais', rating: 5.0, image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '2', name: 'Ana Pinturas', category: 'Reformas e Acabamentos', rating: 4.8, image: 'https://randomuser.me/api/portraits/women/44.jpg' }
];

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 24, paddingTop: 24 }}>
        <View style={{ marginBottom: 24, marginTop: 16 }}>
          <Text style={{ color: '#6b7280', fontSize: 16 }}>Olá, Lara Magalhães</Text>
          <Text style={{ fontSize: 36, fontWeight: '800', color: '#5B21B6', marginTop: 4 }}>Zelo</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 12, marginBottom: 32 }}>
          <Search size={20} color="#9CA3AF" />
          <TextInput 
            placeholder="Pintura"
            style={{ flex: 1, marginLeft: 12, fontSize: 16 }}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>Disponibilidade Imediata</Text>
        <ProfessionalCard 
          id={profissionais[0].id}
          name={profissionais[0].name}
          category={profissionais[0].category}
          rating={profissionais[0].rating}
          image={profissionais[0].image}
        />
      </ScrollView>
    </SafeAreaView>
  );
}