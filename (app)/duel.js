import {useEffect, useRef, useState} from "react";
import Preloader from "../../components/Preloader";
import {Platform, ScrollView, Text} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "../../constants/Styles";
import {Button} from "@rneui/themed";
import {CheckBox} from "@rneui/themed";
import store from "../../redux/store";
import {BATTLEWAITING, GETBOTPOINTS, GETMYPOINTS, SETPAGE} from "../../redux/types";
import {
    getEnemyBot,
    getMyPoints,
    getUserInfo,
    generateEnemyRoll,
    resetMe,
    getMyEnemy,
    getEnemyRoll
} from "../../redux/actions";
import {router} from "expo-router";
import * as ScreenOrientation from 'expo-screen-orientation';


export default function Duel() {
    const curPage = "duel";

    const [loading, setLoading] = useState(true);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [end, setEnd] = useState(0);
    const [battleState, setBattleState] = useState(0);
    let battleStatus = 0;
    const [userInfoStatus, setUserInfoStatus] = useState(0);
    const [enemyInfoStatus, setEnemyInfoStatus] = useState(0);
    const [pageRerender, setPageRerender] = useState(0);
    const pageSetted = useRef(0);
    const mounted = useRef(0);

    const NullAll = () => {
        setEnd(0);
        mounted.current = 0;
        setBattleState(0);
        battleStatus = 0;
        pageSetted.current = 0;
    }

    const [uHP, setUHP] = useState(0);
    const [uStamina, setUStamina] = useState(0);
    const [uAgility, setUAgility] = useState(0);
    const [uSense, setUSense] = useState(0);
    const [uStrength, setUStrength] = useState(0);
    const [uEnergy, setUEnergy] = useState(0);
    const [uCurEnergy, setUCurEnergy] = useState(0);
    const [uLevel, setULevel] = useState(0);
    const [uCube1, setUCube1] = useState(0);
    const [uCube2, setUCube2] = useState(0);
    const [yourTurn, setYourTurn] = useState({1: {}, 2: {}});
    const [uCubesStatus, setUCubesStatus] = useState(0);

    const [eHP, setEHP] = useState(0);
    const [eStamina, setEStamina] = useState(0);
    const [eAgility, setEAgility] = useState(0);
    const [eSense, setESense] = useState(0);
    const [eStrength, setEStrength] = useState(0);
    const [eEnergy, setEEnergy] = useState(0);
    const [eCurEnergy, setECurEnergy] = useState(0);
    const [eLevel, setELevel] = useState(0);
    const [eCube1, setECube1] = useState(0);
    const [eCube2, setECube2] = useState(0);
    const [enemyTurn, setEnemyTurn] = useState({1: {}, 2: {}});

    const [youLoaded, setYouLoaded] = useState(0);
    const [enemyLoaded, setEnemyLoaded] = useState(0);
    const [faze, setFaze] = useState(1);
    const [turn, setTurn] = useState(0);
    const [buttonTitle, setButtonTitle] = useState('Roll the dice');

    const [checked1, setChecked1] = useState(false);
    const [checked2, setChecked2] = useState(false);
    const [checked3, setChecked3] = useState(false);
    const [checked4, setChecked4] = useState(false);
    const [checked5, setChecked5] = useState(false);
    const [checked6, setChecked6] = useState(false);
    const [checked7, setChecked7] = useState(false);
    const [checked8, setChecked8] = useState(false);
    const [checked9, setChecked9] = useState(false);
    const [checked10, setChecked10] = useState(false);
    const [checked11, setChecked11] = useState(false);
    const [checked12, setChecked12] = useState(false);
    const [checked13, setChecked13] = useState(false);
    const [checked14, setChecked14] = useState(false);
    const [checked15, setChecked15] = useState(false);
    const [checked16, setChecked16] = useState(false);

    const [disabled1, setDisabled1] = useState(true);
    const [disabled2, setDisabled2] = useState(true);
    const [disabled3, setDisabled3] = useState(true);
    const [disabled4, setDisabled4] = useState(true);
    const [disabled5, setDisabled5] = useState(true);
    const [disabled6, setDisabled6] = useState(true);
    const [disabled7, setDisabled7] = useState(true);
    const [disabled8, setDisabled8] = useState(true);
    const [disabled9, setDisabled9] = useState(true);
    const [disabled10, setDisabled10] = useState(true);
    const [disabled11, setDisabled11] = useState(true);
    const [disabled12, setDisabled12] = useState(true);
    const [disabled13, setDisabled13] = useState(true);
    const [disabled14, setDisabled14] = useState(true);
    const [disabled15, setDisabled15] = useState(true);
    const [disabled16, setDisabled16] = useState(true);

    const blankDiv = <SafeAreaView style={{flex: 1, flexDirection: "row"}}></SafeAreaView>;

    const [zoneContent1, setZoneContent1] = useState(blankDiv);
    const [zoneContent2, setZoneContent2] = useState(blankDiv);
    const [zoneContent3, setZoneContent3] = useState(blankDiv);
    const [zoneContent4, setZoneContent4] = useState(blankDiv);
    const [zoneContent5, setZoneContent5] = useState(blankDiv);
    const [zoneContent6, setZoneContent6] = useState(blankDiv);
    const [zoneContent7, setZoneContent7] = useState(blankDiv);
    const [zoneContent8, setZoneContent8] = useState(blankDiv);
    const [zoneContent9, setZoneContent9] = useState(blankDiv);
    const [zoneContent10, setZoneContent10] = useState(blankDiv);
    const [zoneContent11, setZoneContent11] = useState(blankDiv);
    const [zoneContent12, setZoneContent12] = useState(blankDiv);
    const [zoneContent13, setZoneContent13] = useState(blankDiv);
    const [zoneContent14, setZoneContent14] = useState(blankDiv);
    const [zoneContent15, setZoneContent15] = useState(blankDiv);
    const [zoneContent16, setZoneContent16] = useState(blankDiv);

    // const DynamicComponent = ({ text }) => {
    //     return <SafeAreaView>{text}</SafeAreaView>;
    // };
    // const createDynamicComponent = (component, props) => {
    //     return React.createElement(component, props);
    // };
    //
    // let dynamicComponent = createDynamicComponent(DynamicComponent, { innerHTML: '' });

    let contentZones = {
        1: useRef(null),
        2: useRef(null),
        3: useRef(null),
        4: useRef(null),
        5: useRef(null),
        6: useRef(null),
        7: useRef(null),
        8: useRef(null),
        9: useRef(null),
        10: useRef(null),
        11: useRef(null),
        12: useRef(null),
        13: useRef(null),
        14: useRef(null),
        15: useRef(null),
        16: useRef(null)
    }

    const attachCubes = (zone, cub) => {
        ableForm();
        let CubeVal = uCube1;
        if (cub === 2) {
            CubeVal = uCube2;
        }

        for (let i = 1; i < 9; i++) {
            if (zone === i) {
                //contentZones[i].current.innerHTML =
            }
        }

        let cnt = <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
            <Text style={styles.zoneCnt}>
                <Text style={styles.cubes[cub]}>{CubeVal}</Text>
            </Text>
        </SafeAreaView>;

        if (zone === 1) {
            setChecked1(true);
            setZoneContent1(cnt);
        } else if (zone === 2) {
            setChecked2(true);
            setZoneContent2(cnt);
        } else if (zone === 3) {
            setChecked3(true);
            setZoneContent3(cnt);
        } else if (zone === 4) {
            setChecked4(true);
            setZoneContent4(cnt);
        } else if (zone === 5) {
            setChecked5(true);
            setZoneContent5(cnt);
        } else if (zone === 6) {
            setChecked6(true);
            setZoneContent6(cnt);
        } else if (zone === 7) {
            setChecked7(true);
            setZoneContent7(cnt);
        } else if (zone === 8) {
            setChecked8(true);
            setZoneContent8(cnt);
        }

        let UT = yourTurn;
        UT[cub] = {"zone": zone, "points": CubeVal};
        setYourTurn(UT);

        removeUnsetted();
    }

    const removeUnsetted = () => {
        for (let i = 1; i < 9; i++) {
            let zonesetted = false;
            for (let j in yourTurn) {
                if (yourTurn[j].hasOwnProperty('zone') && yourTurn[j]['zone'] === i) {
                    zonesetted = true;
                }
            }

            if (!zonesetted) {
                unsetZone(i);
            }
        }
    }

    const unsetZone = (zone) => {
        if (zone === 1) {
            setChecked1(false);
            setZoneContent1(blankDiv);
        } else if (zone === 2) {
            setChecked2(false);
            setZoneContent2(blankDiv);
        } else if (zone === 3) {
            setChecked3(false);
            setZoneContent3(blankDiv);
        } else if (zone === 4) {
            setChecked4(false);
            setZoneContent4(blankDiv);
        } else if (zone === 5) {
            setChecked5(false);
            setZoneContent5(blankDiv);
        } else if (zone === 6) {
            setChecked6(false);
            setZoneContent6(blankDiv);
        } else if (zone === 7) {
            setChecked7(false);
            setZoneContent7(blankDiv);
        } else if (zone === 8) {
            setChecked8(false);
            setZoneContent8(blankDiv);
        }
    }

    const toggleCheckbox = (id) => {
        disableForm();
        let opts = <SafeAreaView style={{flex: 1, flexDirection: 'row', marginTop: 5}}>
            <Button size="sm" onPress={()=>{attachCubes(id, 1)}}>
                <Text style={styles.cubes['1']}>{uCube1}</Text>
            </Button>
            <Button size="sm" style={{marginLeft: 5}} onPress={()=>{attachCubes(id, 2)}}>
                <Text style={styles.cubes['2']}>{uCube2}</Text>
            </Button>
        </SafeAreaView>;

        if (id === 1) {
            setChecked1(true);
            setZoneContent1(opts);
        } else if (id === 2) {
            setChecked2(true);
            setZoneContent2(opts);
        } else if (id === 3) {
            setChecked3(true);
            setZoneContent3(opts);
        } else if (id === 4) {
            setChecked4(true);
            setZoneContent4(opts);
        } else if (id === 5) {
            setChecked5(true);
            setZoneContent5(opts);
        } else if (id === 6) {
            setChecked6(true);
            setZoneContent6(opts);
        } else if (id === 7) {
            setChecked7(true);
            setZoneContent7(opts);
        } else if (id === 8) {
            setChecked8(true);
            setZoneContent8(opts);
        }
    }

    const resetYou = () => {
        console.log('resetYou');
        setUCube1(0);
        setUCube2(0);

        setZoneContent1(blankDiv);
        setZoneContent2(blankDiv);
        setZoneContent3(blankDiv);
        setZoneContent4(blankDiv);
        setZoneContent5(blankDiv);
        setZoneContent6(blankDiv);
        setZoneContent7(blankDiv);
        setZoneContent8(blankDiv);

        let UT = {};
        for (let i in yourTurn) {
            UT[i] = {};
        }
        setYourTurn(UT);

        setChecked1(false);
        setChecked2(false);
        setChecked3(false);
        setChecked4(false);
        setChecked5(false);
        setChecked6(false);
        setChecked7(false);
        setChecked8(false);
        console.log('resetYou!');
    }

    const resetEnemy = () => {
        console.log('resetEnemy');
        setECube1(0);
        setECube2(0);

        setZoneContent9(blankDiv);
        setZoneContent10(blankDiv);
        setZoneContent11(blankDiv);
        setZoneContent12(blankDiv);
        setZoneContent13(blankDiv);
        setZoneContent14(blankDiv);
        setZoneContent15(blankDiv);
        setZoneContent16(blankDiv);

        let UT = {};
        for (let i in enemyTurn) {
            UT[i] = {};
        }
        setEnemyTurn(UT);

        setChecked9(false);
        setChecked10(false);
        setChecked11(false);
        setChecked12(false);
        setChecked13(false);
        setChecked14(false);
        setChecked15(false);
        setChecked16(false);
        console.log('resetEnemy!');
    }

    const resetField = () => {
        resetYou();
        resetEnemy();
    }

    const ableForm = () => {
        setDisabled1(false);
        setDisabled2(false);
        setDisabled3(false);
        setDisabled4(false);
        setDisabled5(false);
        setDisabled6(false);
        setDisabled7(false);
        setDisabled8(false);
    }

    const disableForm = () => {
        setDisabled1(true);
        setDisabled2(true);
        setDisabled3(true);
        setDisabled4(true);
        setDisabled5(true);
        setDisabled6(true);
        setDisabled7(true);
        setDisabled8(true);
    }

    const checkState = () => {
        //console.log('checkState: ', battleState);

        if (battleState !== 0) {
            setEnd(1);
        }
    }

    const allAlive = () => {
        return uHP > 0 && eHP > 0;
    }

    const nextMove = () => {
        if (faze === 1) {
            setTurn(turn + 1);
            if (uEnergy > 2) {
                store.dispatch(getMyPoints(1));
                ableForm();
            }
            setFaze(2);
            setButtonTitle('Make a move');
        } else if (faze === 2) {
            disableForm();
            store.dispatch(getEnemyRoll(yourTurn, turn));
            setButtonLoading(true);
            //setFaze(3);
            //setButtonTitle('Next');
        } else if (faze === 3) {
            resetField();
            checkState();
            if (allAlive()) {
                setFaze(1);
                setButtonTitle('Roll the dice');
            }
        }
    }

    let settingMaEnemy = 0;
    let settingMe = 0;

    const setMaEnemy = () => {
        if (!settingMaEnemy) {
            settingMaEnemy = 1;
            const state = store.getState();

            console.log('SETTING enemyInfoStatus');
            setEnemyInfoStatus(state.enemyBot.status);
            setEHP(state.enemyBot.stats.HP);
            setEStamina(state.enemyBot.stats.stamina);
            setEAgility(state.enemyBot.stats.agility);
            setESense(state.enemyBot.stats.sense);
            setEStrength(state.enemyBot.stats.strength);
            setEEnergy(state.enemyBot.stats.energy);
            setECurEnergy(state.enemyBot.stats.curEnergy);
            setELevel(state.enemyBot.stats.level);
            setECube1(state.enemyBot.stats.cube1);
            setECube2(state.enemyBot.stats.cube2);
            setEnemyLoaded(1);
            console.log('SETTED enemyInfoStatus');

            if (settingMe && settingMaEnemy) {
                setLoading(false);
            }
        }
    }

    const setMa = () => {
        if (!settingMe) {
            settingMe = 1;

            const state = store.getState();
            console.log('SETTING userInfoStatus');
            setUserInfoStatus(state.userInfo.status);
            setUHP(state.userInfo.stats.HP);
            setUStamina(state.userInfo.stats.stamina);
            setUAgility(state.userInfo.stats.agility);
            setUSense(state.userInfo.stats.sense);
            setUStrength(state.userInfo.stats.strength);
            setUEnergy(state.userInfo.stats.energy);
            setUCurEnergy(state.userInfo.stats.curEnergy);
            setULevel(state.userInfo.stats.level);
            setUCube1(state.userInfo.stats.cube1);
            setUCube2(state.userInfo.stats.cube2);
            if (state.userInfo.stats.cube1 && state.userInfo.stats.cube2) {
                ableForm();
                setFaze(2);
                setButtonTitle('Make a move');
            }
            setYouLoaded(1);
            console.log('SETTED userInfoStatus');

            if (settingMe && settingMaEnemy) {
                setLoading(false);
            }
        }
    }

    const goHome =  () => {
        resetMe(1);
        NullAll();
        router.replace('/');
    }

    useEffect(()=> {
        mounted.current = 1;
        const state = store.getState();

        console.log('state.battle:');
        console.log(state.battle);

        if ((Platform.OS === 'android' || Platform.OS === 'ios') && state.page.page === curPage) {
            try {
                ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
            } catch (e) {}
        }

        if (state.page.page !== curPage) {
            store.dispatch({type: SETPAGE, page: curPage});
        }

        if (!state.userInfo.status || state.userInfo.status !== userInfoStatus) {
            setTimeout(() => {
                if (!pageSetted.current) {
                    console.log('dispatching w page = ' + curPage);
                    store.dispatch(getUserInfo(curPage));
                    pageSetted.current = 1;
                }
            }, 500);
        }

        if (!state.enemyBot.status || state.enemyBot.status !== enemyInfoStatus) {
            store.dispatch(getMyEnemy());
        }

        store.subscribe(() => {
            if (mounted.current) {
                const state = store.getState();

                if (state.userInfo.status > 0 && !youLoaded && userInfoStatus !== state.userInfo.status) {
                    setTimeout(()=>{
                        setMa();
                    }, 600);
                }

                if (state.enemyBot.status > 0 && !enemyLoaded && enemyInfoStatus !== state.enemyBot.status) {
                    setTimeout(()=>{
                        setMaEnemy();
                    }, 100);
                }

                setTimeout(()=>{
                    if (youLoaded && enemyLoaded) {
                        setLoading(false);
                    }
                }, 700);


                if (uCubesStatus !== state.battle.status && state.battle.act === GETMYPOINTS) {
                    setUCubesStatus(state.battle.status);
                    setUCube1(state.battle.youPoints[0]);
                    setUCube2(state.battle.youPoints[1]);
                }

                if (state.battle.status !== battleStatus && state.battle.act === BATTLEWAITING) {
                    //store.dispatch(getEnemyRoll(yourTurn, turn));
                    //setLoading(false);
                    setTimeout(() => {
                        console.log('checking enemy turn...');
                        store.dispatch(getEnemyRoll(yourTurn, turn));
                    }, 2000);

                }

                if (state.battle.status !== battleStatus && state.battle.act === GETBOTPOINTS) {
                    setButtonLoading(false);
                    console.log('GOT NEW TURN!!');
                    console.log('battleStatus: ' + battleStatus);
                    //setBattleStatus(state.battle.status);
                    battleStatus = state.battle.status;
                    setUHP(state.battle.you.HP);
                    setUCurEnergy(state.battle.you.HP);

                    setECube1(state.battle.enemyCubes[0]);
                    setECube2(state.battle.enemyCubes[1]);
                    setEHP(state.battle.enemy.HP);
                    setECurEnergy(state.battle.enemy.curEnergy);

                    setBattleState(state.battle.battleState);

                    for (let i in state.battle.enemyTurn) {
                        let zoneCnt = <SafeAreaView style={{flex: 1, flexDirection: "row"}}><Text style={styles.zoneCnt}>{state.battle.enemyTurn[i]['points']}</Text></SafeAreaView>;

                        if (state.battle.enemyTurn[i]['zone'] === 1) {
                            setChecked9(true);
                            setZoneContent9(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 2) {
                            setChecked10(true);
                            setZoneContent10(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 3) {
                            setChecked11(true);
                            setZoneContent11(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 4) {
                            setChecked12(true);
                            setZoneContent12(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 5) {
                            setChecked13(true);
                            setZoneContent13(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 6) {
                            setChecked14(true);
                            setZoneContent14(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 7) {
                            setChecked15(true);
                            setZoneContent15(zoneCnt);
                        } else if (state.battle.enemyTurn[i]['zone'] === 8) {
                            setChecked16(true);
                            setZoneContent16(zoneCnt);
                        }
                    }

                    setFaze(3);
                    setButtonTitle('Next');
                }
            }
        });

        return () => {
            const state = store.getState();
            if (state.page.page !== curPage) {
                mounted.current = 0;
                if (Platform.OS === 'android' || Platform.OS === 'ios') {
                    try {
                        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
                    } catch (e) {
                    }
                }
                store.subscribe(() => {});
            }
        }
    });

    if (loading) {
        return (
            <Preloader></Preloader>
        )
    } else {
        if (end) {
            let txt = 'Draw';

            if (battleState === 1) {
                txt = 'WIN!!!';
            } else if (battleState === -1) {
                txt = 'Lost(';
            }

            return (
                <ScrollView>
                    <SafeAreaView style={{flex: 1, flexDirection: "column", justifyContent: 'center', alignItems: 'center', alignContent: 'center'}}>
                        <Text>{txt}</Text>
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
                            onPress={() => {goHome()}}
                        />
                    </SafeAreaView>
                </ScrollView>
            )
        }
        return (
            <ScrollView>
                <SafeAreaView style={{flex: 1, flexDirection: "column"}}>
                    <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                        <SafeAreaView style={{ width: "40%", flex: 1, flexDirection: "column", paddingLeft: 20}}>
                            <Text style={styles.h2}>You</Text>
                            <Text style={styles.h2}>Level: {uLevel}</Text>
                            <SafeAreaView>
                                <SafeAreaView style={{marginTop: 5}}>
                                    <Text>
                                        Stamina: {uHP} / {uStamina}
                                    </Text>
                                    <Text>
                                        Agility: {uAgility}
                                    </Text>
                                    <Text>
                                        Sense: {uSense}
                                    </Text>
                                    <Text>
                                        Strength: {uStrength}
                                    </Text>
                                    <Text>
                                        Energy: {uCurEnergy} / {uEnergy}
                                    </Text>
                                </SafeAreaView>
                                <SafeAreaView style={{marginTop: 10}}>
                                    <Text style={styles.h2}>Points:</Text>
                                    <Text style={styles.h1}>
                                        Cube1: {uCube1}
                                    </Text>
                                    <Text style={styles.h1}>
                                        Cube2: {uCube2}
                                    </Text>
                                </SafeAreaView>
                            </SafeAreaView>
                        </SafeAreaView>

                        <SafeAreaView style={{width: "10%"}}>
                            <SafeAreaView style={{marginTop: "50%"}}>
                                <Text>&nbsp;0</Text>
                                <Text>/|\</Text>
                                <Text>&nbsp;| </Text>
                                <Text>/ \</Text>
                            </SafeAreaView>
                        </SafeAreaView>

                        <SafeAreaView style={{width: "10%"}}>
                            <SafeAreaView style={{marginTop: "50%"}}>
                                <Text>0</Text>
                                <Text>/|\</Text>
                                <Text>&nbsp;| </Text>
                                <Text>/ \</Text>
                            </SafeAreaView>
                        </SafeAreaView>

                        <SafeAreaView style={{width: "40%", flex: 1, justifyContent: "flex-end", alignContent: "flex-end", alignItems: "flex-end"}}>
                            <SafeAreaView style={{flex: 1, width: 150, alignSelf: "flex-end"}}>
                                <Text style={styles.h2}>Enemy</Text>
                                <Text style={styles.h2}>Level: {eLevel}</Text>
                                <SafeAreaView style={{marginTop: 5}}>
                                    <Text>
                                        Stamina: {eHP} / {eStamina}
                                    </Text>
                                    <Text>
                                        Agility: {eAgility}
                                    </Text>
                                    <Text>
                                        Sense: {eSense}
                                    </Text>
                                    <Text>
                                        Strength: {eStrength}
                                    </Text>
                                    <Text>
                                        Energy: {eCurEnergy} / {eEnergy}
                                    </Text>
                                </SafeAreaView>
                                <SafeAreaView style={{marginTop: 10}}>
                                    <Text style={styles.h2}>Points:</Text>
                                    <Text style={styles.h1}>Cube1: {eCube1}</Text>
                                    <Text style={styles.h1}>Cube2: {eCube2}</Text>
                                </SafeAreaView>
                            </SafeAreaView>
                        </SafeAreaView>
                    </SafeAreaView>
                    <SafeAreaView style={{width: "100%", flex: 1, flexDirection: "row", marginTop: 70}}>
                        <SafeAreaView style={{width: "40%", flex: 1, flexDirection: "row", alignContent: "flex-start", alignItems: "flex-start"}}>
                            <SafeAreaView style={{flex: 1, flexDirection: "column", width: "50%"}}>
                                <Text style={{fontWeight: "600", fontSize: 14, marginLeft: 20}}>Block:</Text>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        checked={checked1}
                                        disabled={disabled1}
                                        title="Head"
                                        onPress={() => toggleCheckbox(1)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[1]}>
                                        {zoneContent1}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Corpus"
                                        checked={checked2}
                                        disabled={disabled2}
                                        onPress={() => toggleCheckbox(2)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[2]}>
                                        {zoneContent2}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Waist"
                                        checked={checked3}
                                        disabled={disabled3}
                                        onPress={() => toggleCheckbox(3)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[3]}>
                                        {zoneContent3}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Legs"
                                        checked={checked4}
                                        disabled={disabled4}
                                        onPress={() => toggleCheckbox(4)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[4]}>
                                        {zoneContent4}
                                    </SafeAreaView>
                                </SafeAreaView>
                            </SafeAreaView>
                            <SafeAreaView style={{flex: 1, flexDirection: "column", width: "50%"}}>
                                <Text style={{fontWeight: "600", fontSize: 14, marginLeft: 20}}>Attack:</Text>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Head"
                                        checked={checked5}
                                        disabled={disabled5}
                                        onPress={() => toggleCheckbox(5)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[5]}>
                                        {zoneContent5}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Corpus"
                                        checked={checked6}
                                        disabled={disabled6}
                                        onPress={() => toggleCheckbox(6)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[6]}>
                                        {zoneContent6}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Waist"
                                        checked={checked7}
                                        disabled={disabled7}
                                        onPress={() => toggleCheckbox(7)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[7]}>
                                        {zoneContent7}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Legs"
                                        checked={checked8}
                                        disabled={disabled8}
                                        onPress={() => toggleCheckbox(8)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[8]}>
                                        {zoneContent8}
                                    </SafeAreaView>
                                </SafeAreaView>
                            </SafeAreaView>
                        </SafeAreaView>
                        <SafeAreaView style={{width: "20%", flex: 1, flexDirection: "row", alignContent: "center", alignItems: "center", justifyContent: "center"}}>
                            <Text style={{fontWeight: "600", fontSize: 14, alignSelf: "center", width: 50}}>Turn: {turn}</Text>
                        </SafeAreaView>
                        <SafeAreaView style={{width: "40%", flex: 1, flexDirection: "row", alignContent: "flex-start", alignItems: "flex-start"}}>
                            <SafeAreaView style={{flex: 1, flexDirection: "column"}}>
                                <Text style={{fontWeight: "600", fontSize: 14, marginLeft: 20}}>Block:</Text>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Head"
                                        checked={checked9}
                                        disabled={disabled9}
                                        onPress={() => toggleCheckbox(9)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[9]}>
                                        {zoneContent9}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Corpus"
                                        checked={checked10}
                                        disabled={disabled10}
                                        onPress={() => toggleCheckbox(10)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[10]}>
                                        {zoneContent10}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Waist"
                                        checked={checked11}
                                        disabled={disabled11}
                                        onPress={() => toggleCheckbox(11)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[11]}>
                                        {zoneContent11}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Legs"
                                        checked={checked12}
                                        disabled={disabled12}
                                        onPress={() => toggleCheckbox(12)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[12]}>
                                        {zoneContent12}
                                    </SafeAreaView>
                                </SafeAreaView>
                            </SafeAreaView>
                            <SafeAreaView style={{flex: 1, flexDirection: "column"}}>
                                <Text style={{fontWeight: "600", fontSize: 14, marginLeft: 20}}>Attack:</Text>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Head"
                                        checked={checked13}
                                        disabled={disabled13}
                                        onPress={() => toggleCheckbox(13)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[13]}>
                                        {zoneContent13}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Corpus"
                                        checked={checked14}
                                        disabled={disabled14}
                                        onPress={() => toggleCheckbox(14)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[14]}>
                                        {zoneContent14}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Waist"
                                        checked={checked15}
                                        disabled={disabled15}
                                        onPress={() => toggleCheckbox(15)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[15]}>
                                        {zoneContent15}
                                    </SafeAreaView>
                                </SafeAreaView>
                                <SafeAreaView style={{flex: 1, flexDirection: "row"}}>
                                    <CheckBox
                                        title="Legs"
                                        checked={checked16}
                                        disabled={disabled16}
                                        onPress={() => toggleCheckbox(16)}
                                        iconType="material-community"
                                        checkedIcon="checkbox-marked"
                                        uncheckedIcon="checkbox-blank-outline"
                                        checkedColor="blue"
                                    />
                                    <SafeAreaView ref={contentZones[16]}>
                                        {zoneContent16}
                                    </SafeAreaView>
                                </SafeAreaView>
                            </SafeAreaView>
                        </SafeAreaView>
                    </SafeAreaView>
                    <SafeAreaView style={{flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column", marginTop: 50}}>
                        <SafeAreaView style={{flex: 1, justifyContent: 'center', alignItems: 'center', alignSelf: "center"}}>
                            <Button
                                title={buttonTitle}
                                loading={buttonLoading}
                                buttonStyle={{
                                    backgroundColor: 'green',
                                    borderRadius: 3,
                                }}
                                containerStyle={{
                                    width: 300,
                                    marginHorizontal: 10,
                                    marginVertical: 10,
                                }}
                                onPress={() => nextMove()}
                            />
                        </SafeAreaView>
                    </SafeAreaView>
                </SafeAreaView>
                <SafeAreaView style={{display: 'none'}}>{pageRerender}</SafeAreaView>
            </ScrollView>
        )
    }
}
