// app/index.tsx
import { Redirect } from 'expo-router';

export default function Index() {
  // Substitua '/home' pelo caminho real onde está o seu arquivo home.tsx
  // Se ele estiver em app/home.tsx, o caminho é '/home'
  // Se ele estiver em app/cliente/home/home.tsx, o caminho é '/cliente/home/home'
  return <Redirect href="./usuario/login/login" />; 
}