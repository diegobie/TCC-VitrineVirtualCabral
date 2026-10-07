import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import {Cores} from '../../globais/cores';
import { Feather, AntDesign, Ionicons, Octicons } from "@expo/vector-icons";
import {Props} from '../../globais/props';
import { router } from 'expo-router';

export default function Footer({activeTab, onTabChange, tipoUser}:Props){
  const handleHomePress = () => {
        onTabChange?.("home"); 
        if(tipoUser==="cliente"){
          router.push("../cliente/home");
        } else if(tipoUser==="comerciante"){
          router.push("../comerciante/home");
        }
         
    };
  const handleAnunciosPress = () => {
        onTabChange?.("anuncios"); 
        if(tipoUser==="cliente"){
          router.push("../cliente/anuncios"); 
        } else if(tipoUser==="comerciante"){
          router.push("../comerciante/anuncios");
        }
        
    };
  const handlePerfilPress = () => {
        onTabChange?.("perfil"); 
        if(tipoUser==="cliente"){
          router.push("../cliente/perfil"); 
        } else if(tipoUser==="comerciante"){
          router.push("../comerciante/perfil");
        }
          
    }

    return (
        <View style={styles.nav}>
            <Pressable
            accessibilityLabel="Perfil"
            onPress={handlePerfilPress}
            style={ [styles.navButton,
                    styles.navButtonSelected,
                    activeTab === "perfil" && styles.navButtonActive,
                  ]}
            >
            <Feather 
                name="user" 
                size={22} 
                color={activeTab === "perfil" ? Cores.Destaques : Cores.branco}
                />
            </Pressable>

            <Pressable
            accessibilityLabel="Início"
            onPress={handleHomePress}
            style={[
                styles.navButton,
                styles.navButtonSelected,
                activeTab === "home" && styles.navButtonActive,
            ]}
            >
            <Feather
                name="home"
                size={22}
                color={activeTab === "home" ? Cores.Destaques : Cores.branco}
            />
            </Pressable>

            <Pressable
            accessibilityLabel="Avisos"
            onPress={handleAnunciosPress}
            style={[
              styles.navButton,
              styles.navButtonSelected,
              activeTab === "anuncios" && styles.navButtonActive,
            ]}
            >
            <Octicons name="megaphone" size={20} 
            color={activeTab === "anuncios" ? Cores.Destaques : Cores.branco}/>
            </Pressable>
            
      </View>
    );
}
const styles = StyleSheet.create({
    nav: {
    backgroundColor: Cores.Principal,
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
  navButtonSelected: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  navButtonActive: {
    backgroundColor: Cores.branco,
    borderWidth: 4,
    borderColor: Cores.Destaques,
  },
});
