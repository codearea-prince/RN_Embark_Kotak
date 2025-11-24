import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CORNERRADIUS, SPACING, STATUS, TYPOGRAPHY } from '../styles';

const StatusBadges = ({ badgeName, type = 'info' }) => {

    const variant = styles[type] || styles.info;

    return (
        <View style={[styles.base, variant]}>
            <Text style={[TYPOGRAPHY.title.T2, { color: styles[type].color }]} >{badgeName || 'StatusBadges'}</Text>
        </View>
    );
};

export default StatusBadges;

const styles = StyleSheet.create({
    base: {
        paddingHorizontal: SPACING['primitives-spacing-4'],
        paddingVertical: SPACING['primitives-spacing-2'],
        borderRadius: CORNERRADIUS['cr-xs'],
    },

    // Variants
    critical: {
        backgroundColor: STATUS['status-critical-default-bg'],
        color: STATUS['status-critical-default-text']
    },
    info: {
        backgroundColor: STATUS['status-info-default-bg'],
        color: STATUS['status-info-default-text']
    },
    success: {
        backgroundColor: STATUS['status-success-default-bg'],
        color: STATUS['status-success-default-text']
    },
    warning: {
        backgroundColor: STATUS['status-warning-default-bg'],
        color: STATUS['status-warning-default-text']
    },
});
