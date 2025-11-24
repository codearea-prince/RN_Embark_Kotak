import React from "react";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLOR, TYPOGRAPHY } from "../styles";
import icons from "../constants/icons";

const MutualFundsBanner = () => {
    return (
        <ImageBackground
            source={icons.mutualFunds}
            style={styles.container}
            imageStyle={styles.bgImage}
        >
            <View style={styles.content}>
                <Text style={[TYPOGRAPHY.headline.H2, { color: COLOR['neutral-nc-96'] }, styles.title]}>
                    Invest in Mutual{"\n"}Funds with just ₹100
                </Text>

                <Text style={[TYPOGRAPHY.bodycopy.B2, { color: COLOR['neutral-nc-67'] }, styles.subtitle]}>
                    Start your wealth journey and grow{"\n"}
                    steadily, one instalment at a time.
                </Text>

                <TouchableOpacity style={styles.button}>
                    <Text style={[TYPOGRAPHY.headline.H4, { color: COLOR['neutral-nc-7'] }]}>Get started</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
};

export default MutualFundsBanner;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "380",
        borderRadius: 20,
        overflow: "hidden",
        justifyContent: "flex-start",
    },

    bgImage: {
        resizeMode: "cover",
    },

    content: {
        paddingTop: 32,
        alignItems: "center",
    },

    title: {
        textAlign: "center",
        marginBottom: 8,
    },

    subtitle: {
        textAlign: "center",
        marginBottom: 24,
    },

    button: {
        backgroundColor: "#FFFFFF",
        paddingVertical: 13,
        paddingHorizontal: 18,
        borderRadius: 56,
    },
});