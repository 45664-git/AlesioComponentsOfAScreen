import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <View style={styles.container1}>
        <Text style={styles.containerText1}>navbar</Text>
      </View>

      <View style={styles.container2}>
        <Text style={styles.containerText2}>Image/Video</Text>
      </View>

      <View style={styles.container3}>
        <Text style={styles.containerText3}>Section2</Text>
      </View>

      <View style={styles.container4}>
        <Text style={styles.containerText4}>Footer</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  // Container heights: change `height` values (numbers, in device-independent pixels)
  container1: {
    height: 60,
    backgroundColor: '#ff0000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    height: 350,
    backgroundColor: '#299b2fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container3: {
    height: 260,
    backgroundColor: '#285aa5ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container4: {
    height: 120,
    backgroundColor: '#e0a80dff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Text color styles per container: change the `color` value here
  containerText1: { color: '#000000ff', fontSize: 25, fontWeight: '600' },
  containerText2: { color: '#eccb0cff', fontSize: 45, fontWeight: '600' },
  containerText3: { color: '#ffffff', fontSize: 30, fontWeight: '600' },
  containerText4: { color: '#000000', fontSize: 25, fontWeight: '600' },
});
