export interface ILoginRepo {
    withPassword(p:{email:string, password:string}): Promise<'sucess'|Error>
    withCertificate?(): Promise<'token'> // this an example of new features
    withKey?(): Promise<'token'> // this an example of new features
}