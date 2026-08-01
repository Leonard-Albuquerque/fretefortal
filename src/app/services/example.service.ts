import BaseService from "./base.service";

export class ExampleService extends BaseService {
    constructor() {
        super();
    }

    async getExampleData(): Promise<{ status: string; message: string }> {
        return await this.get<{ status: string; message: string }>("example");
    }

    async createExampleData<T>(payload: T): Promise<any> {
        return await this.post("example", payload);
    }
}
