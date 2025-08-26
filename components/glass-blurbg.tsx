import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';

export const GlassBlurBg = () => {
  return (
    <View className="absolute inset-0 overflow-hidden">
      {/* Layer 1: base gradient (ungu → krem lembut) */}
      <LinearGradient
        colors={['#5D34F2', '#8B5CF6', '#F8F6FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />

      {/* Layer 2: blob kiri-atas */}
      <LinearGradient
        colors={['#FFFFFF55', '#FFFFFF00']}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: 999,
          top: -80,
          left: -60,
          transform: [{ rotate: '15deg' }],
        }}
      />

      {/* Layer 3: blob kanan-bawah */}
      <LinearGradient
        colors={['#C4B5FD55', '#FFFFFF00']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: 'absolute',
          width: 360,
          height: 360,
          borderRadius: 999,
          right: -90,
          bottom: -60,
          transform: [{ rotate: '-10deg' }],
        }}
      />

      {/* Layer 4: glass veil halus di tengah */}
      <BlurView
        intensity={40}
        tint="light"
        style={{
          position: 'absolute',
          inset: 0,
        }}
      />

      {/* Layer 5: vignette lembut di tepi */}
      <LinearGradient
        colors={['#00000020', '#00000000', '#00000020']}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={{ position: 'absolute', inset: 0 }}
      />
    </View>
  );
};
