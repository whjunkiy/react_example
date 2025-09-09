import { Text, View } from 'react-native';
import { useSession } from '../ctx';
import { Button } from '@rneui/themed';
import {router} from "expo-router";
import {logout} from "../../redux/actions";

export default function Logout() {
    const { signOut } = useSession();
    const logOut = async () => {
        await logout();
        signOut();
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: "column" }}>
                <Text>
                    Are you sure?
                </Text>
                <View style={{flex: 1, flexDirection: "row", justifyContent: 'center', alignItems: 'center', marginTop: 30, maxHeight: 100}}>
                    <Button
                        title="Yes"
                        loading={false}
                        loadingProps={{ size: 'small', color: 'white' }}
                        buttonStyle={{
                            backgroundColor: 'green',
                            borderRadius: 5,
                        }}
                        titleStyle={{ fontWeight: 'bold', fontSize: 23 }}
                        containerStyle={{
                            marginHorizontal: 50,
                            height: 50,
                            width: 200,
                            marginVertical: 10
                        }}
                        onPress={() => logOut()}
                    />
                    <Button
                        title="No"
                        loading={false}
                        loadingProps={{ size: 'small', color: 'white' }}
                        buttonStyle={{
                            backgroundColor: 'red',
                            borderRadius: 5,
                        }}
                        titleStyle={{ fontWeight: 'bold', fontSize: 23 }}
                        containerStyle={{
                            marginHorizontal: 50,
                            height: 50,
                            width: 200,
                            marginVertical: 10,
                            marginLeft: 30
                        }}
                        onPress={() => router.replace('/')}
                    />
                </View>
            </View>
        </View>
    );
}