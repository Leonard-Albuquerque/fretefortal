"use server";

import useService from "../hooks/use-service";

const { exampleService } = useService();

export type ActionResult<T = any> =
    | { ok: true; data: T }
    | { ok: false; message: string; status?: number };

export async function fetchExampleAction(): Promise<ActionResult> {
    try {
        const data = await exampleService.getExampleData();
        return { ok: true, data };
    } catch (error: any) {
        const status = error?.response?.status;
        const message =
            error?.response?.data?.message ||
            "Ocorreu um erro ao buscar os dados.";
        return { ok: false, message, status };
    }
}

export async function createExampleAction(payload: Record<string, any>): Promise<ActionResult> {
    try {
        const data = await exampleService.createExampleData(payload);
        return { ok: true, data };
    } catch (error: any) {
        const status = error?.response?.status;
        const message =
            error?.response?.data?.message ||
            "Ocorreu um erro ao criar o registro.";
        return { ok: false, message, status };
    }
}
