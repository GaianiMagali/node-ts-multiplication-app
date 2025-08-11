import * as fs from 'fs';

export interface SaveFileUseCase {
    execute: (options: Options) => boolean;
};

export interface Options {
    fileName?: string;
    fileContent: string;
    fileDestination?: string;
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
        fileDestination = 'outputs'
        } : Options): boolean {

        try {
            fs.mkdirSync(fileDestination, { recursive: true });
            fs.writeFileSync(`${fileDestination}/${fileName}.txt`, fileContent);
            return true;

        } catch (error) {
            //console.error(error);  //Winston
            return false;
        }
    }
}