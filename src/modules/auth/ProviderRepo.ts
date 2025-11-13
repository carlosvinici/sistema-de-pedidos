import type { TUser } from "./UserDtos.js";

export interface IProviderRepo {
    externalProvider(p:TUser): Promise<'sucess'|Error>
}