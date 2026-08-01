export interface IAuthPayload {
  email: string;
  password: string;
}

export interface IAuthRegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface IAuthLoginData {
  access_token: string;
  user?: any;
}

export interface IAuthResponse {
  ok: boolean;
  data?: IAuthLoginData;
  message?: string;
  status?: number;
}

export interface IAuthMeStore {
  id: string;
  name: string;
  slug: string;
}

export interface IAuthMeResponse {
  id: string;
  email: string;
  name?: string;
  role?: string;
  storeId?: string;
  storeSlug?: string;
  store?: IAuthMeStore;
}
