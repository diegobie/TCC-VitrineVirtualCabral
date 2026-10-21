import {
    View,
    TextInput,
    Text,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
} from "react-native";
import React, { useState } from "react";
import { Cores } from '../../globais/cores';
import { Feather, AntDesign, MaterialIcons } from "@expo/vector-icons";

import { Props } from '../../globais/props';
import { styles } from "@/src/globais/styles";

export default function Header_comerciante({ onHelpPress}: Props) {
    return(
    <View style={styles.headerComerciante}>
        <View style={styles.tituloPillComerciante}>
            <Text style={styles.tituloPillTextComerciante}>Meus comércios</Text>
        </View>

        <Pressable
            accessibilityLabel="Ajuda"
            onPress={onHelpPress}
            style={styles.circleButtonComerciante}
        >
            <MaterialIcons name="question-mark" size={20} color={Cores.Principal} />
        </Pressable>
    </View>
    );}