import { ScrollView, StyleSheet, Text, View, StatusBar } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLOR, CORNERRADIUS, SPACING } from "../styles";
import WalletCard from "../Components/WalletCards";
import OutlineAdd from "../assets/svg/Outlined-add.svg";
import AnimatedListItem from "../Utils/AnimatedListItem";

const Wallet = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView
        style={{ flex: 1, alignItems: "center", backgroundColor: "white" }}
      >
        <View
          style={{
            padding: 20,
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ gap: 2, flexDirection: "column" }}>
            <Text
              style={{
                fontSize: 24,
                lineHeight: 32,
                letterSpacing: -1,
                fontWeight: "500",
                color: "#121212",
              }}
            >
              Wallet
            </Text>

            <Text
              style={{
                fontSize: 14,
                lineHeight: 18,
                letterSpacing: 0,
                fontWeight: "400",
                color: "#121212",
              }}
            >
              8 Credit • 2 Debit • 1 Forex
            </Text>
          </View>
          {/* +button */}
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#3857FF",
              borderRadius: CORNERRADIUS["cr-xl"],
              width: 36,
              height: 36,
            }}
          >
            <OutlineAdd width={20} height={20} />
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 150,
          }}
        >
          <View
            style={{
              gap: SPACING["primitives-spacing-8"],
              flexDirection: "column",
              alignItems: "center",
              paddingHorizontal: SPACING["primitives-spacing-8"],
            }}
          >
            <AnimatedListItem index={0}>
              <WalletCard
                title="Wallet Reserve"
                titleColor="#121212"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/White-Reserve2.png")}
                logo={require("../assets/images/VISA-grey.png")}
                buttonText="See details"
                buttonStyle={"outlineDark"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={1}>
              <WalletCard
                title="PVR"
                titleColor="#FCFCFC"
                subtitle="Debit ••1234"
                bgImage={require("../assets/images/White-Reserve3.png")}
                logo={require("../assets/images/VISA.png")}
                buttonText="See details"
                buttonStyle={"outlineLight"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={2}>
              <WalletCard
                title="White Reserve"
                titleColor="#121212"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/White-Reserve4.png")}
                logo={require("../assets/images/VISA-grey.png")}
                buttonText="See details"
                buttonStyle={"outlineDark"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={3}>
              <WalletCard
                title="Solitaire"
                titleColor="#FCFCFC"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/White-Reserve5.png")}
                logo={require("../assets/images/VISA.png")}
                buttonText="See details"
                buttonStyle={"outlineLight"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={4}>
              <WalletCard
                title="Business Platinum"
                titleColor="#FCFCFC"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/White-Reserve6.png")}
                logo={require("../assets/images/VISA.png")}
                buttonText="See details"
                buttonStyle={"outlineLight"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={5}>
              <WalletCard
                title="Digital Rupee"
                titleColor="#121212"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/White-Reserve7.png")}
                logo={require("../assets/images/rupee-grey.png")}
                buttonText="See details"
                buttonStyle={"outlineDark"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={6}>
              <WalletCard
                title="Kotak Infinity"
                titleColor="#FCFCFC"
                subtitle="Credit ••1234"
                bgImage={require("../assets/images/WhiteReserve8.png")}
                logo={require("../assets/images/VISA.png")}
                buttonText="See details"
                buttonStyle={"outlineLight"}
              />
            </AnimatedListItem>

            <AnimatedListItem index={7}>
              <WalletCard
                title="Recharge Forex"
                titleColor="#FCFCFC"
                subtitle="Prepaid Forex"
                bgImage={require("../assets/images/WhiteReserve9.png")}
                logo={require("../assets/images/VISA.png")}
                buttonText="See details"
                buttonStyle={"outlineLight"}
              />
            </AnimatedListItem>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default Wallet;

const styles = StyleSheet.create({});
