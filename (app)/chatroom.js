import {SafeAreaView} from "react-native-safe-area-context";
import {useEffect, useRef, useState} from "react";
import store from "../../redux/store";
import {SETPAGE} from "../../redux/types";
import {
    addChannel,
    addMeToChannel, banChannelUser, duel, findChannels,
    getChannels, getChannelsUsers,
    getData,
    getUserInfo, ignoreNick,
    joinChannel,
    leaveChannels, pic2Msg, setChannelDesc, unbanChannelUser
} from "../../redux/actions";
import {ScrollView, Text, TextInput, TouchableOpacity, useWindowDimensions} from "react-native";
import {Button} from "@rneui/themed";
import {Link, router} from "expo-router";
import styles from "../../constants/Styles";
import * as ScreenOrientation from 'expo-screen-orientation';
import { Platform } from 'react-native';
import * as Permissions from 'expo-permissions';
import * as ImagePicker from "expo-image-picker";

//import io from 'socket.io-client';
//const socket = io('http://localhost:8083');

export default function Chatroom() {
    const ws = new WebSocket('ws://localhost:8083'); // Adjust URL as needed

    const curPage = 'chatroom';
    const mainScreen = 'mainScreen';
    const servPicAddr = 'http://localhost:3000/images/';

    store.dispatch({type: SETPAGE, page: curPage});

    const maNick= useRef('');
    const token= useRef('');
    const email= useRef('');
    const duelNick= useRef('');
    const mesHisPoint= useRef(0);

    const wsConnected = useRef(0);
    const mounted = useRef(0);
    const pageSetted = useRef(0);
    const inputRef = useRef(null);
    const { height, width } = useWindowDimensions();

    const curChannel= useRef(mainScreen);
    const [rerender, setRerender] = useState(0);
    const [imgLoading, setImgLoading] = useState(false);
    const [userInfoStatus, setUserInfoStatus] = useState(0);

    const initMsgs = [
        {channel: mainScreen, color: 'black', text: '/channels - display random channels (limit 100)', data: 0},
        {channel: mainScreen, color: 'black', text: '/channels add *title* *password* - create channel (*password* - optional)', data: 0},
        {channel: mainScreen, color: 'black', text: '/channels find *title*/*description* - search channel with *title* or *description*', data: 0},
        {channel: mainScreen, color: 'black', text: '/channel ban *nick* - search channel with *title* or *description*', data: 0},
        {channel: mainScreen, color: 'black', text: '/channel unban *nick* - search channel with *title* or *description*', data: 0},
        {channel: mainScreen, color: 'black', text: '/channel set description *description* - sets channel *description*, while on channel', data: 0},
        {channel: mainScreen, color: 'black', text: '/channel set password *password* - sets channel *description*, while on channel', data: 0},
        {channel: mainScreen, color: 'black', text: '/join *title* *password* - connect 2 channel *title* (*password* - if channel has password)', data: 0},
        {channel: mainScreen, color: 'black', text: '/private *nick* - start conversation with *nick*', data: 0},
        {channel: mainScreen, color: 'black', text: '/ignore *nick* - ignore *nick*', data: 0},
        {channel: mainScreen, color: 'black', text: '/unignore *nick* - remove from ignore *nick*', data: 0},
        {channel: mainScreen, color: 'black', text: '/duel *nick* - duel with *nick*', data: 0},
        {channel: mainScreen, color: 'black', text: '/leave - disconnect channel', data: 0},
        {channel: mainScreen, color: 'black', text: '/quit - return 2 home', data: 0},
    ];

    const [messages, setMessages] = useState(initMsgs);

    const [msg, setMsg] = useState('');
    const [users, setUsers] = useState([]);
    const [privates, setPrivates] = useState([]);

    const [msgHistory, setMsgHistory] = useState([]);

    const [channels, setChannels] = useState([
        {
            "title": mainScreen,
            "users": [maNick.current],
            "isPswd": false,
            "pass": '',
            "adminNick": ''
        }
    ]);

    const sockMsg = (sms) => {
        let uzrs = [];
        for (let i in channels) {
            if (channels[i]['title'] === curChannel.current) {
                uzrs = channels[i]['users'];
            }
        }

        return JSON.stringify({
            "channel": curChannel.current,
            "maNick": maNick.current,
            "chUsers": uzrs,
            "email": email.current,
            "token": token.current,
            "msg": sms
        });
    }

    const goHome = () => {
        wsConnected.current = 0;
        console.log('WebSocket disconnected');
        leaveChannels(channels);
        ws.close();
        mounted.current = 0;
        router.replace('/');
    }

    const refresh = () => {
        setRerender(Math.random());
    }

    const switchChannel = (chnl) => {
        if (chnl === mainScreen) {
            setUsers([]);
        } else {
            channels.forEach((el) => {
                if (el.title === chnl) {
                    setUsers(el.users);
                }
            })
        }
        curChannel.current = chnl;
        setRerender(Math.random());

        refreshCHU();
    }

    const switchPM = (nick) => {
        let prvts = privates;
        for (let i = 0; i < prvts.length; i++) {
            if (prvts[i]['nick'] === nick) {
                prvts[i]['msgs'] = 0;
            }
        }
        setPrivates(prvts);
        curChannel.current = '@' + nick;
        setRerender(Math.random());
    }

    const showChannels = (doc) => {
        console.log('doc2', doc);
        let msgs = messages;
        msgs.push({channel: mainScreen, color: 'black', text: 'Channels:', data: 0});
        doc.forEach(el => {
            let pswd = '';
            if (el.isPswd) {
                pswd = '(needs pass)';
                //<>&#9919;</>
            }
            msgs.push({channel: mainScreen, color: 'black', text: el.title + ' ' + pswd + ' users: ' + el.users.length + ' admin: ' + el.adminNick + ' description: ' + el.description, data: 0});
        });
        setMessages(msgs);

        setTimeout(()=>{
            setRerender(Math.random());
        },10);
    }

    const addMsg = (msg, chnl = mainScreen, clr = 'black', data = 0) => {
        setMessages(prev => [...prev, {channel: chnl, color: clr, text: msg, data: data}]);
        setTimeout(()=>{
            setRerender(Math.random());
        },10);
    }

    const addPic = async () => {
        setImgLoading(true);
        let perms = await checkMultiPermissions();
        if (!perms) return;
        let picz;
        try {
            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [9, 16],
                quality: 1,
                allowsMultipleSelection: false,
                base64: true
            });
            if (!result.cancelled) {
                console.log('pic res:');
                console.log(result['assets']);
                picz = doPicsShit(result['assets']);
            } else {
                return;
            }
        } catch (err) {
            console.log('err:');
            console.log(err);
            let result = await ImagePicker.getPendingResultAsync();
            if (result && result.length) {
                result = result[0];
                if (result.hasOwnProperty('cancelled') && !result['cancelled']) {
                    picz = doPicsShit(result);
                } else {
                    this.cancel();
                    return;
                }
            } else {
                alert('Unknown Error: ' + JSON.stringify(err));
                //cancel();
                return;
            }
        }

        //console.log('picz');
        //console.log(picz);

        /*pic2Msg(picz[0]).then(img => {
            const sms = msg + ' ' + img;
            setMsg(sms);
            setImgLoading(false);
        });*/

        const img = await pic2Msg(picz[0]);
        const sms = msg + ' ' + img;
        setMsg(sms);
        setImgLoading(false);

        // if (Array.isArray(picz)) {
        //     picz = pics[0]
        // }
        // let picas = pics;
        // picas.push(pics);
        //store.dispatch(createPost(1, picas, Math.random()));
        //this.setState({pics: picas});
    }

    const doPicsShit = (result) => {
        let pics;
        if (result.hasOwnProperty('selected')) {
            pics = result.selected;
            // if (pics[0]['height'] >  this.maxHeight ||  pics[0]['width'] > this.maxWidth) {
            //     if (pics[0]['height'] > pics[0]['width']) {
            //         let ratio = this.maxHeight / pics[0]['height'];
            //         this.pich = this.maxHeight;
            //         this.picw = pics[0]['width'] * ratio;
            //     } else {
            //         let ratio = this.pw / pics[0]['width'];
            //         this.picw = this.pw;
            //         this.pich = pics[0]['height'] * ratio;
            //     }
            // } else {
            //     this.pich = pics[0]['height'];
            //     this.picw = pics[0]['width'];
            // }
        } else {
            pics = [{}];
            // pics[0]['height'] = result['height'];
            // pics[0]['width'] = result['width'];
            pics[0]['uri'] = result[0]['uri'];
            if (Platform.OS !== 'web') {
                pics[0]['uri'] = 'data:image/jpeg;base64,'+ result[0]['base64'];
            }
            // if (pics[0]['height'] >  this.maxHeight ||  pics[0]['width'] > this.maxWidth) {
            //     if (pics[0]['height'] > pics[0]['width']) {
            //         let ratio = this.maxHeight / pics[0]['height'];
            //         this.pich = this.maxHeight;
            //         this.picw = pics[0]['width'] * ratio;
            //     } else {
            //         let ratio = this.pw / pics[0]['width'];
            //         this.picw = this.pw;
            //         this.pich = pics[0]['height'] * ratio;
            //     }
            // } else {
            //     this.pich = pics[0]['height'];
            //     this.picw = pics[0]['width'];
            // }
        }
        return pics;
    }

    const checkMultiPermissions = async () => {
        if (Platform.OS === 'web') {
            return 1;
        }
        /*const { status0 } = await ImagePicker.getMediaLibraryPermissionsAsync();
        if (status0 !== 'granted') {
            const { status1 } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            console.log("status1 = " + status1);
        }
        console.log("status0 = " + status0);
        return 0;*/
        //await ImagePicker.requestMediaLibraryPermissionsAsync();
        const { status, expires, permissions } = await Permissions.getAsync(
            Permissions.MEDIA_LIBRARY
        );
        if (status !== 'granted') {
            //const { status2, permissions2 } = await Permissions.askAsync(Permissions.CAMERA);
            const { status3, permissions3 } = await Permissions.askAsync(Permissions.MEDIA_LIBRARY);
            if (status3 !== 'granted') {
                return 0;
            }
        }
        return 1;
    }

    const getFromHis = () => {
        let msh = [];

        msgHistory.forEach(el => {
            if (el.chnl === curChannel.current) {
                msh.push(el.msg);
            }
        });

        msh = msh.reverse();
        const elem = mesHisPoint.current - 1;

        if (msh[elem]) {
            setMsg(msh[elem]);
            return true;
        }

        return false;
    }

    const fromHistoryUp = () => {
        mesHisPoint.current++;
        if (!getFromHis()) {
            mesHisPoint.current--;
        }
    }

    const fromHistoryDown = () => {
        mesHisPoint.current--;
        if (!getFromHis()) {
            mesHisPoint.current++;
        }
    }

    const sendMsg = () => {
        const mesaga = msg.trim();

        let msh = msgHistory;
        msh.push({chnl: curChannel, msg: mesaga});
        setMsgHistory(msh);
        mesHisPoint.current = 0;
        if (mesaga === '/quit') {
            goHome();
            return;
        }



        if (mesaga.startsWith('/') && curChannel.current === mainScreen) {
            if (mesaga === '/channels') {
                console.log('getting channels');
                getChannels().then((doc) => {
                    if (doc) {
                        showChannels(doc);
                    }
                });
            } else if (mesaga.startsWith('/duel')) {
                const parts = mesaga.split(" ");

                if (parts.length < 2) {
                    addMsg('Opponent\'s nick, plz...', mainScreen, 'red', 0);
                    return ;
                }

                if (parts[1] === maNick.current) {
                    addMsg('Xa-xa, plz...', mainScreen, 'red', 0);
                    return ;
                }

                if (duelNick.current) {
                    addMsg('Wait, plz...', mainScreen, 'red', 0);
                    return ;
                }

                duelNick.current = parts[1];
                addMsg('Ok, lets fight!', mainScreen, 'orange', 0);
                store.dispatch(duel(duelNick.current));
            } else if (mesaga.startsWith('/channels add')) {
                const parts = mesaga.split(" ");
                if (parts.length < 3) {
                    addMsg('Title, plz...', mainScreen, 'red', 0);
                    return ;
                }
                const title = parts[2];

                const re = /([a-z0-9_\-.]+)/i;
                if (!title.match(re)) {
                    addMsg('Title must be in symbols: a-z 0-9 _ - .', mainScreen, 'red', 0);
                    return ;
                }

                if (title.length > 100) {
                    addMsg('Title length must be < 101', mainScreen, 'red', 0);
                    return ;
                }

                if (title === mainScreen) {
                    addMsg('Xa-xa', mainScreen, 'red', 0);
                    return ;
                }

                let pswd = '';
                if (parts.length > 3) {
                    pswd = parts[3];
                }

                addChannel(title, pswd).then(doc => {
                    addMsg('Channel added', mainScreen, 'green', 0);
                    setChannels(prev => [...prev, doc]);
                });
            } else if (mesaga.startsWith('/channels find')) {
                const parts = mesaga.split(" ");
                if (parts.length < 3) {
                    addMsg('Title plz...', mainScreen, 'red', 0);
                    return ;
                }

                const title = parts[2];

                findChannels(title).then((doc) => {
                    if (doc) {
                        showChannels(doc);
                    }
                });
            } else if (mesaga.startsWith('/join')) {
                const parts = mesaga.split(" ");

                if (parts.length < 2) {
                    addMsg('Title plz...', mainScreen, 'red', 0);
                    return ;
                }

                const title = parts[1];

                if (title === mainScreen) {
                    addMsg('Xa-xa', mainScreen, 'red', 0);
                    return ;
                }

                for (let i = 0; i < channels.length; i++) {
                    if (channels[i]['title'] === title) {
                        addMsg('U r already.', mainScreen, 'red', 0);
                        return ;
                    }
                }

                let pswd = '';
                if (parts.length > 3) {
                    pswd = parts[3];
                }

                joinChannel(title, pswd).then(doc => {
                    if (doc.hasOwnProperty('err') && doc.err) {
                        addMsg(doc.err, mainScreen, 'red', 0);
                    } else {
                        addMsg('Joined channel', mainScreen, 'green', 0);
                        setChannels(prev => [...prev, doc]);
                    }
                });
            } else if (mesaga.startsWith('/private')) {
                const parts = mesaga.split(" ");
                if (parts.length < 2) {
                    addMsg('Nick plz...', mainScreen, 'red', 0);
                    return ;
                }
                const nick = parts[1];
                let pms = privates;
                let isset = false;
                for (let i = 0; i < pms.length; i++) {
                    if (pms[i]['nick'] === nick) {
                        isset = true;
                    }
                }

                if (!isset) {
                    pms.push({nick: nick, msgs: 0});
                    setPrivates(pms);
                }

                switchPM(nick);
            } else {
                addMsg('Unknown command, yet...', mainScreen, 'red', 0);
            }
        } else if (mesaga.startsWith('/leave') && curChannel.current !== mainScreen) {
            if (!curChannel.current.startsWith('@')) {
                let chnls = channels;
                if (channels.length > 1) {
                    let indx = -1;
                    for (let i = 0; i < chnls.length; i++) {
                        if (chnls[i]['title'] === curChannel.current) {
                            indx = i;
                        }
                    }
                    leaveChannels([curChannel.current]);
                    chnls = chnls.splice(indx, 1);
                    setChannels(chnls);
                    switchChannel(mainScreen);
                }
            } else {
                let pms = privates;
                const curPrvt = curChannel.current.substring(1);
                let indx = pms.indexOf(curPrvt);

                if (indx >= 0) {
                    pms = pms.slice(indx, 1);
                }

                setPrivates(pms);
                switchChannel(mainScreen);
            }
        } else if (mesaga.startsWith('/') && curChannel.current !== mainScreen && !curChannel.current.startsWith('@')) {

            if (mesaga.startsWith('/channel set description')) {
                const parts = mesaga.split(" ");

                if (parts.length < 4) {
                    addMsg('Description plz...', curChannel.current, 'red', 0);
                    return ;
                }

                let desc = parts[3];

                setChannelDesc(curChannel.current, desc).then(doc => {
                    addMsg(doc, curChannel.current, 'green', 0);
                });
            } else if (mesaga.startsWith('/channel ban')) {
                const parts = mesaga.split(" ");

                if (parts.length < 3) {
                    addMsg('Nick plz...', curChannel.current, 'red', 0);
                    return ;
                }

                let nick = parts[2];

                banChannelUser(curChannel.current, nick).then(doc => {
                    addMsg(doc, curChannel.current, 'green', 0);
                });
            } else if (mesaga.startsWith('/channel unban')) {
                const parts = mesaga.split(" ");

                if (parts.length < 3) {
                    addMsg('Nick plz...', curChannel.current, 'red', 0);
                    return ;
                }

                let nick = parts[2];

                unbanChannelUser(curChannel.current, nick).then(doc => {
                    addMsg(doc, curChannel.current, 'green', 0);
                });
            }

        } else if (mesaga.startsWith('/ignore')) {
            const parts = mesaga.split(" ");
            if (parts.length < 2) {
                addMsg('Nick plz...', mainScreen, 'red', 0);
                return ;
            }

            store.dispatch(ignoreNick(parts[1]));
            addMsg(parts[1] + ' now is in ignore', curChannel.current, 'red', 0);
        } else if (mesaga.startsWith('/unignore')) {
            const parts = mesaga.split(" ");
            if (parts.length < 2) {
                addMsg('Nick plz...', mainScreen, 'red', 0);
                return ;
            }

            store.dispatch(ignoreNick(parts[1]));
            addMsg(parts[1] + ' now is in ignore', curChannel.current, 'red', 0);
        } else {
            //ws.send(msg);
            ws.send(sockMsg(msg));
        }

        setMsg('');
        setTimeout(() => {
            inputRef.current.focus();
        }, 50);
    }

    const sendToWSmyID = () => {
        if (maNick.current) {
            ws.send(sockMsg('-|-!@#iam#@!-|-'));
        } else {
            setTimeout(()=>{
                sendToWSmyID();
            }, 500);
        }
    }

    const connectWS = () => {
        if (!wsConnected.current) {
            ws.onopen = () => {
                wsConnected.current = 1;
                refresh();
                console.log('WebSocket connected');
                sendToWSmyID();
            };
            ws.onmessage = event => {
                const socmsg = JSON.parse(event.data);

                console.log('socmsg:', socmsg);

                const dateObject = new Date(socmsg.data * 1000);
                const year = dateObject.getFullYear();
                const month = dateObject.getMonth() + 1; // Add 1 as months are 0-indexed
                const day = dateObject.getDate();
                const hours = dateObject.getHours();
                const minutes = dateObject.getMinutes();
                const seconds = dateObject.getSeconds();
                const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

                //let text = '';

                let state = store.getState();

                let hrf = '#';
                let mtch = socmsg.msg.match(/http:\/\/localhost:3000\/images\/(.+)/ig);
                console.log('mtch', mtch);
                if (mtch && mtch.length) {
                    hrf = mtch[0].split(' ');
                    hrf = hrf[0];
                }

                console.log('hrf', hrf);

                if ( socmsg.channel.startsWith('@') ) {
                    let msgFrom = socmsg.nick;
                    if (state.userInfo.hasOwnProperty('ignoring') && state.userInfo.ignoring && state.userInfo.ignoring.indexOf(msgFrom) !== -1) {
                        return;
                    }
                    if (msgFrom !== maNick.current) {
                        let prvts = privates;
                        let isset = false;

                        for (let i = 0; i < prvts.length; i++) {
                            if (prvts[i]['nick'] === msgFrom) {
                                isset = true;

                                if (curChannel.current !== ('@' + msgFrom)) {
                                    prvts[i]['msgs']++;
                                }
                            }
                        }

                        if (!isset) {
                            prvts.push({nick: msgFrom, msgs: 1});
                        }

                        setPrivates(prvts);

                        let text = <Text>[{formattedDate} {formattedTime}] &lt;{msgFrom}&gt;: <Text href={hrf}>{socmsg.msg}</Text></Text>;
                        //text = '[' + formattedDate + ' ' + formattedTime + '] <' + msgFrom + '>: ' + socmsg.msg;
                        let msgs = messages;
                        msgs.push({channel: '@' + msgFrom, color: 'black', text: text, data: socmsg.data})
                        setMessages(msgs);

                    } else {
                        //text = '[' + formattedDate + ' ' + formattedTime + '] <' + maNick.current + '>: ' + socmsg.msg;
                        let text = <Text>[{formattedDate} {formattedTime}] &lt;{maNick.current}&gt;: <Text href={hrf}>{socmsg.msg}</Text></Text>;
                        let msgs = messages;
                        msgs.push({channel: socmsg.channel, color: 'black', text: text, data: socmsg.data})
                        setMessages(msgs);
                    }
                } else {
                    console.log('state.userInfo state.userInfo');
                    console.log(state.userInfo);
                    if (state.userInfo.hasOwnProperty('ignoring') && state.userInfo.ignoring && state.userInfo.ignoring.indexOf(socmsg.nick) !== -1) {
                        return;
                    }
                    //text = '[' + formattedDate + ' ' + formattedTime + '] <' + socmsg.nick + '>: ' + socmsg.msg;
                    let text = <Text>[{formattedDate} {formattedTime}] &lt;{socmsg.nick}&gt;: <Text href={hrf}>{socmsg.msg}</Text></Text>;
                    setMessages(prev => [...prev, {channel: socmsg.channel, color: 'black', text: text, data: socmsg.data}]);
                }
                refresh();
            }
            ws.onclose = () => {
                wsConnected.current = 0;
                console.log('WebSocket disconnected');
                leaveChannels(channels);
            }
            ws.onerror = error => console.error('WebSocket error:', error);

            //wsConnected.current = 1;
        }
    }

    const refreshCHU = () => {
        const state = store.getState();
        if (state.page.page === curPage) {
            if (channels.length > 1) {
                getChannelsUsers(channels).then(gotChannels => {
                    if (!gotChannels) {
                        return;
                    }
                    console.log('gotChannels');
                    console.log(gotChannels);
                    let myChannels = [
                        {
                            "title": mainScreen,
                            "users": [maNick.current],
                            "isPswd": false,
                            "pass": '',
                            "adminNick": ''
                        }
                    ];

                    for (let i = 0; i < gotChannels.length; i++) {
                        if (gotChannels[i]['banned'].indexOf(maNick.current) === -1) {
                            myChannels.push({
                                "title": gotChannels[i]['title'],
                                "users": gotChannels[i]['users'],
                                "isPswd": gotChannels[i]['isPswd'],
                                "adminNick": gotChannels[i]['adminNick']
                            });
                        }

                        if (gotChannels[i]['title'] === curChannel.current && gotChannels[i]['banned'].indexOf(maNick.current) === -1) {
                            setUsers(gotChannels[i]['users']);
                        } else if (gotChannels[i]['title'] === curChannel.current && gotChannels[i]['banned'].indexOf(maNick.current) !== -1) {
                            addMsg('Got ban on ' + gotChannels[i]['title'], mainScreen, 'red', 0);
                            switchChannel(mainScreen);
                        }
                    }

                    setChannels(myChannels);
                });
            }
        }
    }

    const state = store.getState();

    if (state.page.page === curPage) {
        //refreshCHU();
    }

    useEffect(()=> {
        mounted.current = 1;
        inputRef.current.focus();
        const state = store.getState();

        const handleBeforeUnload = (event) => {
            event.preventDefault(); // Standard for most browsers
            event.returnValue = ''; // Required for Chrome and Safari
            leaveChannels(channels);
            ws.close();
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        if ((Platform.OS === 'android' || Platform.OS === 'ios') && state.page.page === curPage) {
            try {
                ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
            } catch (e) {}
        }


        if (!maNick.current && state.userInfo.status > 0) {
            maNick.current = state.userInfo.nick;
        }

        getData('token').then(val => {
            if (!token.current) {
                token.current = val;
            }
        });

        getData('email').then(val => {
            if (!email.current) {
                email.current = val;
            }
        });

        //socket.on('message', message => setMessages(prev => [...prev, message]));
        connectWS();

        if (state.page.page !== curPage) {
            store.dispatch({type: SETPAGE, page: curPage});
        }

        if (!state.userInfo.status || state.userInfo.status !== userInfoStatus) {
            setTimeout(() => {
                if (!pageSetted.current && mounted.current) {
                    store.dispatch(getUserInfo(curPage));
                    pageSetted.current = 1;
                }
            }, 500);
        }

        store.subscribe(() => {
            // if (mounted.current) {
            //     if (userInfoStatus !== state.userInfo.status) {
            //         setUserInfoStatus(state.userInfo.status);
            //     }
            // }

            const state = store.getState();

            //console.log('state.page.page', state.page, curPage);
            //console.log('state.battle.act', state.battle);

            if (state.page.page === curPage) {
                if (state.battle.act === 'accepted') {
                    mounted.current = 0;
                    store.subscribe(() => {
                    });
                    ws.close();
                    window.removeEventListener('beforeunload', handleBeforeUnload);
                    router.replace('/duel');
                } else if (state.battle.act === 'awaiting') {
                    setTimeout(() => {
                        store.dispatch(duel(duelNick.current));
                    }, 1000);
                }
            }
        });

        return () => {
            const state = store.getState();
            if (state.page.page !== curPage) {
                if (Platform.OS === 'android' || Platform.OS === 'ios') {
                    try {
                        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
                    } catch (e) {}
                }
                mounted.current = 0;
                store.subscribe(() => {});
                ws.close();
                window.removeEventListener('beforeunload', handleBeforeUnload);
            }
        }
    });

    return (
        <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "row", width: width, height: height}}>
            <SafeAreaView style={{display: 'none'}}>{rerender}</SafeAreaView>
            <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column", width: width * 0.85, height: height * 0.9, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                <SafeAreaView style={{padding: 5, height: height * 0.9, minHeight: height * 0.9, maxHeight: height * 0.9, width: width * 0.85, flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column"}}>
                    <ScrollView>
                        <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column"}}>
                            {messages.map((el, index) => {
                                if (el.channel === curChannel.current) {
                                    return (
                                        <Text style={{color: el.color}} key={index}>{el.text}</Text>
                                    )
                                }
                            })}
                        </SafeAreaView>
                    </ScrollView>
                </SafeAreaView>
                <SafeAreaView style={{ flex: 1, padding: 5, justifyContent: 'center', alignItems: 'center', alignContent: "center", flexDirection: "row", height: height * 0.1, minHeight: height * 0.1, width: width * 0.85, maxHeight: height * 0.1, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                    <TextInput
                        style={{marginLeft: 10, height: height * 0.08, width: width * 0.8, padding: 3, borderStyle: "solid", borderColor: "black", borderWidth: 1, borderRadius: 8}}
                        placeholder=""
                        onChangeText={newText => setMsg(newText)}
                        value={msg}
                        ref={inputRef}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                sendMsg()
                            }
                            if (e.key === 'ArrowUp') {
                                fromHistoryUp()
                            }
                            if (e.key === 'ArrowDown') {
                                fromHistoryDown()
                            }
                        }}
                    />
                    <Button
                        size="sm"
                        radius={"sm"}
                        type="solid"
                        onPress={() => sendMsg()}
                        buttonStyle={{
                            backgroundColor: 'rgb(189,160,38)',
                            borderRadius: 3,
                        }}
                        containerStyle={{
                            width: 60,
                            height: height * 0.07,
                            marginLeft: 5,
                            marginTop: 0,
                            justifySelf: 'center'
                        }}
                    >
                        <Text style={{fontSize: 30, fontWeight: "bold", marginTop: -4}}>&#9166;</Text>
                    </Button>
                    <Button
                        size="sm"
                        radius={"sm"}
                        type="solid"
                        loading={imgLoading}
                        onPress={() => addPic()}
                        buttonStyle={{
                            backgroundColor: 'rgb(38,184,189)',
                            borderRadius: 3,
                        }}
                        containerStyle={{
                            width: 60,
                            height: height * 0.07,
                            marginLeft: 5,
                            marginTop: 0,
                            justifySelf: 'center'
                        }}
                    >
                        <Text style={{fontSize: 30, fontWeight: "bold", marginTop: -4}}>&#128935;</Text>
                    </Button>

                </SafeAreaView>
            </SafeAreaView>
            <SafeAreaView style={{flex: 1, flexDirection: "column", width: width * 0.15, maxWidth: width * 0.15, height: height, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                <SafeAreaView style={{width: width * 0.15, height: height * 0.33, maxWidth: width * 0.15, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                    <ScrollView>
                        <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column", padding: 4}}>
                            <Text style={styles.h2}>PM:</Text>
                            {privates.map((el, index) => {
                                let isCur = '';
                                if (curChannel.current === ('@' + el.nick)) {
                                    isCur = <Text>&#9745;</Text>;
                                }
                                return (
                                    <TouchableOpacity key={index} onPress={() => {switchPM(el.nick)}}>
                                        <Text>{isCur} {el.nick} [{el.msgs}]</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </SafeAreaView>
                    </ScrollView>
                </SafeAreaView>
                <SafeAreaView style={{width: width * 0.15, height: height * 0.33, maxWidth: width * 0.15, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                    <ScrollView>
                        <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column", padding: 4}}>
                            <Text style={styles.h2}>Channels:</Text>
                            {channels.map((el, index) => {
                                let color = 'black';
                                if (el.hasOwnProperty('color')) {
                                    color = el.color;
                                }
                                let isCur = '';
                                if (curChannel.current === el.title) {
                                    isCur = <Text>&#9745;</Text>;
                                }

                                let isPswd = '';
                                if (el.isPswd) {
                                    isPswd = <Text>&#9919;</Text>
                                }

                                return (
                                    <TouchableOpacity key={index} onPress={() => {switchChannel(el.title)}}>
                                        <Text style={{color: color}} >{isCur} #{el.title} {isPswd} [{el.users.length}]</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </SafeAreaView>
                    </ScrollView>
                </SafeAreaView>
                <SafeAreaView style={{width: width * 0.15, height: height * 0.33, maxWidth: width * 0.15, borderStyle: 'solid', borderColor: 'black', borderWidth: 1}}>
                    <ScrollView>
                        <SafeAreaView style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: "column", padding: 4}}>
                            <Text style={styles.h2}>Users on channel:</Text>
                            {users.map((el, index) => {
                                return (
                                    <Text key={index}>{el}</Text>
                                )
                            })}
                        </SafeAreaView>
                    </ScrollView>
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaView>
    )
}