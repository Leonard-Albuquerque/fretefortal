import BaseService from "./base.service";
import { IAuthPayload, IAuthRegisterPayload, IAuthLoginData, IAuthMeResponse } from "@/app/types";

export class AuthService extends BaseService {
    constructor() {
        super();
    }

    async authLogin(payload: IAuthPayload): Promise<IAuthLoginData> {
        return await this.post<IAuthLoginData, IAuthPayload>("v1/auth/login", payload);
    }

    async authRegister(payload: IAuthRegisterPayload): Promise<IAuthLoginData> {
        return await this.post<IAuthLoginData, IAuthRegisterPayload>("v1/auth/register", payload);
    }

    async getMe(): Promise<IAuthMeResponse> {
        return await this.get<IAuthMeResponse>("v1/auth/me");
    }
}
