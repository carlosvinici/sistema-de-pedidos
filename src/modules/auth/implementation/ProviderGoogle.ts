import type { IProviderRepo } from "../ProviderRepo.js";

export class ProviderGoogle implements IProviderRepo {
    async externalProvider(): Promise<"sucess" | Error> {
        return 'sucess'
    }
}