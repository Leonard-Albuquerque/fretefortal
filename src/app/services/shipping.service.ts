import BaseService from "./base.service";
import {
    ILookupCepPayload,
    ILookupAddressPayload,
    ILookupCoordsPayload,
    ILookupSelectedAddressPayload,
    ILookupResultResponse,
    IAddressSuggestionItem,
} from "@/app/types";

export class ShippingService extends BaseService {
    constructor() {
        super();
    }

    async lookupCep(payload: ILookupCepPayload): Promise<ILookupResultResponse> {
        return await this.post<ILookupResultResponse, ILookupCepPayload>("v1/shipping/lookup-cep", payload);
    }

    async lookupAddress(payload: ILookupAddressPayload): Promise<ILookupResultResponse> {
        return await this.post<ILookupResultResponse, ILookupAddressPayload>("v1/shipping/lookup-address", payload);
    }

    async lookupCoords(payload: ILookupCoordsPayload): Promise<ILookupResultResponse> {
        return await this.post<ILookupResultResponse, ILookupCoordsPayload>("v1/shipping/lookup-coords", payload);
    }

    async lookupSelectedAddress(payload: ILookupSelectedAddressPayload): Promise<ILookupResultResponse> {
        return await this.post<ILookupResultResponse, ILookupSelectedAddressPayload>("v1/shipping/lookup-selected-address", payload);
    }

    async getAddressSuggestions(query: string): Promise<IAddressSuggestionItem[]> {
        return await this.get<IAddressSuggestionItem[]>("v1/shipping/address-suggestions", { q: query });
    }
}
