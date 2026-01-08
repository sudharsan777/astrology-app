import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const THEME = {
  bg: '#0b0f14',
  card: '#121820',
  accent: '#e7b10a',
  text: '#e6edf3',
  muted: '#94a3b8',
  border: '#1e293b',
  inputBg: '#0f1520',
};

const RASIS = [
  { name: "Mesha", lord: "Mars" }, { name: "Vrishabha", lord: "Venus" },
  { name: "Mithuna", lord: "Mercury" }, { name: "Karka", lord: "Moon" },
  { name: "Simha", lord: "Sun" }, { name: "Kanya", lord: "Mercury" },
  { name: "Tula", lord: "Venus" }, { name: "Vrischika", lord: "Mars" },
  { name: "Dhanu", lord: "Jupiter" }, { name: "Makara", lord: "Saturn" },
  { name: "Kumbha", lord: "Saturn" }, { name: "Meena", lord: "Jupiter" },
];

const NAKSHATRAS = [
  { name: "Ashwini", lord: "Ketu", guna: "Rajasic" }, { name: "Bharani", lord: "Venus", guna: "Tamasic" },
  { name: "Krittika", lord: "Sun", guna: "Sattvic" }, { name: "Rohini", lord: "Moon", guna: "Rajasic" },
  { name: "Mrigashira", lord: "Mars", guna: "Tamasic" }, { name: "Ardra", lord: "Rahu", guna: "Tamasic" },
  { name: "Punarvasu", lord: "Jupiter", guna: "Sattvic" }, { name: "Pushya", lord: "Saturn", guna: "Sattvic" },
  { name: "Ashlesha", lord: "Mercury", guna: "Tamasic" }, { name: "Magha", lord: "Ketu", guna: "Tamasic" },
  { name: "Purva Phalguni", lord: "Venus", guna: "Rajasic" }, { name: "Uttara Phalguni", lord: "Sun", guna: "Sattvic" },
  { name: "Hasta", lord: "Moon", guna: "Rajasic" }, { name: "Chitra", lord: "Mars", guna: "Tamasic" },
  { name: "Swati", lord: "Rahu", guna: "Rajasic" }, { name: "Vishakha", lord: "Jupiter", guna: "Rajasic" },
  { name: "Anuradha", lord: "Saturn", guna: "Sattvic" }, { name: "Jyeshtha", lord: "Mercury", guna: "Tamasic" },
  { name: "Mula", lord: "Ketu", guna: "Tamasic" }, { name: "Purva Ashadha", lord: "Venus", guna: "Rajasic" },
  { name: "Uttara Ashadha", lord: "Sun", guna: "Sattvic" }, { name: "Shravana", lord: "Moon", guna: "Rajasic" },
  { name: "Dhanishta", lord: "Mars", guna: "Tamasic" }, { name: "Shatabhisha", lord: "Rahu", guna: "Tamasic" },
  { name: "Purva Bhadrapada", lord: "Jupiter", guna: "Rajasic" }, { name: "Uttara Bhadrapada", lord: "Saturn", guna: "Sattvic" },
  { name: "Revati", lord: "Mercury", guna: "Sattvic" },
];

