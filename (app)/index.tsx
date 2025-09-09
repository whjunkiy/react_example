import {ScrollView, Text, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {Button} from "@rneui/themed";
import {router} from "expo-router";
import store from "@/redux/store";
import {getUserInfo} from "@/redux/actions";
import {useEffect, useRef, useState} from "react";
import {SETPAGE} from "@/redux/types";
import Preloader from "../../components/Preloader";

export default function Index() {
  const mounted = useRef(0);
  const [loading, setLoading] = useState(0);
  const [able2battle, setAble2battle] = useState(false);
  const [willAbleAfter, setWillAbleAfter] = useState('');
  const curPage = 'home';
  const UserStatus = useRef(0);
  const UserStatus2 = useRef(0);

  useEffect(() => {
    mounted.current = 1;
    const state = store.getState();

    setTimeout(()=> {
      if (!state.userInfo.nick && state.userInfo.status) {
        console.log('go sn');
        //router.replace('setnick');
        router.replace("/nick");
        return ;
      }
    }, 800)


    setTimeout(()=> {
      if (state.page.page !== curPage && mounted.current) {
        store.dispatch({type: SETPAGE, page: curPage});
      }
      if (!UserStatus.current && state.userInfo.status && state.page.page === curPage) {
        UserStatus.current = state.userInfo.status;
        store.dispatch(getUserInfo(curPage));
      }
    }, 100);

    setTimeout(()=> {
      const state = store.getState();
      if (!UserStatus2.current && state.userInfo.status && state.page.page === curPage) {
        UserStatus2.current = state.userInfo.status;
        if (state.userInfo.able2Battle) {
          setAble2battle(false);
          setWillAbleAfter('');
        } else {
          setAble2battle(true);
          let secTordy = state.userInfo.willAbleBattle - Math.floor(Date.now() / 1000);
          let txt = secTordy + ' seconds';
          setWillAbleAfter(txt);
        }
      }
    }, 200);

    return () => {
      mounted.current = 0;
    }
  })

  if (loading) {
    return (
      <Preloader></Preloader>
    )
  }

  return (
    <ScrollView>
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column"}}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column", alignSelf: "center", marginTop: 50}}>
          <Text>
            Home, sweet home...
          </Text>
          <Button
            title="Profile"
            buttonStyle={{
              backgroundColor: 'blue',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/profile')}
          />
          <Button
            title="ChatRoom"
            buttonStyle={{
              backgroundColor: '#d5962d',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/chatroom')}
          />
          <Button
            title="Duel"
            disabled={true}
            buttonStyle={{
              backgroundColor: '#c03939',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/duel')}
          />
          <Text>{willAbleAfter}</Text>
          <Button
            title="Grinding"
            disabled={able2battle}
            buttonStyle={{
              backgroundColor: 'green',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/grinding')}
          />
          <Text>{willAbleAfter}</Text>
          <Button
            title="Shop"
            disabled={true}
            buttonStyle={{
              backgroundColor: 'purple',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/shop')}
          />
          <Button
            title="Logout"
            buttonStyle={{
              backgroundColor: 'red',
              borderRadius: 3,
            }}
            containerStyle={{
              width: 200,
              marginHorizontal: 50,
              marginVertical: 10,
            }}
            onPress={() => router.replace('/logout')}
          />
        </SafeAreaView>
      </SafeAreaView>
    </ScrollView>
  );
}