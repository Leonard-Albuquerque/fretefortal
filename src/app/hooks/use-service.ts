"use server";

import { ExampleService } from "../services/example.service";

const useService = () => {
    return {
        exampleService: new ExampleService(),
    };
};

export default useService;
