import { StoreService } from "../services/store.service";
import { ShippingService } from "../services/shipping.service";
import { NeighborhoodService } from "../services/neighborhood.service";
import { TelemetryService } from "../services/telemetry.service";
import { CommonService } from "../services/common.service";
import { AuthService } from "../services/auth.service";
import { ExampleService } from "../services/example.service";

const useService = () => {
    return {
        authService: new AuthService(),
        storeService: new StoreService(),
        shippingService: new ShippingService(),
        neighborhoodService: new NeighborhoodService(),
        telemetryService: new TelemetryService(),
        commonService: new CommonService(),
        exampleService: new ExampleService(),
    };
};

export default useService;
