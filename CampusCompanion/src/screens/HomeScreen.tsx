// Home Screen - Main dashboard with navigation cards
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigation/types';
import { globalStyles, colors } from '../style/globalStyles';

type HomeScreenNavigationProp = BottomTabNavigationProp<TabParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { width } = Dimensions.get('window');

  // Navigation menu items
  const menuItems = [
    {
      id: 'contacts',
      title: 'Contacts',
      icon: '📞',
      description: 'Important campus contacts',
      color: colors.secondary,
      screen: 'Contacts'
    },
    {
      id: 'schedule',
      title: 'Schedule',
      icon: '📅',
      description: 'Weekly class timetable',
      color: colors.success,
      screen: 'Schedule'
    },
    {
      id: 'notices',
      title: 'Notice Board',
      icon: '📢',
      description: 'Latest announcements',
      color: colors.warning,
      screen: 'NoticeBoard'
    }
  ];

  return (
    <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>
      <View style={[globalStyles.screenContainer, { paddingTop: 20 }]}>
        {/* Welcome Header */}
        <View style={[globalStyles.card, { marginTop: 0, alignItems: 'center' }]}>
          <Text style={{ fontSize: width < 380 ? 28 : 32, marginBottom: 8 }}>🏫</Text>
          <Text style={globalStyles.title}>Campus Companion</Text>
          <Text style={[globalStyles.subtitle, { textAlign: 'center' }]}>
            Your essential guide to campus life
          </Text>
        </View>

        {/* Quick Stats */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 16 }}>
          <View style={[globalStyles.card, { flex: 1, marginRight: 8, alignItems: 'center' }]}>
            <Text style={{ fontSize: 24 }}>📋</Text>
            <Text style={[globalStyles.heading, { fontSize: 16, marginTop: 4 }]}>8</Text>
            <Text style={globalStyles.text}>Courses</Text>
          </View>
          <View style={[globalStyles.card, { flex: 1, marginHorizontal: 8, alignItems: 'center' }]}>
            <Text style={{ fontSize: 24 }}>📞</Text>
            <Text style={[globalStyles.heading, { fontSize: 16, marginTop: 4 }]}>5</Text>
            <Text style={globalStyles.text}>Contacts</Text>
          </View>
          <View style={[globalStyles.card, { flex: 1, marginLeft: 8, alignItems: 'center' }]}>
            <Text style={{ fontSize: 24 }}>📢</Text>
            <Text style={[globalStyles.heading, { fontSize: 16, marginTop: 4 }]}>5</Text>
            <Text style={globalStyles.text}>Notices</Text>
          </View>
        </View>

        {/* Navigation Cards */}
        <Text style={[globalStyles.heading, { marginTop: 8 }]}>Quick Access</Text>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => navigation.navigate(item.screen as any)}
            activeOpacity={0.8}
          >
            <View style={[globalStyles.card, { flexDirection: 'row', alignItems: 'center' }]}>
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: item.color + '15',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16
              }}>
                <Text style={{ fontSize: 28 }}>{item.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={globalStyles.heading}>{item.title}</Text>
                <Text style={globalStyles.text}>{item.description}</Text>
              </View>
              <Text style={{ fontSize: 20, color: colors.textLight }}>→</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;