export default function App() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('Male');
  const [place, setPlace] = useState('');
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');
  const [birthDate, setBirthDate] = useState(new Date());
  
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date');
  
  const [results, setResults] = useState(null);

  const onPickerChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === 'ios'); 
    if (selectedDate) {
      setBirthDate(selectedDate);
    }
  };

  const selectGender = () => {
    Alert.alert("Select Gender", "", [
      { text: "Male", onPress: () => setGender("Male") },
      { text: "Female", onPress: () => setGender("Female") },
      { text: "Other", onPress: () => setGender("Other") },
      { text: "Cancel", style: "cancel" }
    ]);
  };

  const selectTimezone = () => {
    Alert.alert("Select Timezone", "", [
      { text: "Asia/Kolkata (IST)", onPress: () => setTimezone("Asia/Kolkata (IST)") },
      { text: "UTC", onPress: () => setTimezone("UTC") },
      { text: "America/New_York", onPress: () => setTimezone("America/New_York") },
      { text: "Europe/London", onPress: () => setTimezone("Europe/London") },
      { text: "Cancel", style: "cancel" }
    ]);
  };

  const calculateResults = () => {
    // Estimator Logic (Matches your HTML original)
    const jd = (birthDate.getTime() / 86400000) + 2440587.5;
    const moonTrop = (218.316 + 13.176396 * (jd - 2451545.0)) % 360;
    const ayan = 24.0 + (birthDate.getFullYear() - 2000) * 0.014;
    const moonSid = ((moonTrop - ayan) % 360 + 360) % 360;

    const rasiIdx = Math.floor(moonSid / 30) % 12;
    const nakIdx = Math.floor(moonSid / 13.333333) % 27;
    const pada = Math.floor((moonSid % 13.333333) / (13.333333 / 4)) + 1;

    setResults({
      rasi: RASIS[rasiIdx],
      nak: NAKSHATRAS[nakIdx],
      pada: pada,
      moonDeg: moonSid.toFixed(3),
    });
  };

  const resetAll = () => {
    setName('');
    setPlace('');
    setResults(null);
    setBirthDate(new Date());
  };

  // --- 3. UI Layout ---
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>South Indian Astrology</Text>
          <Text style={styles.subtitle}>Rāsi & Nakshatra Predictor • By Sudarsan</Text>
        </View>

        {/* Input Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Enter Birth Details</Text>
          
          <Text style={styles.label}>Full Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. Rahul Sharma" 
            placeholderTextColor="#7a8ca9"
            value={name}
            onChangeText={setName}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>Gender</Text>
              <TouchableOpacity style={styles.input} onPress={selectGender}>
                <Text style={{ color: THEME.text }}>{gender}</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flex: 1.5 }}>
              <Text style={styles.label}>Time Zone</Text>
              <TouchableOpacity style={styles.input} onPress={selectTimezone}>
                <Text style={{ color: THEME.text }} numberOfLines={1}>{timezone}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>Birth Date</Text>
              <TouchableOpacity style={styles.input} onPress={() => { setPickerMode('date'); setShowPicker(true); }}>
                <Text style={{ color: THEME.text }}>{birthDate.toLocaleDateString()}</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Birth Time</Text>
              <TouchableOpacity style={styles.input} onPress={() => { setPickerMode('time'); setShowPicker(true); }}>
                <Text style={{ color: THEME.text }}>{birthDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.label}>Place of Birth (Optional)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="City, State" 
            placeholderTextColor="#7a8ca9"
            value={place}
            onChangeText={setPlace}
          />

          {showPicker && (
            <DateTimePicker
              value={birthDate}
              mode={pickerMode}
              is24Hour={true}
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onPickerChange}
            />
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.btnPrimary} onPress={calculateResults}>
              <Text style={styles.btnText}>Calculate Results</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={resetAll}>
              <Text style={[styles.btnText, { color: THEME.text }]}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Result Section */}
        {results && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Vedic Analysis</Text>
            
            <View style={styles.resultGrid}>
                <View style={styles.resCard}>
                    <View style={styles.rasiPill}><Text style={styles.pillText}>Rāsi: {results.rasi.name}</Text></View>
                    <Text style={styles.resInfo}>Lord: {results.rasi.lord}</Text>
                    <Text style={styles.resInfo}>Moon: {results.moonDeg}°</Text>
                </View>
                <View style={styles.resCard}>
                    <View style={styles.nakPill}><Text style={[styles.pillText, { color: '#10b981' }]}>Nak: {results.nak.name}</Text></View>
                    <Text style={styles.resInfo}>Pada: {results.pada} / 4</Text>
                    <Text style={styles.resInfo}>Guna: {results.nak.guna}</Text>
                </View>
            </View>

            {/* South Indian Chart */}
            <View style={styles.chartContainer}>
                <View style={styles.chartHeader}>
                    <Text style={styles.chartTitle}>{results.rasi.name.split(' ')[0]} Chart</Text>
                </View>
                <View style={styles.grid}>
                    {['Meena', 'Mesha', 'Vrish', 'Mithu', 'Kumb', 'CENTER', 'CENTER', 'Karka', 'Maka', 'CENTER', 'CENTER', 'Simha', 'Dhanu', 'Vrisc', 'Tula', 'Kanya'].map((item, i) => (
                        <View key={i} style={[styles.cell, item === 'CENTER' && styles.centerCell]}>
                            {item !== 'CENTER' && (
                                <Text style={[
                                    styles.cellText, 
                                    item === results.rasi.name.split(' ')[0] && { color: THEME.accent, fontWeight: 'bold' }
                                ]}>
                                    {item}
                                </Text>
                            )}
                        </View>
                    ))}
                </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  scrollContent: { padding: 16 },
  header: { marginBottom: 40 },
  title: { color: THEME.accent, fontSize: 24, fontWeight: 'bold',top:35,left:65},
  subtitle: { color: THEME.muted, fontSize: 13, marginTop: 4 ,top:35,textAlign:'center'},
  card: {
    backgroundColor: THEME.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 16,
  },
  cardTitle: { color: THEME.accent, fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  label: { color: THEME.muted, fontSize: 11, fontWeight: 'bold', marginBottom: 5, textTransform: 'uppercase' },
  input: {
    backgroundColor: THEME.inputBg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.border,
    padding: 12,
    color: THEME.text,
    marginBottom: 15,
    justifyContent: 'center',
  },
  row: { flexDirection: 'row' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 5 },
  btnPrimary: {
    flex: 2,
    backgroundColor: THEME.accent,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSecondary: {
    flex: 1,
    backgroundColor: '#1f2937',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.border,
  },
  btnText: { fontWeight: 'bold', fontSize: 15 },
  resultGrid: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  resCard: { flex: 1, backgroundColor: THEME.inputBg, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: THEME.border },
  rasiPill: { backgroundColor: '#e7b10a22', padding: 6, borderRadius: 5, marginBottom: 8, borderWidth: 0.5, borderColor: '#e7b10a55' },
  nakPill: { backgroundColor: '#10b98122', padding: 6, borderRadius: 5, marginBottom: 8, borderWidth: 0.5, borderColor: '#10b98155' },
  pillText: { color: THEME.accent, fontWeight: 'bold', fontSize: 12, textAlign: 'center' },
  resInfo: { color: THEME.muted, fontSize: 12, marginTop: 2 },
  chartContainer: { marginTop: 10 },
  chartHeader: { alignItems: 'center', marginBottom: 10 },
  chartTitle: { color: THEME.muted, fontSize: 14, fontWeight: 'bold' },
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    width: '100%', 
    aspectRatio: 1, 
    borderWidth: 1, 
    borderColor: THEME.border 
  },
  cell: { 
    width: '25%', 
    height: '25%', 
    borderWidth: 0.5, 
    borderColor: THEME.border, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  centerCell: { backgroundColor: '#00000033' },
  cellText: { color: THEME.muted, fontSize: 10 },
});