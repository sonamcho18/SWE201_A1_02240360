// Notice Board Screen - Displays all announcements directly without category filters
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal } from 'react-native';
import { notices } from '../data/mockData';
import { globalStyles, colors } from '../style/globalStyles';

const NoticeBoardScreen = () => {
  const [selectedNotice, setSelectedNotice] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Get priority color for visual styling
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return colors.error;
      case 'medium': return colors.warning;
      default: return colors.success;
    }
  };

  // Render each notice item
  const renderNoticeItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedNotice(item);
        setModalVisible(true);
      }}
      activeOpacity={0.7}
    >
      <View style={[
        globalStyles.card,
        { 
          borderLeftWidth: 4, 
          borderLeftColor: getPriorityColor(item.priority),
        }
      ]}>
        <View style={globalStyles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[globalStyles.heading, { fontSize: 16, marginBottom: 4 }]}>
              {item.title}
            </Text>
            <View style={globalStyles.row}>
              <Text style={[globalStyles.text, { fontSize: 12, marginRight: 12 }]}>
                📅 {item.date}
              </Text>
              <View style={{
                backgroundColor: getPriorityColor(item.priority) + '20',
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 12,
              }}>
                <Text style={[globalStyles.text, { fontSize: 10, color: getPriorityColor(item.priority) }]}>
                  {item.category}
                </Text>
              </View>
            </View>
          </View>
          <Text style={{ fontSize: 16, color: colors.textLight }}>→</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      {/* Simple Header - NO category filters */}
      <View style={[globalStyles.screenContainer, { paddingBottom: 0 }]}>
        <Text style={globalStyles.title}>Notice Board</Text>
        <Text style={globalStyles.subtitle}>Latest announcements and updates</Text>
      </View>

      {/* Direct list of ALL notices - no filtering */}
      <FlatList
        data={notices}  // Shows ALL notices directly
        renderItem={renderNoticeItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        ListEmptyComponent={
          <View style={[globalStyles.card, { alignItems: 'center', padding: 32 }]}>
            <Text style={{ fontSize: 48, marginBottom: 8 }}>📭</Text>
            <Text style={globalStyles.text}>No notices found</Text>
          </View>
        }
      />

      {/* Modal for detailed view when tapping a notice */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
        }}>
          <View style={[globalStyles.card, { margin: 20, width: '90%', maxHeight: '70%' }]}>
            {selectedNotice && (
              <>
                <View style={[globalStyles.row, { justifyContent: 'space-between', marginBottom: 16 }]}>
                  <Text style={globalStyles.heading}>{selectedNotice.title}</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Text style={{ fontSize: 24, color: colors.textLight }}>✕</Text>
                  </TouchableOpacity>
                </View>
                <View style={[globalStyles.row, { marginBottom: 12 }]}>
                  <Text style={[globalStyles.text, { marginRight: 16 }]}>📅 {selectedNotice.date}</Text>
                  <View style={{
                    backgroundColor: getPriorityColor(selectedNotice.priority) + '20',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 12,
                  }}>
                    <Text style={[globalStyles.text, { fontSize: 12, color: getPriorityColor(selectedNotice.priority) }]}>
                      {selectedNotice.category}
                    </Text>
                  </View>
                </View>
                <Text style={[globalStyles.text, { lineHeight: 22, marginTop: 8 }]}>
                  {selectedNotice.content}
                </Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default NoticeBoardScreen;