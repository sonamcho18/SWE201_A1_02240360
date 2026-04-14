// Contacts Screen - Displays list of important contacts using FlatList
import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Contact } from '../navigation/types';
import { contacts } from '../data/mockData';
import { globalStyles, colors } from '../style/globalStyles';

type ContactsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

const ContactsScreen = () => {
  const navigation = useNavigation<ContactsScreenNavigationProp>();

  // Render each contact item
  const renderContactItem = ({ item }: { item: Contact }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ContactDetail', { contact: item })}
      activeOpacity={0.7}
    >
      <View style={[globalStyles.card, { flexDirection: 'row', alignItems: 'center' }]}>
        <View style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: colors.secondary + '15',
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 16
        }}>
          <Text style={{ fontSize: 24 }}>{item.icon}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[globalStyles.heading, { fontSize: 16 }]}>{item.name}</Text>
          <Text style={globalStyles.text}>{item.title}</Text>
        </View>
        <Text style={{ fontSize: 16, color: colors.secondary }}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={contacts}
        renderItem={renderContactItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 8 }}
        ListHeaderComponent={
          <View style={[globalStyles.screenContainer, { paddingBottom: 0 }]}>
            <Text style={globalStyles.title}>Important Contacts</Text>
            <Text style={globalStyles.subtitle}>
              Tap on any contact to view detailed information
            </Text>
          </View>
        }
      />
    </View>
  );
};

export default ContactsScreen;