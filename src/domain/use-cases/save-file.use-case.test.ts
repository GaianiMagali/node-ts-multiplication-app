import fs from 'fs';
import { SaveFile } from './save-file.use-case';


describe('SaveFile UseCase', () => {

    const customOptions = {
        fileName: 'custom-file',
        fileContent: 'custom content',
        fileDestination: 'outputs/custom-file.txt'
    };

    const customFilenPath = `${customOptions.fileDestination}/${customOptions.fileName}.txt`;

    beforeEach(() => {
        jest.resetAllMocks();
        jest.restoreAllMocks();
    });

    afterEach(() => {
        const outputFolderExists = fs.existsSync('outputs');
        // Clean up the created files after tests
        if (outputFolderExists) fs.rmSync('outputs', { recursive: true, force: true });

        const customOutputFolderExists = fs.existsSync(customOptions.fileDestination);
        if (customOutputFolderExists) fs.rmSync(customOptions.fileDestination, { recursive: true, force: true });
    });
    

    it('should save file with default values', () => {

        const saveFile = new SaveFile();
        const fileContent = 'test content';
        const fileDestination = 'outputs/table.txt';

        const result = saveFile.execute({ fileContent });
        const fileExist = fs.existsSync(fileDestination);
        const savedFileContent = fs.readFileSync(fileDestination, { encoding: 'utf8'});

        expect(result).toBe(true);
        expect(fileExist).toBe(true);
        expect(savedFileContent).toBe(fileContent);
    });

    it('should save file with custom values', () => {

        const saveFile = new SaveFile();
       
        const result = saveFile.execute(customOptions);
        const fileExist = fs.existsSync(customFilenPath);
        const fileContent = fs.readFileSync(customFilenPath, { encoding: 'utf8'});

        expect(result).toBe(true);
        expect(fileExist).toBe(true);
        expect(fileContent).toBe(customOptions.fileContent);
    });

    it('should return false if directory could not be created', () => {

        const saveFile = new SaveFile();

       const mkdirSync = jest.spyOn(fs, 'mkdirSync').mockImplementationOnce(() => {
            throw new Error('Directory creation failed');
        });

        const result = saveFile.execute(customOptions);
        expect(result).toBe(false);

        mkdirSync.mockRestore();
    });

    it('should return false if file could not be created', () => {

        const saveFile = new SaveFile();
        const writeFileSync = jest.spyOn(fs, 'writeFileSync').mockImplementationOnce(() => {
            throw new Error('File creation failed');
        });

        const result = saveFile.execute({ fileContent: 'test content' });
        expect(result).toBe(false);

        writeFileSync.mockRestore();
    });

});