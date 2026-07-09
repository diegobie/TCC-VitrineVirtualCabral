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

export default function Header({ onProfilePress, onFilterPress, onHelpPress }: Props){
    return (
        <View style={styles.header}>
            <Pressable
            accessibilityLabel="Perfil"
            onPress={onProfilePress}
            style={styles.circleButton}
            >
            <Feather name="filter" size={20} color={Cores.verdeEscuro} />
            </Pressable>

            <Pressable onPress={onFilterPress} style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Filtrar</Text>
            </Pressable>

            <Pressable
            accessibilityLabel="Ajuda"
            onPress={onHelpPress}
            style={styles.circleButton}
            >
            <Feather name="help-circle" size={20} color={Cores.verdeEscuro} />
            </Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
  
  header: {
    backgroundColor: Cores.verdeEscuro,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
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
    backgroundColor: Cores.verdePrincipal,
    alignItems: "center",
    justifyContent: "center",
  },
  filterButtonText: {
    color: Cores.branco,
    fontWeight: "700",
    fontSize: 16,
  },
});
