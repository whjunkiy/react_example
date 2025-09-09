import {Text, TextInput, View} from "react-native";
import {Button} from "@rneui/themed";
import {getData, getUserInfo, saveAbout, saveNick} from "../../redux/actions";
import {useEffect, useRef, useState} from "react";
import styles from "../../constants/Styles";
import store from "../../redux/store";
import {SETPAGE} from "../../redux/types";
import {router} from "expo-router";

export default function Nick() {
    //const state = store.getState();
    const curPage = 'nick';

    const [nick, setNick] = useState('');
    const [about, setAbout] = useState('');
    const [nickError, setNickError] = useState('You nickname will be:');
    const [nickColor, setNickColor] = useState('black');
    const pageSetted = useRef(0);
    const abk = useRef(0);

    const [userInfoStatus, setUserInfoStatus] = useState(0);

    getData('email').then(doc => {
        let fp = doc.split('@');
        setNick(fp[0]);
    });

    const saveNickVal = () => {
        const re = /([a-z0-9.\-_]+)/i;
        if (!nick.match(re)) {
            setNickError('Wrong symbols!');
            setNickColor('red');
        } else {
            /*/

            setTimeout(()=>{
                store.dispatch(saveNick(nick));
            }, 200);
            */

            store.dispatch(saveAbout(about));
            saveNick(nick).then(msg => {
               if (msg !== 'OK') {
                   setNickError(msg);
                   setNickColor('red');
               } else {
                   router.replace('/');
               }
            });
        }
    }

    useEffect(()=> {
        const state = store.getState();

        if (state.userInfo.status > 0 && state.userInfo.nick) {
            router.replace('/');
            return;
        }

        if (state.page.page !== curPage) {
            store.dispatch({type: SETPAGE, page: curPage});
        }

        if (!state.userInfo.status || state.userInfo.status !== userInfoStatus) {
            setTimeout(() => {
                if (!pageSetted.current) {
                    store.dispatch(getUserInfo(curPage));
                    pageSetted.current = 1;
                }
            }, 200);
        }

        store.subscribe(() => {

            const state = store.getState();

            if (state.page.page === curPage) {
                const state = store.getState();

                /*
                if (userInfoStatus !== state.userInfo.status) {
                    setUserInfoStatus(state.userInfo.status);

                    if (state.userInfo.status > 0) {
                        if (state.userInfo.nick && !abk.current) {
                            abk.current = 1;
                            console.log('Going home...');
                            router.replace('/');
                        } else if (state.userInfo.hasOwnProperty('nickError') && state.userInfo.nickError) {
                            setNickError(state.userInfo.nickError);
                            setNickColor('red');
                        }
                    }
                }*/
            }
        });

        return () => {
            store.subscribe(()=>{});
        }
    });

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
            <Text style={styles.h1}>One more step, plz...</Text>
            <Text style={{...styles.h2, color: nickColor, marginTop: 10}}>{nickError}</Text>
            <TextInput
                style={{marginLeft: 10, height: 40, width: 300, padding: 5, borderStyle: "solid", borderColor: "black", borderWidth: 1, borderRadius: 8, marginTop: 5, marginBottom: 5}}
                placeholder="Enter your Nickname"
                onChangeText={newText => setNick(newText)}
                defaultValue={nick}
            />
            <Text style={{...styles.h2, marginTop: 10}}>Maybe something about you: (optional)</Text>
            <TextInput
                style={{marginLeft: 10, height: 40, width: 500, padding: 5, borderStyle: "solid", borderColor: "black", borderWidth: 1, borderRadius: 8, marginTop: 5}}
                placeholder="About me, hmmm..."
                onChangeText={newText => setAbout(newText)}
                defaultValue={about}
            />
            <Button
                title="Enter"
                loading={false}
                loadingProps={{ size: 'small', color: 'white' }}
                buttonStyle={{
                    backgroundColor: 'rgba(111, 202, 186, 1)',
                    borderRadius: 5,
                }}
                titleStyle={{ fontWeight: 'bold', fontSize: 23 }}
                containerStyle={{
                    marginHorizontal: 50,
                    height: 50,
                    width: 200,
                    marginVertical: 10,
                    marginTop: 30
                }}
                onPress={() => saveNickVal()}
            />
        </View>
    )
}