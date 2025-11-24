import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'react-native-linear-gradient'
import icons from "../constants/icons";
import { SPACING, BACKGROUND, CORNERRADIUS } from "../styles";
import { Divider, InfoCard } from "../Components";
import AnimatedListItem from "../Utils/AnimatedListItem";

const Menu = () => {
  const [toggleBg, setToggleBg] = useState(false);

  const handleScroll = (e) => {
    const y = e.nativeEvent.contentOffset.y;
    if (18 > y) {
      setToggleBg(false);
    } else {
      setToggleBg(true);
    }
  };
  return (
    <>
      <StatusBar
        barStyle={toggleBg ? "dark-content" : "light-content"}
        animated={true}
      />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: toggleBg
            ? BACKGROUND["background-1-default-base"]
            : "#B8071E",
          paddingVertical: SPACING["primitives-spacing-4"],
        }}
      >
        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 140,
            backgroundColor: BACKGROUND["background-2-default-base"],
          }}
        >
          <LinearGradient
            colors={[
              "#B8071E",
              "#FA1432",
              BACKGROUND["background-2-default-base"],
            ]}
            locations={[0, 0.3, 0.8]}
            style={styles.container}
          >
            <View style={styles.card}>
              <View style={{ gap: 24, alignItems: "center" }}>
                {/* logo + CRN XX 1234 */}
                <View
                  style={{ gap: 6, flexDirection: "row", alignItems: "center" }}
                >
                  <icons.kotakLogo width={20} height={20} />
                  <Text style={styles.text}>CRN XX1234</Text>
                </View>

                <Text style={styles.name}>Srikrishna Moorthy Longname</Text>

                <View style={{ gap: 36, flexDirection: "row" }}>
                  <Pressable
                    style={({ pressed }) => [
                      { opacity: pressed ? 0.7 : 1 },
                      styles.buttons,
                    ]}
                  >
                    <icons.accountDetails width={20} height={20} />
                    <Text style={styles.label}>Account details</Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [
                      { opacity: pressed ? 0.7 : 1 },
                      styles.buttons,
                    ]}
                  >
                    <icons.viewQR width={20} height={20} />
                    <Text style={styles.label}>View QR</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </LinearGradient>

          <View style={{ paddingBottom: 8, alignItems: "center" }}>
            <LinearGradient
              colors={["#EEEEEE", "#FA1432", "#EEEEEE"]}
              locations={[0, 0.5, 1]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: 4,
                width: "264",
                borderRadius: 4,
              }}
            />
          </View>

          <View style={{ gap: 24 }}>
            <View style={{ gap: 8 }}>
              <View style={styles.infocards}>
                <AnimatedListItem index={0}>
                  <View style={styles.info}>
                    <InfoCard
                      cardType={"update"}
                      Icon={icons.update}
                      title={"App update available"}
                      subTitle={"5.7.8"}
                    />
                  </View>
                </AnimatedListItem>
                <Divider />
                <AnimatedListItem index={1}>
                  <View style={styles.info}>
                    <InfoCard
                      cardType={"new"}
                      Icon={icons.whatsNew}
                      title={"What's new?"}
                      newText={"2 NEW"}
                    />
                  </View>
                </AnimatedListItem>
              </View>

              <View style={styles.infocards}>
                {[
                  { icon: icons.support, title: "Help and support" },
                  { icon: icons.notifications, title: "Notifications" },
                  { icon: icons.setting, title: "App settings" },
                  { icon: icons.tips, title: "Security tips" },
                  { icon: icons.feedback, title: "Give Feedback" },
                  {
                    icon: icons.signOut,
                    title: "Sign out",
                    cardType: "signOut",
                  },
                ].map((item, idx) => (
                  <React.Fragment key={idx}>
                    <AnimatedListItem index={idx + 2}>
                      <View style={styles.info}>
                        <InfoCard
                          cardType={item.cardType}
                          Icon={item.icon}
                          title={item.title}
                        />
                      </View>
                    </AnimatedListItem>

                    {idx < 5 && <Divider />}
                  </React.Fragment>
                ))}
              </View>
            </View>

            <View style={{ paddingHorizontal: 20 }}>
              <View style={{ gap: 16 }}>
                <View style={{ gap: 6 }}>
                  <Text style={styles.version}>App version 5.2.8</Text>
                  <Text style={styles.about}>
                    Last signed-in on 9 Aug 2023, 17:14:20
                  </Text>
                </View>
                <Text style={styles.about}>
                  Privacy policy • Privacy policy EU • Terms & conditions
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: SPACING["primitives-spacing-16"],
  },
  card: {
    marginHorizontal: SPACING["primitives-spacing-4"],
    backgroundColor: BACKGROUND["background-1-default-base"],
    borderRadius: CORNERRADIUS["cr-xl"],
    paddingHorizontal: 32,
    paddingTop: 40,
    paddingBottom: 32,
  },
  text: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: "500",
    color: "#666666",
  },
  name: {
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -1,
    textAlign: "center",
    fontWeight: "500",
  },
  buttons: {
    gap: 4,
    paddingVertical: 16,
    flexDirection: "row",
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    fontWeight: "500",
  },
  infocards: {
    backgroundColor: BACKGROUND["background-1-default-base"],
    borderRadius: CORNERRADIUS["cr-xl"],
  },
  info: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  version: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: "500",
    color: "#121212",
  },
  about: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: "400",
    color: "#666666",
  },
});
