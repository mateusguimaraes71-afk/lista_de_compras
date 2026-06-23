import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";
import {useState} from 'react';

export default function App() {
  const [produto, setProduto] = useState ('');
  const [quantidade, setQuantidade] = useState('');

  const [listaCompras, setListaCompras] = useState<any[]>([]);
  const adicionarItem = () => {
    if (produto.trim() === '' || quantidade.trim() === '') {
      alert('Por favor, preencha o produto e a quantidade!');
      return;
    }
    const novoItem = {
      id: Date.now().toString(),
      nome: produto,
      qtd: quantidade
    };

    setListaCompras([...listaCompras, novoItem]);

    setProduto('');
    setQuantidade('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Compras</Text>

      <TextInput
        placeholder="Digite um item"
        value={produto}
        onChangeText={(text) => setProduto(text)}
        style={styles.input}
      />

      <TextInput
        placeholder="Quantidade"
        value={quantidade}
        onChangeText={(text) => setQuantidade(text)} 
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarItem}>
        <Text style={styles.textoBotao}>Adicionar à Lista</Text>
      </TouchableOpacity>

      <FlatList
        data={listaCompras}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoProduto}>{item.nome}</Text>
            <Text style={styles.textoQuantidade}>Qtd: {item.qtd}</Text>
          </View>
        )} 
        style={styles.listaComponente}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#28a745', // Cor verde para combinar com compras
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listaComponente: {
    marginTop: 10,
  },
  itemLista: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row', // Alinha o nome e a quantidade na mesma linha
    justifyContent: 'space-between', // Joga o nome para a esquerda e a quantidade para a direita
    alignItems: 'center'
  },
  textoProduto: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333'
  },
  textoQuantidade: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
    backgroundColor: '#e9ecef',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5
  },
});