import React from 'react';
import { View, StyleSheet, } from 'react-native';

const ProgressBar = ({ progress = 0.3, progressBgColor, progressColor }) => {
    return (
        <View style={[styles.container, { backgroundColor: progressBgColor, }]}>
            <View style={[styles.fill, { backgroundColor:  progressColor, width: `${progress * 100}%` }]} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 5,
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 10,
    },
});

export default ProgressBar;
