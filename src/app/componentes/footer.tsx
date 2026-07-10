import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import {Cores} from '../globais/cores';
import { Feather, AntDesign } from "@expo/vector-icons";
import {Props} from '../globais/props';
import { router } from 'expo-router';

export default function Footer({activeTab, onTabChange}:Props){
  const handleHomePress = () => {
        // Dispara o callback original se a tela pai precisar saber
        onTabChange?.("home"); 
        
        // Redireciona para a rota desejada (ex: se for a raiz, use "/" ou o caminho da tela "usuario/login/login")
        router.push("../home/home"); // <-- COLOQUE O CAMINHO DA SUA TELA AQUI
    };
    return (
        <View style={styles.nav}>
            <Pressable
            accessibilityLabel="Localização"
            onPress={() => onTabChange?.("location")}
            style={styles.navButton}
            >
            <Feather name="user" size={20} color={Cores.branco}/>
            </Pressable>

            <Pressable
            accessibilityLabel="Início"
            onPress={handleHomePress}
            style={[
                styles.navButton,
                styles.navButtonHome,
                activeTab === "home" && styles.navButtonHomeActive,
            ]}
            >
            <Feather
                name="home"
                size={22}
                color={activeTab === "home" ? Cores.verdeEscuro : Cores.branco}
            />
            </Pressable>

            <Pressable
            accessibilityLabel="Avisos"
            onPress={() => onTabChange?.("announcements")}
            style={styles.navButton}
            >
            <Feather name="volume-2" size={20} color={Cores.branco} />
            </Pressable>
      </View>
    );
}
const styles = StyleSheet.create({
    nav: {
    backgroundColor: Cores.verdeEscuro,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 32,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  navButtonHome: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  navButtonHomeActive: {
    backgroundColor: Cores.branco,
    borderWidth: 4,
    borderColor: Cores.laranja,
  },
});
