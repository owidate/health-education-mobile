import { useEffect, useState } from 'react';
import { Button, FlatList, Pressable, SafeAreaView, Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [cards, setCards] = useState([]);
  const [q, setQ] = useState('');
  const [a, setA] = useState('');
  const [open, setOpen] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('cards').then((v) => v && setCards(JSON.parse(v)));
  }, []);

  const add = () => {
    if (!q.trim() || !a.trim()) return;
    const next = [...cards, { id: String(Date.now()), q, a }];
    setCards(next);
    AsyncStorage.setItem('cards', JSON.stringify(next));
    setQ('');
    setA('');
  };

  const box = { borderWidth: 1, borderColor: '#ccc', padding: 12, margin: 6 };
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: 48 }}>
      <TextInput style={box} placeholder="Question" value={q} onChangeText={setQ} />
      <TextInput style={box} placeholder="Answer" value={a} onChangeText={setA} />
      <Button title="Add card" onPress={add} />
      <FlatList
        data={cards}
        renderItem={({ item }) => (
          <Pressable style={box} onPress={() => setOpen(open === item.id ? null : item.id)}>
            <Text>{open === item.id ? item.a : item.q}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
