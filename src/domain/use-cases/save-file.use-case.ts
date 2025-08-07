import * as fs from 'fs';

export interface SaveFileUseCase {
    execute: (options: Options) => boolean;
};

export interface Options {
    fileName?: string;
    fileContent: string;
    destinationPath?: string;
};

export class SaveFile implements SaveFileUseCase {

    constructor() {
        /*
            DI - Dependency Injection
            Storage Repository
        */
    }

    execute({
        fileName = 'table',
        fileContent, 
        destinationPath = 'outputs'
        } : Options): boolean {

        try {
            fs.mkdirSync(destinationPath, { recursive: true });
            fs.writeFileSync(`outputs/tabla-${fileName}.txt`, fileContent);

            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    }
}