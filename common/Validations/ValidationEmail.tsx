import { IValidation } from "./IValidation";

export class ValidationEmail implements IValidation {

    //private pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    private pattern = /\S+@\S+\.\S+/;
    
    public validate(value:any, validation: any ): boolean {
        if(value)
        {
            const regex = new RegExp(this.pattern);
            return regex.test(value);
        }
        return true;
    }
}