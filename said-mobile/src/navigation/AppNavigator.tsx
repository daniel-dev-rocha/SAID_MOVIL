import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { TasksScreen } from '../screens/tasks/TasksScreen';
import { TaskFormScreen } from '../screens/tasks/TaskFormScreen';
import { TaskDetailScreen } from '../screens/tasks/TaskDetailScreen';
import { CalendarScreen } from '../screens/calendar/CalendarScreen';
import { NotesScreen } from '../screens/notes/NotesScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { RemindersScreen } from '../screens/reminders/RemindersScreen';
import { NotificationsScreen } from '../screens/notifications/NotificationsScreen';
import { TrackingScreen } from '../screens/tracking/TrackingScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.bgBottom, card: colors.bgBottom, text: colors.text, border: colors.surfaceBorder, primary: colors.primary },
};

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#06064A', borderTopColor: colors.surfaceBorder }, tabBarActiveTintColor: '#fff', tabBarInactiveTintColor: '#B8C0D9' }}>
      <Tab.Screen name="InicioTab" component={HomeScreen} options={{ title: 'Inicio', tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="CalendarioTab" component={CalendarScreen} options={{ title: 'Calendario', tabBarIcon: () => <Text>📅</Text> }} />
      <Tab.Screen name="NotasTab" component={NotesScreen} options={{ title: 'Notas', tabBarIcon: () => <Text>📝</Text> }} />
      <Tab.Screen name="PerfilTab" component={ProfileScreen} options={{ title: 'Perfil', tabBarIcon: () => <Text>👤</Text> }} />
    </Tab.Navigator>
  );
}

function DrawerRoot() {
  return (
    <Drawer.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.bgBottom }, headerTintColor: '#fff', drawerStyle: { backgroundColor: '#05055A' }, drawerActiveTintColor: '#fff', drawerInactiveTintColor: '#D0D7FF' }}>
      <Drawer.Screen name="Inicio" component={Tabs} />
      <Drawer.Screen name="CalendarioDrawer" component={CalendarScreen} options={{ title: 'Calendario' }} />
      <Drawer.Screen name="Tareas" component={TasksScreen} />
      <Drawer.Screen name="NotasDrawer" component={NotesScreen} options={{ title: 'Notas' }} />
      <Drawer.Screen name="Recordatorios" component={RemindersScreen} />
      <Drawer.Screen name="Notificaciones" component={NotificationsScreen} />
      <Drawer.Screen name="Seguimiento" component={TrackingScreen} />
      <Drawer.Screen name="PerfilDrawer" component={ProfileScreen} options={{ title: 'Perfil' }} />
      <Drawer.Screen name="Configuración" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

export function AppNavigator() {
  const { user, loading } = useAuth();
  if (loading) {
    return <View style={{ flex: 1, backgroundColor: colors.bgBottom, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={colors.primary} /><Text style={{ color: '#fff', marginTop: 8 }}>Cargando SAID...</Text></View>;
  }
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.bgBottom }, headerTintColor: '#fff' }}>
        {user ? (
          <>
            <Stack.Screen name="Root" component={DrawerRoot} options={{ headerShown: false }} />
            <Stack.Screen name="TaskForm" component={TaskFormScreen} options={{ title: 'Tarea' }} />
            <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detalle de tarea' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Registro' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
