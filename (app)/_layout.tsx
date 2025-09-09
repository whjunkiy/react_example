import {router, Tabs} from 'expo-router';
import React, {useEffect, useRef} from 'react';
import {Platform} from 'react-native';
import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import {SafeAreaProvider} from "react-native-safe-area-context";
import {getUserInfo, getUserPage} from "@/redux/actions";
import store from "@/redux/store";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    //store.dispatch(getUserInfo(''));

    /*store.subscribe(()=>{
      const state = store.getState();

      if (state.userInfo.status > 0) {
        getUserPage().then((page) => {
          if (page && page !== state.page.page) {
            if (page === 'home') {
              router.replace('/');
            } else {
              router.replace('/' + page);
            }
          }
        });
      }
    });

    return () => {
      store.subscribe(()=>{});
    } */
  });

  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: Platform.select({
            ios: {
              position: 'absolute',
              display: 'none'
            },
            default: {
              display: 'none'
            },
          }),
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="logout"
          options={{
            title: 'Logout',
            tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
          }}
        />
      </Tabs>
    </SafeAreaProvider>
  );
}
