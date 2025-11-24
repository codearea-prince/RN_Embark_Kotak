import React , { useState, useEffect } from 'react'
import { Image, StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import LinearGradient from 'react-native-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'

import { SPACING, CORNERRADIUS, TYPOGRAPHY, BACKGROUND, COLOR, } from "../styles";
import { ButtonLink, Card, SectionTitle, IconButton, Chips, LabelButton, StatusBadges, FeatureCard, LoanCard, MutualFundsBanner, Divider, OutlineButton, ProgressBar } from "../Components"
import icons from '../constants/icons';
import SelfTransfer from "../assets/svg/self-transfer.svg";
import Bills from "../assets/svg/bills.svg";
import Search from "../assets/svg/search.svg";
import OneView from "../assets/svg/oneview.svg";
import RightArrow from "../assets/svg/right-grey-arrow.svg";
import BankTransfer from "../assets/svg/bank-transfer.svg";
import SendMoneyAbroad from "../assets/svg/send-money-abroad.svg";
import ScanQR from "../assets/svg/scan-qr.svg";
import PayContacts from "../assets/svg/pay-contacts.svg";

const Home = () => {
  const [opacity, setOpacity] = useState(0);

  useEffect( ()=>{
    handleScroll();
  },[])

  const handleScroll = (e) => {
    const y = e.nativeEvent.contentOffset.y;

    // if (46 > y) {
    //   setOpacity(0)
    // } else { 
    //   setOpacity(1) 
    // }

    // Clamp scroll range to 30–40
    const clampedY = Math.min(Math.max(y, 30), 40);

    // Map 30–40 → 0–10
    const newOpacity = ((clampedY - 30) / (40 - 30)) * 10;

    setOpacity(Number((newOpacity / 10).toFixed(1)));
    
  };




  return (
    <>
      <StatusBar barStyle={opacity === 1 ? "dark-content" : "light-content"} animated={true} />
      <SafeAreaView style={{ flex: 1, backgroundColor: opacity === 1 ? '#FFFFFF' : '#B8071E', paddingVertical: SPACING['primitives-spacing-4'], position: 'relative' }}>
        {/* Header */}
        <View style={[styles.header, { opacity: opacity }]}>
          <IconButton Icon={Search} />
          <Image
            source={require('../assets/images/kotak-logo-1.png')}
            style={{ width: 36.5, height: 36.5 }}
          />
          <IconButton Icon={OneView} />
        </View>

        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 120,
            gap: SPACING['primitives-spacing-8'],
            backgroundColor: BACKGROUND['background-2-default-base']
          }}
        >
          <LinearGradient
            colors={['#B8071E', '#FA1432', BACKGROUND['background-2-default-base'],]}
            locations={[0, 0.2, 0.6]}
            style={styles.container}
          >
            <View style={styles.card}>
              <View style={{ opacity: 1, padding: 12, height: 68, justifyContent: "space-between", flexDirection: 'row' }}>
                <IconButton Icon={Search} />
                <Image
                  source={require('../assets/images/kotak-logo-1.png')}
                  style={{ width: 36.5, height: 36.5 }}
                />
                <IconButton Icon={OneView} />
              </View>

              <View style={styles.accountContainer}>
                <View style={{ flexDirection: 'column', gap: SPACING['primitives-spacing-4'], alignItems: 'center' }}>
                  <View style={{ flexDirection: 'column', gap: SPACING['primitives-spacing-8'], alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', gap: SPACING['primitives-spacing-4'], justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={[TYPOGRAPHY.title.T1, { color: COLOR['neutral-nc-40'], textTransform: "uppercase", }]}>
                        Savings XX1234
                      </Text>
                      <StatusBadges badgeName={'P'} type={'info'} />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={[TYPOGRAPHY.amount.A3, { fontWeight: '400', marginTop: 4 }]}>₹</Text>
                      <Text style={[TYPOGRAPHY.amount.A1]}>80,50,000</Text>
                      <Text style={[TYPOGRAPHY.amount.A4, { marginTop: 5 }]}>.89</Text>
                    </View>
                  </View>
                  <Text style={[TYPOGRAPHY.headline.H5, { color: COLOR['neutral-nc-40'] }]}>As of 6:56 PM</Text>
                </View>

                <LabelButton label={'View account details'} />
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: SPACING['primitives-spacing-16'], borderBottomWidth: 0.5, borderBottomColor: COLOR['neutral-nc-87'] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING['primitives-spacing-10'] }}>
                  <Image source={require('../assets/images/kotak-logo-2.png')} style={{ width: 20, height: 20 }} />
                  <Text style={[TYPOGRAPHY.bodycopy.B2, { color: COLOR['neutral-nc-7'] }]}>Current XX2288</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING['primitives-spacing-6'] }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={[{ fontWeight: 400, fontSize: 16, lineHeight: 22, letterSpacing: 0 }, { color: COLOR["neutral-nc-7"] }]}>₹</Text>
                    <Text style={[TYPOGRAPHY.amount.A7, { color: COLOR['neutral-nc-7'] }]}>80,50,000</Text>
                  </View>
                  <RightArrow />
                </View>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: SPACING['primitives-spacing-16'], borderBottomWidth: 0.5, borderBottomColor: COLOR['neutral-nc-87'] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING['primitives-spacing-10'] }}>
                  <Image source={require('../assets/images/kotak-logo-2.png')} style={{ width: 20, height: 20 }} />
                  <Text style={[TYPOGRAPHY.bodycopy.B2, { color: COLOR['neutral-nc-7'] }]}>Current XX2288</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING['primitives-spacing-6'] }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={[{ fontWeight: 400, fontSize: 16, lineHeight: 22, letterSpacing: 0 }, { color: COLOR["neutral-nc-7"] }]}>₹</Text>
                    <Text style={[TYPOGRAPHY.amount.A7, { color: COLOR['neutral-nc-7'] }]}>80,50,000</Text>
                  </View>
                  <RightArrow />
                </View>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipWrapper}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: SPACING['primitives-spacing-12'],
                    overflow: 'hidden'
                  }}
                >
                  <Chips label="Self transfer" Icon={SelfTransfer} />
                  <Chips label="Bank Transfer" Icon={BankTransfer} />
                  <Chips label="Send Money Abroad" Icon={SendMoneyAbroad} />
                </View>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SPACING['primitives-spacing-12'],
                  overflow: 'hidden'
                }}>

                  <Chips label="Scan QR" Icon={ScanQR} />
                  <Chips label="Bill" Icon={Bills} />
                  <Chips label="Pay Contact" Icon={PayContacts} />
                </View>
              </ScrollView>
            </View>
          </LinearGradient>

          {/* Banner card */}
          <View style={{ position: 'relative', backgroundColor: BACKGROUND['background-1-default-base'], padding: SPACING['primitives-spacing-20'], borderRadius: CORNERRADIUS['cr-xl'], overflow: 'hidden' }}>
            <Image source={require('../assets/images/Demat-account-nudge-banner.png')} style={{ position: 'absolute', top: 0, right: 0, objectFit: 'fill' }} />
            <Text style={[TYPOGRAPHY.headline.H4, { width: 200, color: COLOR['neutral-nc-7'] }]}>Open a Demat account to grow your investment portfolio.</Text>
          </View>

          {/* credit card section */}
          <View style={{
            backgroundColor: BACKGROUND['background-1-default-base'],
            borderRadius: CORNERRADIUS['cr-xl'],
            paddingTop: SPACING['primitives-spacing-16'],
            paddingBottom: SPACING['primitives-spacing-20'],
            flexDirection: 'column',
            gap: SPACING['primitives-spacing-12']
          }}>
            <SectionTitle title="Credit card" />
            <View style={{ position: 'relative', alignItems: 'center', paddingHorizontal: SPACING['primitives-spacing-16'], height: 266 }}>
              {/* white Reserve */}
              <View style={{ position: 'relative', overflow: 'hidden', borderRadius: CORNERRADIUS['cr-l'], width: '100%', height: 192 }}>
                <Image source={require('../assets/images/White-Reserve2.png')} style={{ width: '100%', height: 192, position: 'absolute' }} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: SPACING['primitives-spacing-16'] }}>
                  <View style={{ gap: SPACING['primitives-spacing-2'] }}>
                    <Text style={[TYPOGRAPHY.headline.H3, { color: COLOR['neutral-nc-7'] }]}>White Reserve</Text>
                    <Text style={[TYPOGRAPHY.headline.H5, { color: COLOR['neutral-nc-7'] }]}>Credit ••1234</Text>
                  </View>
                  <View style={{ gap: SPACING['primitives-spacing-6'] }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Text style={[{ fontWeight: 400, fontSize: 16, lineHeight: 22, letterSpacing: 0 }, { color: COLOR["neutral-nc-7"] }]}>₹</Text>
                      <Text style={[TYPOGRAPHY.amount.A7, { color: COLOR['neutral-nc-7'] }]}>2,00,000</Text>
                    </View>
                    <ProgressBar progress={0.35} progressBgColor={COLOR['neutral-nc-93']} progressColor={COLOR['neutral-nc-7']} />
                  </View>
                </View>
              </View>

              <View style={{ flexDirection: 'column', justifyContent: 'space-between', position: 'absolute', top: 70, overflow: 'hidden', backgroundColor: 'blue', borderRadius: CORNERRADIUS['cr-l'], width: '100%', height: 192 }}>
                <Image source={require('../assets/images/White-Reserve5.png')} style={{ width: '100%', height: 192, position: 'absolute', opacity: 0.88 }} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: SPACING['primitives-spacing-16'] }}>
                  <View style={{ gap: SPACING['primitives-spacing-2'] }}>
                    <Text style={[TYPOGRAPHY.headline.H3, { color: COLOR['neutral-nc-96'] }]}>Solitaire</Text>
                    <Text style={[TYPOGRAPHY.headline.H5, { color: COLOR['neutral-nc-96'] }]}>Credit ••1234</Text>
                  </View>
                  <View style={{ gap: SPACING['primitives-spacing-6'] }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Text style={[{ fontWeight: 400, fontSize: 16, lineHeight: 22, letterSpacing: 0 }, { color: COLOR["neutral-nc-96"] }]}>₹</Text>
                      <Text style={[TYPOGRAPHY.amount.A7, { color: COLOR['neutral-nc-96'] }]}>2,00,000</Text>
                    </View>
                    <ProgressBar progress={0.35} progressBgColor={COLOR['neutral-nc-20']} progressColor={COLOR['neutral-nc-99']} />
                  </View>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING['primitives-spacing-16'] }}>
                  <View style={{ width: 64, height: 36, justifyContent: 'center', alignItems: 'center', }}>
                    <Image source={require('../assets/images/VISA.png')} style={{ width: 53, height: 17 }} />
                  </View>
                  <OutlineButton borderColor={COLOR['neutral-nc-99']} textColor={COLOR['neutral-nc-99']} />
                </View>
              </View>
            </View>

          </View>

          {/* Loan section */}
          <View style={styles.section}>
            <SectionTitle title="LOANS" />
            <Card
              cardType="loan"
              loanName="Home"
              emiText="EMI ₹12,000"
              amount="10,10,12,000"
              Icon={icons.homeGreyFilled}
            />
            <Card
              cardType="loan"
              loanName="Vehicle"
              emiText="EMI ₹12,000"
              amount="70,000"
              Icon={icons.carLoanGreyFilled}
            />
            <Divider />
            <ButtonLink
              label="Explore more loans"
            // onPress={}
            />
          </View>

          {/* Insurance Section */}
          <View style={styles.section}>
            <SectionTitle title="INSURANCE" />
            <Card
              loanName="Accident"
              emiText="Valid till 23 Jan 2026"
              amount="10,10,12,000"
              Icon={icons.AccidentalGreyFilled}
            />
            <Card
              loanName="Cyber"
              emiText="Valid till 23 Jan 2026"
              amount="10,000"
              Icon={icons.cyberInsuranceGreyFilled}
            />
            <Divider />
            <ButtonLink
              label="Explore more insurance"
            // onPress={}
            />
          </View>

          {/* PRE-APPROVED-OFFERS */}
          <View style={styles.section}>
            <SectionTitle title="PRE-APPROVED-OFFERS" />
            <LoanCard
              Icon={icons.loan}
              title="Get a Personal Loan up to"
              amount="20,000,000"
              expiry="EXPIRES 5 OCT 2025"
            />
            <Divider />
            <ButtonLink
              label="View all"
            // onPress={}
            />
          </View>

          {/* Feature section */}
          <FeatureCard Icon={icons.exploreProducts}
            title="Explore Kotak products"
            description="Discover loans, cards, and other financial solutions tailored for you."
          />

          {/* Mutual Funds Banner */}
          <View style={{ paddingHorizontal: 4, marginBottom: 40, gap: 16 }}>
            <MutualFundsBanner />
            {/* Explore all offers button */}
            <TouchableOpacity style={{ paddingLeft: 12, paddingRight: 12 }}>
              <LinearGradient
                colors={["#FF3863", "#223499"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ padding: 1, borderRadius: 16 }}
              >
                <View
                  style={{
                    backgroundColor: "#EEEEEE",
                    borderRadius: 16,
                    paddingVertical: 15,
                    paddingHorizontal: 16,
                  }}
                >
                  <Text
                    style={[
                      TYPOGRAPHY.headline.H4,
                      {
                        color: COLOR["action-blue-blue-70"],
                        textAlign: "center",
                      },
                    ]}
                  >
                    Explore all Offers
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            {/* <TouchableOpacity style={{ paddingLeft: 12, paddingRight: 12 }}>
              <LinearGradient
                colors={["#FF3863", "#223499"]} 
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ borderRadius: 16, paddingVertical: 15, paddingHorizontal: 12, justifyContent: "center", alignItems: "center",}}>
                <Text style={[ TYPOGRAPHY.headline.H4, { color: COLOR["neutral-nc-96"], textAlign: "center" },]}>
                  Explore all Offers
                </Text>
              </LinearGradient>
            </TouchableOpacity> */}
          </View>

        </ScrollView>

      </SafeAreaView>
      {/* </LinearGradient> */}
    </>
  );
};

