import { Link } from 'expo-router';
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function professor() {
    return (
        <View
            style={{
                flex: 2,
                alignItems: "center",
                justifyContent: "center",
            }}

        >
            <Text>Tela de professores</Text>
        </View>
    );
}