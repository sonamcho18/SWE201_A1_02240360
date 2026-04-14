// Contact Detail Screen - Shows detailed information of selected contact
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { globalStyles, colors } from '../style/globalStyles';

type ContactDetailRouteProp = RouteProp<RootStackParamList, 'ContactDetail'>;

const ContactDetailScreen = () => {
  const route = useRoute<ContactDetailRouteProp>();
  const { contact } = route.params;

  // Handle phone call
  const handleCall = () => {
    Linking.openURL(`tel:${contact.phone}`);
  };

  // Handle email
  const handleEmail = () => {
    Linking.openURL(`mailto:${contact.email}`);
  };

  // Handle map
  const handleMap = () => {
    Alert.alert('Maps', `Opening maps for ${contact.office}`);
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.screenContainer}>
        {/* Header with icon */}
        <View style={[globalStyles.card, { alignItems: 'center', paddingVertical: 24 }]}>
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: colors.secondary + '15',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16
          }}>
            <Text style={{ fontSize: 40 }}>{contact.icon}</Text>
          </View>
          <Text style={[globalStyles.title, { textAlign: 'center' }]}>{contact.name}</Text>
          <Text style={[globalStyles.subtitle, { textAlign: 'center' }]}>{contact.title}</Text>
        </View>

        {/* Contact Details */}
        <View style={globalStyles.card}>
          <Text style={globalStyles.heading}>Contact Information</Text>
          
          <View style={[globalStyles.row, { marginTop: 12 }]}>
            <Text style={{ fontSize: 18, marginRight: 12 }}>📞</Text>
            <TouchableOpacity onPress={handleCall}>
              <Text style={[globalStyles.text, { color: colors.secondary }]}>{contact.phone}</Text>
            </TouchableOpacity>
          </View>

          <View style={[globalStyles.row, { marginTop: 8 }]}>
            <Text style={{ fontSize: 18, marginRight: 12 }}>✉️</Text>
            <TouchableOpacity onPress={handleEmail}>
              <Text style={[globalStyles.text, { color: colors.secondary }]}>{contact.email}</Text>
            </TouchableOpacity>
          </View>

          <View style={[globalStyles.row, { marginTop: 8 }]}>
            <Text style={{ fontSize: 18, marginRight: 12 }}>📍</Text>
            <TouchableOpacity onPress={handleMap}>
              <Text style={[globalStyles.text, { color: colors.secondary }]}>{contact.office}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 }}>
          <TouchableOpacity
            onPress={handleCall}
            style={{
              backgroundColor: colors.success,
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 8 }}>📞</Text>
            <Text style={{ color: '#FFF', fontWeight: '600' }}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleEmail}
            style={{
              backgroundColor: colors.secondary,
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 8 }}>✉️</Text>
            <Text style={{ color: '#FFF', fontWeight: '600' }}>Email</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ContactDetailScreen;