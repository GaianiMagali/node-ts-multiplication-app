import { CreateTableUseCase } from '../domain/use-cases/create-table.use-case';
import { SaveFile } from '../domain/use-cases/save-file.use-case';
import { ServerApp } from './server-app';


describe('server-app', () => {

    it('should create ServerApp instance', () => {
       
        const serverApp = new ServerApp();
        expect(serverApp).toBeInstanceOf(ServerApp);

        expect(typeof ServerApp.run).toBe('function');
    });

    it('should run ServerApp with options', () => {      
        
        const logSpy = jest.spyOn(console, 'log');
        // El prototype es quien tiene el prototipo o el ADN de la clase
        //Prototype es quien tiene los métodos de la clase
        const createTableSpy = jest.spyOn(CreateTableUseCase.prototype, 'execute');
        const saveFileSpy = jest.spyOn(SaveFile.prototype, 'execute');

        const options = {
            base: 2,
            limit: 10,
            showTable: false,
            fileName: 'test-name',
            fileDestination: 'test-destination'
        };

        ServerApp.run(options);

        expect(logSpy).toHaveBeenCalledTimes(2);
        expect(logSpy).toHaveBeenCalledWith('ServerApp is running...');
        expect(logSpy).toHaveBeenLastCalledWith('File created successfully!');

        expect(createTableSpy).toHaveBeenCalledTimes(1);
        expect(createTableSpy).toHaveBeenCalledWith({ "base": 2, "limit": 10 });

        expect(saveFileSpy).toHaveBeenCalledTimes(1);
        expect(saveFileSpy).toHaveBeenCalledWith({
            fileContent: expect.any(String), // Probamos que sea un string
            fileDestination: 'test-destination',
            fileName: 'test-name'
        });
    });

    it('should run with custom values mocked', () => {
        const logMock = jest.fn();
        const logErrorMock = jest.fn();
        const createMock = jest.fn().mockReturnValue('1 x 2 = 2');
        const saveFileMock = jest.fn().mockReturnValue(true);

        console.log = logMock;
        console.error = logErrorMock;
        CreateTableUseCase.prototype.execute = createMock;
        SaveFile.prototype.execute = saveFileMock;

        const options = {
            base: 2,
            limit: 10,
            showTable: false,
            fileName: 'test-name',
            fileDestination: 'test-destination'
        };

        ServerApp.run(options);

        expect(logMock).toHaveBeenCalledWith('ServerApp is running...');
        expect(logMock).toHaveBeenCalledWith("File created successfully!");
        expect(createMock).toHaveBeenCalledWith({ "base": options.base, "limit": options.limit });
        expect(saveFileMock).toHaveBeenCalledWith({
            fileContent: '1 x 2 = 2',
            fileName: options.fileName,
            fileDestination: options.fileDestination
        });
        expect(logMock).toHaveBeenCalledWith('File created successfully!');
        expect(logErrorMock).not.toHaveBeenCalled();

    });
});