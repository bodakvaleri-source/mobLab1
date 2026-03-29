import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('0');

  const handleSetValue = () => {
    const parsedValue = parseInt(inputValue, 10);

    if (isNaN(parsedValue)) {
      setCount(0);
      setInputValue('0');
      Keyboard.dismiss();
      return;
    }

    setCount(parsedValue);
    Keyboard.dismiss();
  };

  const counterColor = count < 0 ? 'red' : count > 0 ? 'green' : 'black';

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={[styles.counter, { color: counterColor }]}>
          {count}
        </Text>

        <View style={styles.buttonsRow}>
          <Pressable
            style={[styles.button, styles.minusButton]}
            onPress={() => setCount(count - 1)}
          >
            <Text style={styles.buttonText}>-</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.plusButton]}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Введіть початкове значення"
          keyboardType="numeric"
          value={inputValue}
          onChangeText={setInputValue}
        />

        <Pressable style={styles.setButton} onPress={handleSetValue}>
          <Text style={styles.setButtonText}>Встановити значення</Text>
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  counter: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  minusButton: {
    backgroundColor: '#ef4444',
  },
  plusButton: {
    backgroundColor: '#22c55e',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 18,
    marginBottom: 15,
  },
  setButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  setButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});