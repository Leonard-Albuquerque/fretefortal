"use client";

import { useState } from "react";
import { fetchExampleAction, createExampleAction, ActionResult } from "@/app/actions/example-action";

export default function BaseServiceDemo() {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<ActionResult | null>(null);

    const handleFetch = async () => {
        setLoading(true);
        const result = await fetchExampleAction();
        setResponse(result);
        setLoading(false);
    };

    const handleCreate = async () => {
        setLoading(true);
        const result = await createExampleAction({ title: "Novo Item Exemplo" });
        setResponse(result);
        setLoading(false);
    };

    return (
        <div className="p-4 border rounded-lg max-w-md my-4 shadow-sm bg-white dark:bg-zinc-900">
            <h3 className="text-lg font-bold mb-2">Demonstração da Base Service</h3>
            <p className="text-sm text-gray-500 mb-4">
                Exemplo de invocação da camada de Actions que consome Services estendendo a BaseService.
            </p>
            <div className="flex gap-2 mb-4">
                <button
                    onClick={handleFetch}
                    disabled={loading}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Carregando..." : "Buscar Exemplo (GET)"}
                </button>
                <button
                    onClick={handleCreate}
                    disabled={loading}
                    className="px-3 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50"
                >
                    {loading ? "Carregando..." : "Criar Exemplo (POST)"}
                </button>
            </div>
            {response && (
                <div className="mt-2 p-2 bg-gray-100 dark:bg-zinc-800 rounded text-xs">
                    <pre>{JSON.stringify(response, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}
