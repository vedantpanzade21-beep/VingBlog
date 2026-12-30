
import conf from '../../conf/confi';
import { Client, Account, ID } from 'appwrite';
import service from './databasesConfig';
export class AuthServices {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.VITEURL)
            .setProject(conf.VITEPROJECTID);

        this.account = new Account(this.client);
    }

    // CREATE ACCOUNT
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name,
            });

            if (userAccount) {
                await service.createUser({
                    userId: userAccount.$id,
                    name,
                    title: "me.",
                })
                return await this.login({ email, password });
            }

            return userAccount;

        } catch (error) {
            console.error("AuthService :: createAccount ::", error);
            throw error;
        }
    }

    // LOGIN
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({
                email,
                password
            });
        } catch (error) {
            console.error("AuthService :: login ::", error);
            throw error;
        }
    }
   
async getCurrentUser() {
    try {
        const account = await this.account.get();

        const profile = await service.getUser({
            userId: account.$id
        });

        return {
            ...account,
            name: profile?.name || account.name,
            avatarUrl: profile?.avatarUrl || null,
        };

    } catch (error) {

        if (error.code === 401) {
            return null;
        }

        console.error(
            "AuthService :: getCurrentUser ::",
            error
        );

        throw error;
    }
}

    // LOGOUT
    async logOut() {
        try {
            return await this.account.deleteSessions();
        } catch (error) {
            console.error("AuthService :: logOut ::", error);
            return false;
        }
    }
}

const authservice = new AuthServices();

export default authservice;
