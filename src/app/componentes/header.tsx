import {
  View,
  TextInput,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import React, {useState} from "react";
import {Cores} from '../globais/cores';
import { Feather, AntDesign, MaterialIcons } from "@expo/vector-icons";

import {Props} from '../globais/props';

export default function Header({ onProfilePress, onFilterPress, onHelpPress, onSearch}: Props){
  const [searchText, setSearchText]= useState("");  
  const handleTextChange = (text: string)=>{
    setSearchText(text);
    onSearch?.(text);
  }
  return (
        <View style={styles.header}>
            <Pressable
            accessibilityLabel="Filtrar"
            onPress={onFilterPress}
            style={styles.circleButton}
            >
            <Feather name="filter" size={20} color={Cores.laranjaPrincipal} />
            </Pressable>

{/* <Pressable onPress={onFilterPress} style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Pesquisar</Text>
            </Pressable> */}
            <View style={styles.searchContainer}>
                <Feather name="search" size={18} color={Cores.branco} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Pesquisar..."
                    placeholderTextColor="rgba(255, 255, 255, 0.6)" // Cor do texto de exemplo
                    value={searchText}
                    onChangeText={handleTextChange} // Atualiza o estado ao digitar
                    returnKeyType="search" // Muda o botão do teclado para "Pesquisar"
                    underlineColorAndroid="transparent"
                    onSubmitEditing={() => console.log("Pesquisar por:", searchText)} // Ação ao clicar em buscar no teclado
                />
            </View>

            <Pressable
            accessibilityLabel="Ajuda"
            onPress={onHelpPress}
            style={styles.circleButton}
            >
              
            <MaterialIcons name="question-mark" size={20} color={Cores.laranjaPrincipal} />
            </Pressable>
        </View>
    );
}
const styles = StyleSheet.create({

  header: {
    backgroundColor: Cores.laranjaPrincipal,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Cores.branco,
    alignItems: "center",
    justifyContent: "center",
  },
  filterButton: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: Cores.rosaDestaques,
    
    alignItems: "center",
    justifyContent: "center",
  },
  filterButtonText: {
    color: Cores.branco,
    fontWeight: "700",
    fontSize: 16,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    height: 40,
    borderRadius: 20,
    //backgroundColor: Cores.verdePrincipal,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    paddingHorizontal: 12,
    // Garante que o container não mude de tamanho de jeito nenhum
    overflow: 'hidden', 
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    color: Cores.branco,
    fontSize: 15,
    fontWeight: "500",
    // ISSO IMPEDE O TEXTINPUT DE SE MOVER OU CRIAR BORDAS INTERNAS:
    paddingVertical: 0,   
    margin: 0,
    borderWidth: 0,
    outlineStyle: 'none', 
    outlineWidth: 0,
    boxShadow: 'none',  // Garante que nenhum efeito de sombra apareça na Web
  },
});