export default Home;


const styles = StyleSheet.create({
  container: {
    flex: 1,

    paddingTop: SPACING['primitives-spacing-16'],
  },
  header: {
    position: 'absolute',
    // top: 40,
    top: 26,
    padding: 12,
    width: '100%',
    height: 68,
    zIndex: 9,
    justifyContent: "space-between",
    flexDirection: 'row',
    backgroundColor: 'white'
  },
  card: {
    backgroundColor: BACKGROUND['background-1-default-base'],
    borderTopLeftRadius: CORNERRADIUS['cr-xxl'],
    borderTopEndRadius: CORNERRADIUS['cr-xxl'],
    borderBottomLeftRadius: CORNERRADIUS['cr-xl'],
    borderBottomEndRadius: CORNERRADIUS['cr-xl'],
    marginHorizontal: SPACING['primitives-spacing-4'],
  },

  section: {
    backgroundColor: BACKGROUND["background-1-default-base"],
    borderRadius: CORNERRADIUS["cr-xl"],
    paddingTop: 16,
  },

  accountContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING['primitives-spacing-16'],
    paddingHorizontal: SPACING['primitives-spacing-12'],
    paddingTop: SPACING['primitives-spacing-36'],
    paddingBottom: SPACING['primitives-spacing-16'],
  },
  chipWrapper: {
    flexDirection: 'column',
    paddingHorizontal: SPACING['primitives-spacing-12'],
    paddingTop: SPACING['primitives-spacing-20'],
    paddingBottom: SPACING['primitives-spacing-12'],
    justifyContent: 'flex-start',
    // alignItems: 'center',
    gap: SPACING['primitives-spacing-8'],
    overflow: 'hidden',
    // backgroundColor:'red'
  },
});
