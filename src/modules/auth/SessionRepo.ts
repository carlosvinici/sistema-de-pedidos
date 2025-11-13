
export interface ISessionRepository {
    create(): Promise<string>
    refresh(): Promise<string>
    valited(p:{token:string}): Promise<'valid'|Error>
}