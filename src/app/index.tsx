import cachorro from '@/assets/cachorro.jpg';
import { Link } from 'expo-router';
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";


  

export default function Index() {
  const [nome, setNome] = useState<string>('');
  return (
    <View style={styles.container}>

      <Link href="/aluno" asChild>
        <Pressable style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8,
          backgroundColor: "#14b15a",
          alignContent: "center",
          justifyContent: "center"
        }}>
          <Text style={{ color: "#ffffff", textAlign: "center" }}>Clique aqui para ir até Alunos</Text>
        </Pressable>
      </Link>

      <Link href="/professor" asChild>
        <Pressable style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8,
          backgroundColor: "#14b15a",
          alignContent: "center",
          justifyContent: "center"
        }}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Clique aqui para ir até Professores</Text>
        </Pressable>
      </Link>
      
      <TextInput
        style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8
          
        }}
        onChangeText={setNome} // o que acontece quando o valor é atualizado
        value={nome} // valor associado ao TextInput
      />
      

      <Pressable
        onPress={() => { alert(nome) }}
        onLongPress={() => { alert('Segurou o botão!') }}
        delayLongPress={5500}
        style={{
          backgroundColor: "#001fe8",
          width: "40%",
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 10,
          paddingRight: 10,
          borderRadius: 8
        }}
        >
          <Text style={{
            color: "#fff", alignContent: "center",
            textAlign: "center"
          }}
          >Clique aqui</Text>
      </Pressable>


      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Text> Esse é um exemplo de texto </Text>

      <Image
      style={{
        width:300,
        height:300,
      }}
        source={{  uri: 'https://t3.ftcdn.net/jpg/00/94/43/10/240_F_94431079_cK635teKjSmXFXVxtSQ59C3LxKCrkEcC.jpg'
        }} 

      />

      <Image
      style={{
        width:300,
        height:300,
      }}
        source={cachorro}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
