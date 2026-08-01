import BaseService from "./base.service";
import { IAuthPayload, IAuthLoginData, IAuthMeResponse } from "@/app/types";

export class AuthService extends BaseService {
    constructor() {
        super();
    }

    async authLogin(payload: IAuthPayload): Promise<IAuthLoginData> {
        return await this.post<IAuthLoginData, IAuthPayload>("v1/auth/login", payload);
    }

    async getMe(): Promise<IAuthMeResponse> {
        return await this.get<IAuthMeResponse>("v1/auth/me");
    }
}
