import { SafeAreaView, ActivityIndicator, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Use ngrok (or any https endpoint) via EXPO_PUBLIC_WEB_URL; fallback to localhost for dev on same network.
const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL || 'http://localhost:5173';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{ uri: WEB_URL }}
        startInLoadingState
        renderLoading={() => (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
