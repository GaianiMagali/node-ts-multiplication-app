
const runCommand = async (argv: string[]) => {
    process.argv = [...process.argv, ...argv];

    const { yarg } = await import('./args.plugin');

    return yarg;
}

describe('args.plugin yargs config', () => {
    const originalArgv = process.argv;

    beforeEach(() => {
        process.argv = originalArgv;
        jest.resetModules();
    });

    it('should return default values', async () => {

        const argv = await runCommand(['-b', '8', '-l', '20', '-s', '-n', 'custom-name', '-d', 'custom-dir']);

        expect(argv).toEqual(expect.objectContaining({
            b: 8,
            l: 20,
            s: true,
            n: 'custom-name',
            d: 'custom-dir'
        }));
    });


    it('should return configuration with custom values', async () => {

        const argv = await runCommand(['-b', '2', '-l', '10', '-s', 'false', '-n', 'custom-name', '-d', 'custom-dir']);

        expect(argv).toEqual(expect.objectContaining({
            b: 2,
            l: 10,
            s: false,
            n: 'custom-name',
            d: 'custom-dir'
        }));
    });
});