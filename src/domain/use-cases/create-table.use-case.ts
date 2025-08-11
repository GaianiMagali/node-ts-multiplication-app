
export interface ICreateTableUseCase {
    execute: (options: CreateTableOptions) => string;
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
}

export class CreateTableUseCase implements ICreateTableUseCase {

    constructor(){
        /*
            DI - Dependency Injection
        */
    }

    execute({ base, limit=10 }: CreateTableOptions): string {
        let outputMessage = '';
        for (let i = 1; i <= limit; i++) {
            outputMessage += `${base} x ${i} = ${base * i}`;

            if(i < limit) outputMessage += '\n';
        }
        return outputMessage;
    }
};