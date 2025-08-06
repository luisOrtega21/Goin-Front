import { IValidation } from "./IValidation";

export class ValidationMobileNumber implements IValidation {

    private pattern = /^3(\d{9})$/;

    public validate(value:any, validation: any ): boolean {
        if(value)
        {
            const regex = new RegExp(this.pattern);
            return regex.test(value);
        }
        return true;
    }
}