import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>HomeDashboard</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <Card
            title="Banking"
            subtitle="Check your bank activities"
            icon={<FontAwesome5 name="dollar-sign" size={22} color="#fff" />}
            color="#7B61FF"
            onPress={() => navigation.navigate('Banking')}
          />

          <Card
            title="Ideas"
            subtitle="Check your ideas"
            icon={<MaterialIcons name="lightbulb-outline" size={24} color="#fff" />}
            color="#E91E63"
            onPress={() => navigation.navigate('Ideas')}
          />
        </View>

        <View style={styles.row}>
          <Card
            title="Add"
            subtitle="Add new item"
            icon={<Ionicons name="add" size={26} color="#fff" />}
            color="#00C853"
            onPress={() => navigation.navigate('Add')}
          />

          <Card
            title="Links"
            subtitle="Check your links"
            icon={<FontAwesome5 name="paperclip" size={22} color="#fff" />}
            color="#FFC107"
            onPress={() => navigation.navigate('Links')}
          />
        </View>

        <View style={styles.singleRow}>
          <Card
            title="WiFi"
            subtitle="Check connection"
            icon={<Ionicons name="wifi" size={24} color="#fff" />}
            color="#7B61FF"
            onPress={() => navigation.navigate('Wifi')}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function Card({ title, subtitle, icon, color, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        {icon}
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#F5B400',
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  singleRow: {
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#F9F9F9',
    width: '47%',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 3,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    marginTop: 4,
  },
});
