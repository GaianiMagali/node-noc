
interface CheckServiceUseCase {
    execute(url: string): Promise<boolean>;
};

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;


export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {};

    public async execute(url: string): Promise<boolean> {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Error fetching URL: ${response.status} ${response.statusText}`);
            }

            this.successCallback();
            return true;
        } catch (error) {
            console.error('Error checking URL:', error);
            this.errorCallback(`Error checking URL: ${error}`);
            return false;
        }
    }
}   