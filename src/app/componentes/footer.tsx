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
// type NavTab = "location" | "home" | "announcements";
// interface FooterProps {
//   activeTab?: NavTab;
//   onTabChange?: (tab: NavTab) => void;
// }
import {Props} from '../globais/props';

export default function Footer({activeTab, onTabChange}:Props){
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
            onPress={() => onTabChange?.("home")}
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
