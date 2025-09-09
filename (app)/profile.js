import {ScrollView, Text, TextInput, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {Button} from "@rneui/themed";
import {router} from "expo-router";
import {useEffect, useRef, useState} from "react";
import Preloader from "../../components/Preloader";
import store from "../../redux/store";
import {getUserInfo, saveAbout, saveNick} from "../../redux/actions";
import {SETPAGE} from "../../redux/types";
import styles from "../../constants/Styles";

export default function Profile() {
    const curPage = 'profile';

    const [loading, setLoading] = useState(1);
    const [userInfoStatus, setUserInfoStatus] = useState(0);
    const [level, setLevel] = useState(0);
    const [nick, setNick] = useState('');
    const [about, setAbout] = useState('');
    const [nickWasSetted, setNickWasSetted] = useState(0);
    const [HP, setHP] = useState(0);
    const [energy, setEnergy] = useState(0);
    const [wins, setWins] = useState(0);
    const [loses, setLoses] = useState(0);
    const [draws, setDraws] = useState(0);
    const [agility, setAgility] = useState(0);
    const [stamina, setStamina] = useState(0);
    const [sense, setSense] = useState(0);
    const [strength, setStrength] = useState(0);
    const [money, setMoney] = useState(0);
    const [nickError, setNickError] = useState('');

    const mounted = useRef(0);
    const pageSetted = useRef(0);

    const saveNickVal = () => {
        const re = /([a-z0-9.\-_]+)/i;
        if (!nick.match(re)) {
            setNickError('Wrong symbols!');
        } else {
            store.dispatch(saveNick(nick));
        }
    }

    useEffect(()=> {
        mounted.current = 1;

        const state = store.getState();

        if (state.page.page !== curPage) {
            store.dispatch({type: SETPAGE, page: curPage});
        }

        if (!state.userInfo.status || state.userInfo.status !== userInfoStatus) {
            setTimeout(() => {
                if (!pageSetted.current) {
                    store.dispatch(getUserInfo(curPage));
                    pageSetted.current = 1;
                }
            }, 500);
        }

        store.subscribe(() => {
            if (mounted.current) {
                const state = store.getState();

                if (userInfoStatus !== state.userInfo.status) {
                    setUserInfoStatus(state.userInfo.status);

                    if (state.userInfo.status > 0) {
                        if (state.userInfo.nick) {
                            setNickWasSetted(1);
                        } else if (state.userInfo.hasOwnProperty('nickError') && state.userInfo.nickError) {
                            setNickError(state.userInfo.nickError);
                        }

                        setNick(state.userInfo.nick);
                        setAbout(state.userInfo.about);
                        setLevel(state.userInfo.stats.level);
                        setHP(state.userInfo.stats.HP);
                        setEnergy(state.userInfo.stats.energy);
                        setWins(state.userInfo.stats.wins);
                        setLoses(state.userInfo.stats.loses);
                        setDraws(state.userInfo.stats.draws);
                        setAgility(state.userInfo.stats.agility);
                        setStamina(state.userInfo.stats.stamina);
                        setSense(state.userInfo.stats.sense);
                        setStrength(state.userInfo.stats.strength);
                        setMoney(state.userInfo.stats.money)

                        setLoading(0);
                    }
                }
            }
        });

        return () => {
            mounted.current = 0;
            store.subscribe(()=>{});
        }
    });

    const saveAboutVal = () => {
        store.dispatch(saveAbout(about));
    }

    if (loading) {
        return (
            <Preloader></Preloader>
        )
    }

    return (
        <ScrollView>
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column"}}>
                <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column", alignSelf: "center", marginTop: 50}}>
                    <Text style={styles.h1}>
                        Profile
                    </Text>
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "row"}}>
                        <TextInput
                            style={{marginLeft: 10, height: 40, width: 300, padding: 5, borderStyle: "solid", borderColor: "black", borderWidth: 1, borderRadius: 8}}
                            placeholder="Enter your Nickname"
                            onChangeText={newText => setNick(newText)}
                            defaultValue={nick}
                        />
                        {nickWasSetted ? '' : <Button
                            title="Save"
                            buttonStyle={{
                                backgroundColor: 'green',
                                borderRadius: 3,
                            }}
                            containerStyle={{
                                width: 100,
                                marginHorizontal: 10,
                                marginVertical: 10,
                            }}
                            onPress={() => saveNickVal()}
                        />}
                    </View>
                    <Text style={{color: 'red'}}>{nickError}</Text>
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column"}}>
                        About you:
                        <TextInput
                            style={{marginLeft: 10, height: 40, width: 300, padding: 5, borderStyle: "solid", borderColor: "black", borderWidth: 1, borderRadius: 8}}
                            placeholder="Enter your Nickname"
                            onChangeText={newText => setAbout(newText)}
                            defaultValue={about}
                        />
                        {nickWasSetted ? '' : <Button
                            title="Save"
                            buttonStyle={{
                                backgroundColor: 'green',
                                borderRadius: 3,
                            }}
                            containerStyle={{
                                width: 100,
                                marginHorizontal: 10,
                                marginVertical: 10,
                            }}
                            onPress={() => saveAboutVal()}
                        />}
                    </View>
                    <Text style={styles.h2}>
                        Level: <Text>{level}</Text>
                    </Text>
                    <Text style={{marginTop: 5}}>

                    </Text>
                    <Text style={styles.h2}>
                        Wins: <Text>{wins}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Loses: <Text>{loses}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Draws: <Text>{draws}</Text>
                    </Text>
                    <Text style={{marginTop: 5}}>

                    </Text>
                    <Text style={styles.h2}>
                        HP: <Text>{HP}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Energy: <Text>{energy}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Agility: <Text>{agility}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Stamina: <Text>{stamina}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Sense: <Text>{sense}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Strength: <Text>{strength}</Text>
                    </Text>
                    <Text style={styles.h2}>
                        Money: <Text>{money}</Text>
                    </Text>


                    <Button
                        title="Back"
                        buttonStyle={{
                            backgroundColor: 'blue',
                            borderRadius: 3,
                        }}
                        containerStyle={{
                            width: 200,
                            marginHorizontal: 50,
                            marginVertical: 10,
                            marginTop: 30
                        }}
                        onPress={() => router.replace('/')}
                    />
                </SafeAreaView>
            </SafeAreaView>
        </ScrollView>
    )
}