import { View, Text, Pressable } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";

import { Cores } from '../../globais/cores';
import { styles } from "@/src/globais/styles";

type HeaderPadraoProps = {
    titulo: string;
    onHelpPress?: () => void;
    // Use mostrarAjuda={false} nas telas que não devem ter o botão
    mostrarAjuda?: boolean;
};

export default function HeaderPadrao({ titulo, onHelpPress, mostrarAjuda = true }: HeaderPadraoProps) {
    return (
        <View style={styles.headerComerciante}>
            <View style={styles.tituloPillComerciante}>
                <Text style={styles.tituloPillTextComerciante}>{titulo}</Text>
            </View>

            {mostrarAjuda && (
                <Pressable
                    accessibilityLabel="Ajuda"
                    onPress={onHelpPress}
                    style={styles.circleButtonComerciante}
                >
                    <MaterialIcons name="question-mark" size={20} color={Cores.Principal} />
                </Pressable>
            )}
        </View>
    );
}