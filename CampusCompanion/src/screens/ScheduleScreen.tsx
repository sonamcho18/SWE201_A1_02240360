// Schedule Screen - Weekly class timetable
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { schedule } from '../data/mockData';
import { globalStyles, colors, dynamicStyles } from '../style/globalStyles';

const ScheduleScreen = () => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  
  // Get unique days
  const days = [...new Set(schedule.map(item => item.day))];
  
  // Filter schedule by selected day
  const filteredSchedule = schedule.filter(item => item.day === selectedDay);

  // Render schedule item
  const renderScheduleItem = ({ item, index }: { item: any; index: number }) => {
    // Dynamic style for selected items (alternating colors for visual interest)
    const isEven = index % 2 === 0;
    
    return (
      <View style={[
        globalStyles.card,
        dynamicStyles(false).selectedItem,
        { marginVertical: 4, backgroundColor: isEven ? colors.surface : colors.background }
      ]}>
        <View style={globalStyles.row}>
          <View style={{ flex: 2 }}>
            <Text style={[globalStyles.heading, { fontSize: 16 }]}>{item.course}</Text>
            <Text style={globalStyles.text}>🕐 {item.time}</Text>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text style={[globalStyles.text, { color: colors.secondary }]}>{item.room}</Text>
            <Text style={[globalStyles.text, { fontSize: 12 }]}>{item.lecturer}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      {/* Day selector */}
      <View style={[globalStyles.screenContainer, { paddingBottom: 0 }]}>
        <Text style={globalStyles.title}>Weekly Schedule</Text>
        <Text style={globalStyles.subtitle}>Select a day to view classes</Text>
        
        <FlatList
          horizontal
          data={days}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedDay(item)}
              style={{
                paddingHorizontal: 20,
                paddingVertical: 8,
                marginRight: 12,
                borderRadius: 20,
                backgroundColor: selectedDay === item ? colors.secondary : colors.surface,
                borderWidth: selectedDay === item ? 0 : 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{
                color: selectedDay === item ? '#FFF' : colors.text,
                fontWeight: selectedDay === item ? '600' : '400'
              }}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Schedule list */}
      <FlatList
        data={filteredSchedule}
        renderItem={renderScheduleItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        ListEmptyComponent={
          <View style={[globalStyles.card, { alignItems: 'center', padding: 32 }]}>
            <Text style={{ fontSize: 48, marginBottom: 8 }}>📖</Text>
            <Text style={globalStyles.text}>No classes scheduled for {selectedDay}</Text>
          </View>
        }
      />
    </View>
  );
};

export default ScheduleScreen;