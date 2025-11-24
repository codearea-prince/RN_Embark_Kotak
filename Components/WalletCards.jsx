import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import OutlineButton from "./OutlineButton";
import { COLOR, CORNERRADIUS, SPACING, TYPOGRAPHY } from "../styles";

const WalletCard = ({
  title,
  titleColor,
  subtitle,
  bgImage,
  logo,
  width = '100%',
  height = 211,
  buttonText,
  buttonStyle
}) => {
  return (
    <View
      style={[
        {
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          borderRadius: 16,
          minWidth:'100%',
          height,
        },
      ]}
    >
      {/* BACKGROUND IMAGE */}
      <Image
        source={bgImage}
        style={[
          {
            width,
            height,
            position: "absolute",
          }
        ]}
        resizeMode="cover"
      />

      {/* TOP TEXT */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 24,
        }}
      >
        <View style={{ gap: SPACING["primitives-spacing-2"] }}>
          <Text
            style={[
              //   TYPOGRAPHY.headline.H3,
              {
                fontSize: 16,
                lineHeight: 22,
                letterSpacing: 0,
                fontWeight: "500",
              },
              titleColor && { color: titleColor },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              //   TYPOGRAPHY.headline.H5,
              {
                fontSize: 12,
                lineHeight: 16,
                letterSpacing: 0,
                fontWeight: "500",
              },

              titleColor && { color: titleColor },
            ]}
          >
            {subtitle}
          </Text>
        </View>
      </View>

      {/* BOTTOM ROW */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: SPACING["primitives-spacing-16"],
        }}
      >
        {/* LOGO */}
        <View
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <Image
            source={logo}
            style={{ maxWidth: 64, height: 36 ,minWidth:22, alignSelf:'flex-start'}}
            resizeMode="contain"
          />
        </View>

        {/* BUTTON */}
        <OutlineButton title={buttonText} type={buttonStyle} />
      </View>
    </View>
  );
};

export default WalletCard;

const styles = StyleSheet.create({});
