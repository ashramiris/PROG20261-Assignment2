import React, { createContext, useContext, useState, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const StatsContext = createContext();

export const StatsProvider = ({ children }) => {
  // Initialize counts for numbers 1 through 9
  const [counts, setCounts] = useState({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0
  });

  const recordNumber = (num) => {
    setCounts(prev => ({ ...prev, [num]: prev[num] + 1 }));
  };

  const clearAllStats = () => {
    setCounts({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 });
  };

  return (
    <StatsContext.Provider value={{ counts, recordNumber, clearAllStats }}>
      {children}
    </StatsContext.Provider>
  );
};


const HomeScreen = ({ navigation }) => {
  const [displayNum, setDisplayNum] = useState('...');
  const { recordNumber } = useContext(StatsContext);


  useFocusEffect(
    useCallback(() => {
      setDisplayNum('...');
    }, [])
  );

  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 9) + 1;
    setDisplayNum(random);
    recordNumber(random);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Random Number Generator</Text>
      </View>

      <View style={styles.centerContent}>
        <Text style={styles.bigNumber}>{displayNum}</Text>
      </View>

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.btnPrimary} onPress={handleGenerate}>
          <Text style={styles.btnText}>Generate</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.btnSecondary} 
          onPress={() => navigation.navigate('Statistics')}
        >
          <Text style={styles.btnText}>View Statistics</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};


const StatisticsScreen = ({ navigation }) => {
  const { counts, clearAllStats } = useContext(StatsContext);

  // Convert the counts object into an array for the FlatList
  const statsData = Object.keys(counts).map(key => ({
    num: key,
    freq: counts[key]
  }));

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={statsData}
        keyExtractor={(item) => item.num}
        contentContainerStyle={styles.listPadding}
        renderItem={({ item }) => (
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Number {item.num}:</Text>
            <Text style={styles.statValue}>{item.freq} times</Text>
          </View>
        )}
      />

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.btnDanger} onPress={clearAllStats}>
          <Text style={styles.btnText}>Clear Statistics</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecondary} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <StatsProvider>
      <NavigationContainer>
        <Stack.Navigator 
          screenOptions={{ 
            headerStyle: { backgroundColor: '#795548' }, 
            headerTintColor: '#fff' 
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Statistics" 
            component={StatisticsScreen} 
            options={{ title: 'Statistics' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </StatsProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d7ccc8', 
  },
  appBar: {
    height: 60,
    backgroundColor: '#5d4037',
    justifyContent: 'center',
    paddingHorizontal: 20,
    elevation: 5,
  },
  appBarTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bigNumber: {
    fontSize: 100,
    fontWeight: 'bold',
    color: '#3e2723',
  },
  bottomActions: {
    padding: 20,
    gap: 12,
  },
  listPadding: {
    padding: 30,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#bcaaa4',
  },
  statLabel: {
    fontSize: 18,
    color: '#4e342e',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 18,
    color: '#4e342e',
  },
  btnPrimary: {
    backgroundColor: '#5d4037',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSecondary: {
    backgroundColor: '#8d6e63',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDanger: {
    backgroundColor: '#a1887f',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});