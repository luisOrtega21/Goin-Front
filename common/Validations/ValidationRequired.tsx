import { IValidation } from "./IValidation";

export class ValidationRequired implements IValidation {
    public validate(value:any, validation: any ): boolean {
        if(!value)
        {
            return false;
        }
        else
        {
            return true;
        }
    }
}