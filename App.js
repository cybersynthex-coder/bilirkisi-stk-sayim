import React, { useState, useEffect, useCallback } from 'react';
import { SafeAreaView, StatusBar, Alert } from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import * as Clipboard from 'expo-clipboard';
import HeaderBar from './components/HeaderBar';
import SearchBar from './components/SearchBar';
import ReceivingList from './components/ReceivingList';
import ScanButton from './components/ScanButton';
import BottomNav from './components/BottomNav';
import PermissionScreen from './components/PermissionScreen';
import { REYON_STORAGE_KEY, SAYIM_STORAGE_KEY, getStoredData, saveStoredData } from './storage/storage';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [mode, setMode] = useState('receiving');
  const [currentReyon, setCurrentReyon] = useState(null);
  const [scannedData, setScannedData] = useState(null);
  const [quantity, setQuantity] = useState('1');
  const [stockList, setStockList] = useState([]);
  const [reyonList, setReyonList] = useState([]);
  const [newReyonName, setNewReyonName] = useState('');
  const [hasScanned, setHasScanned] = useState(false);

  const loadReyonlar = useCallback(async () => {
    const data = await getStoredData(REYON_STORAGE_KEY);
    if (data) setReyonList(data);
  }, []);

  const loadSayim = async () => {
    const data = await getStoredData(SAYIM_STORAGE_KEY);
    if (data) setStockList(data);
  };

  useEffect(() => {
    loadReyonlar();
    loadSayim();
  }, [loadReyonlar]);

  const saveReyonlar = async (newReyons) => {
    setReyonList(newReyons);
    await saveStoredData(REYON_STORAGE_KEY, newReyons);
  };

  const addNewReyon = async () => {
    if (!newReyonName.trim()) return Alert.alert('Hata', 'Reyon adı giriniz');

    const yeniReyon = {
      id: Date.now().toString(),
      name: newReyonName.trim(),
      qrCode: `BEDSS-REYON-${newReyonName.toUpperCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-6)}`,
    };

    await saveReyonlar([...reyonList, yeniReyon]);
    setNewReyonName('');
    Alert.alert('✅ Eklendi', yeniReyon.name);
  };

  const exportReyonlar = async () => {
    if (reyonList.length === 0) return Alert.alert('Hata', 'Önce reyon ekleyin');
    await Clipboard.setStringAsync(JSON.stringify(reyonList, null, 2));
    Alert.alert('📤 Kopyalandı', 'Diğer cihaza yapıştırabilirsiniz');
  };

  const handleReyonCheckIn = ({ data }) => {
    if (hasScanned) return;
    setHasScanned(true);

    const cleanData = data.trim().toUpperCase();
    const reyon = reyonList.find((r) => r.qrCode.toUpperCase() === cleanData);

    if (reyon) {
      setCurrentReyon(reyon);
      setMode('scanning');
      Alert.alert('✅ Check-in Başarılı', reyon.name);
    } else {
      Alert.alert('❌ Geçersiz QR', cleanData);
      setTimeout(() => setHasScanned(false), 1200);
    }
  };

  const handleProductScan = ({ data }) => {
    if (hasScanned) return;
    setHasScanned(true);
    setScannedData({ code: data });
    setQuantity('1');
    Alert.alert('✅ Okundu', data);
  };

  const addStock = async () => {
    if (!scannedData || !currentReyon) return;
    const qty = parseInt(quantity, 10) || 0;
    if (qty <= 0) return Alert.alert('Hata', 'Miktar > 0 olmalı');

    const newEntry = {
      id: Date.now().toString(),
      reyonId: currentReyon.id,
      reyonName: currentReyon.name,
      code: scannedData.code,
      quantity: qty,
      timestamp: new Date().toLocaleString('tr-TR'),
      status: 'COMPLETED',
    };

    const newList = [...stockList, newEntry];
    setStockList(newList);
    await saveStoredData(SAYIM_STORAGE_KEY, newList);

    setScannedData(null);
    setHasScanned(false);
    Alert.alert('✅ Kaydedildi', `${currentReyon.name} → ${qty} adet`);
  };

  const resetScan = () => {
    setScannedData(null);
    setHasScanned(false);
  };

  if (!permission?.granted) {
    return <PermissionScreen requestPermission={requestPermission} />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      <HeaderBar onExport={exportReyonlar} />
      <SearchBar />
      {mode === 'receiving' && <ReceivingList stockList={stockList} />}
      <ScanButton onPress={() => {
        resetScan();
        setMode('checkin');
      }} />
      <BottomNav mode={mode} setMode={setMode} />
    </SafeAreaView>
  );
}

const styles = {
  safe: { flex: 1, backgroundColor: '#f8fafc' },
};
