import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { IService } from "@/app/types";
import { redirect } from "next/navigation";
import { EHttpMethod } from "../types/enums/http-methods.enum";
import { getAccessToken, removeAccessToken } from "../utils/auth";

export default class BaseService {
    private http: AxiosInstance;
    private baseURL = `${process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || "http://localhost:8080"}/api`;
    private static autorizationToken: string;

    constructor() {
        this.http = axios.create({
            baseURL: this.baseURL,
            withCredentials: false,
            headers: {},
            maxBodyLength: Infinity,
        });
        this.service();
    }

    public getBaseURL(): string {
        return this.baseURL;
    }

    // Set up request headers dynamically per request
    private async setupHeaders(hasAttachment = false, hasAuthorization = true) {
        const headers: Record<string, string> = {};
        if (hasAuthorization) {
            const token = await this.getToken();
            if (token && token.value) {
                BaseService.autorizationToken = token.value;
                headers.Authorization = `Bearer ${token.value}`;
            }
        }
        return {
            ...(hasAttachment ? { "Content-Type": "multipart/form-data" } : { "Content-Type": "application/json" }),
            ...headers,
        };
    }

    // Initialize service configuration
    public service() {
        this.injectInterceptors();
        return this;
    }

    // Generic GET Verb action
    public async get<T>(
        url: string,
        params?: IService.IParams,
        hasAttachment = false
    ): Promise<T> {
        return this.request<T>(EHttpMethod.GET, url, {
            params,
            headers: await this.setupHeaders(hasAttachment),
        });
    }

    // Generic POST Verb action
    public async post<T, P>(
        url: string,
        payload: P,
        params?: IService.IParams,
        hasAttachment = false
    ): Promise<T> {
        return this.request<T>(EHttpMethod.POST, url, {
            params,
            data: payload,
            headers: await this.setupHeaders(hasAttachment),
        });
    }

    // Generic UPDATE (PUT) Verb action
    public async update<T, P>(
        url: string,
        payload: P,
        params?: IService.IParams,
        hasAttachment = false
    ): Promise<T> {
        return this.request<T>(EHttpMethod.PUT, url, {
            params,
            data: payload,
            headers: await this.setupHeaders(hasAttachment),
        });
    }

    // Generic PATCH Verb action
    public async patch<T, P>(
        url: string,
        payload?: P,
        params?: IService.IParams,
        hasAttachment = false
    ): Promise<T> {
        return this.request<T>(EHttpMethod.PATCH, url, {
            params,
            data: payload,
            headers: await this.setupHeaders(hasAttachment),
        });
    }

    // Generic DELETE Verb action
    public async delete<T>(
        url: string,
        params?: IService.IParams,
        hasAttachment = false
    ): Promise<T> {
        return this.request<T>(EHttpMethod.DELETE, url, {
            params,
            headers: await this.setupHeaders(hasAttachment),
        });
    }

    // Handle HTTP requests
    private async request<T>(
        method: EHttpMethod,
        url: string,
        options: AxiosRequestConfig,
    ): Promise<T> {
        try {
            const response: AxiosResponse<T> = await this.http.request<T>({
                method,
                url,
                ...options,
            });

            return response.data;
        } catch (error: any) {
            return this.normalizeError(error);
        }
    }

    // Inject interceptors for request and response
    private injectInterceptors() {
        // Set up request interceptor
        this.http.interceptors.request.use(async (request) => {
            const token = await this.getToken();
            if (token && token.value) {
                BaseService.autorizationToken = token.value;
                request.headers.Authorization = `Bearer ${token.value}`;
            }

            return request;
        });

        // Set up response interceptor
        this.http.interceptors.response.use(
            (response) => {
                return response;
            },
            (error) => {
                // Only redirect on 401 if not already on /auth
                if (error.response?.status === 401 || error.response?.data?.message === 'Token expired') {
                    removeAccessToken();
                }
                return Promise.reject(error);
            }
        );
    }

    // Normalize errors
    private normalizeError(error: any) {
        return Promise.reject(error);
    }

    private async getToken() {
        return await getAccessToken();
    }

    public redirectByPath(path: string) {
        redirect(path);
    }
}
