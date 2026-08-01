import BaseService from "./base.service";
import { ILineOfBusiness, IBaseNeighborhood } from "@/app/types";

export class CommonService extends BaseService {
    constructor() {
        super();
    }

    async getLinesOfBusiness(): Promise<ILineOfBusiness[]> {
        return await this.get<ILineOfBusiness[]>("v1/lines-of-business");
    }

    async getBaseNeighborhoodByName(name: string): Promise<IBaseNeighborhood> {
        return await this.get<IBaseNeighborhood>(`v1/base-neighborhoods/by-name/${encodeURIComponent(name)}`);
    }
}
