"use server";

import useService from "../hooks/use-service";
import { saveTokenAuth, removeAccessToken } from "../utils/auth";
import { IAuthPayload, IAuthRegisterPayload, IAuthResponse, IAuthMeResponse } from "@/app/types";

const { authService } = useService();

function extractToken(obj: any): string | null {
  if (!obj || typeof obj !== 'object') return null;
  if (typeof obj.access_token === 'string' && obj.access_token) return obj.access_token;
  if (typeof obj.accessToken === 'string' && obj.accessToken) return obj.accessToken;
  if (typeof obj.token === 'string' && obj.token) return obj.token;
  if (typeof obj.jwt === 'string' && obj.jwt) return obj.jwt;

  if (obj.data) {
    const nested = extractToken(obj.data);
    if (nested) return nested;
  }
  if (obj.result) {
    const nested = extractToken(obj.result);
    if (nested) return nested;
  }
  return null;
}

export async function authLoginAction(payload: IAuthPayload): Promise<IAuthResponse> {
  try {
    const res = await authService.authLogin(payload);
    const token = extractToken(res);

    if (token) {
      await saveTokenAuth(token);
    } else {
      console.warn("authLoginAction: Could not extract access token from response payload:", res);
    }

    return { ok: true, data: { access_token: token || '', raw: res } as any };
  } catch (error: any) {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Ocorreu um erro ao autenticar. Verifique suas credenciais e tente novamente.";

    return { ok: false, message, status };
  }
}

export async function authRegisterAction(payload: IAuthRegisterPayload): Promise<IAuthResponse> {
  try {
    const res = await authService.authRegister(payload);
    const token = extractToken(res);

    if (token) {
      await saveTokenAuth(token);
    } else {
      console.warn("authRegisterAction: Could not extract access token from response payload:", res);
    }

    return { ok: true, data: { access_token: token || '', raw: res } as any };
  } catch (error: any) {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Ocorreu um erro ao criar a conta. Tente novamente com outro e-mail.";

    return { ok: false, message, status };
  }
}

export async function getMeAction(): Promise<IAuthMeResponse | null> {
  try {
    return await authService.getMe();
  } catch (error: any) {
    console.error("Error in getMeAction:", error);
    return null;
  }
}

export async function logoutAction(): Promise<{ success: boolean }> {
  try {
    await removeAccessToken();
    return { success: true };
  } catch (error) {
    console.error("Error in logoutAction:", error);
    return { success: false };
  }
}
