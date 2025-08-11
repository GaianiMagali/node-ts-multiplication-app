import { ServerApp } from './presentation/server-app';


describe('App', () => {
    it('should call Server.run with values', async() => {

        const serverRunMock = jest.fn();
        ServerApp.run = serverRunMock;
        process.argv = [
            'node',
            'app.js',
            '--b=5',
            '--l=10',
            '--s=true',
            '--n=table.txt',
            '--d=./tables'
        ];

        await import('./app');

        expect(serverRunMock).toHaveBeenCalledWith({
            base: 5,
            limit: 10,
            showTable: true,
            fileName: 'table.txt',
            fileDestination: './tables'
        });
    });
});