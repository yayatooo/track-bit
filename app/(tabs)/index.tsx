import { Container } from 'components/Container';
import { Link } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

export default function Home() {
  return (
    <Container>
      <Text className="text-2xl font-bold">Hello John!</Text>
      <Link href="/register" asChild>
        <Pressable hitSlop={10}>
          <Text className="text-sm underline opacity-80">Don’t have an account?</Text>
        </Pressable>
      </Link>
    </Container>
  );
}
