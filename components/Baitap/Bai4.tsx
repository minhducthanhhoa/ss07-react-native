import React from 'react'
import { 
  StyleSheet, 
  Text, 
  View
} from 'react-native';

import NetInfo, { useNetInfo } from '@react-native-community/netinfo';

interface NetInfoBannerProps {
    isConnected: boolean | null;
}

const NetInfoBanner = ({ isConnected }: NetInfoBannerProps) => {
    if (isConnected === null || isConnected) {
        return null;
    }
    
    return (
        <View style={styles.bannerContainer}>
            <Text style={styles.bannerText}>Không có kết nối mạng</Text>
        </View>
    );
}
export default function Bai4() {
    const netInfo = useNetInfo();
    
    const isConnectedText = netInfo.isConnected === null ? 'Đang kiểm tra...' : (netInfo.isConnected ? 'Có' : 'Không');
    const connectionType = netInfo.type ? netInfo.type.toLowerCase() : 'Không rõ';
  return (
    <View style={styles.container}>
            <NetInfoBanner isConnected={netInfo.isConnected} />

            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Trang chủ</Text>
            </View>

            <View style={styles.statusCard}>
                <Text style={styles.cardTitle}>Trạng thái kết nối mạng</Text>
                
                <Text style={styles.cardDetail}>
                    Có kết nối không? <Text style={styles.valueText}>{isConnectedText}</Text>
                </Text>

                {netInfo.isConnected && netInfo.type !== 'unknown' && netInfo.type !== 'none' && (
                    <Text style={styles.cardDetail}>
                        Loại kết nối: <Text style={styles.valueText}>{connectionType}</Text>
                    </Text>
                )}
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        justifyContent:"center",
        alignItems:"center"
    },
    headerContainer: {
        padding: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    
    bannerContainer: {
        backgroundColor: '#E74C3C', 
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bannerText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    
    statusCard: {
        backgroundColor: 'white',
        margin: 15,
        padding: 20,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    cardDetail: {
        fontSize: 16,
        color: '#555',
        marginBottom: 5,
    },
    valueText: {
        fontWeight: 'bold',
    },
});
