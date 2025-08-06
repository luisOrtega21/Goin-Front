import {Validations} from "../validationTypes"
import { ValidationEmail } from "./ValidationEmail";
import { ValidationMobileNumber } from "./ValidationMobileNumber";
import { ValidationRequired } from "./ValidationRequired";

export default class ValidationCreator {
    public static validate(value: any, validation: any): boolean {
        let isValid = false;
        let validationObject;
        switch (validation["type"]) {
            case Validations.Required:
                validationObject = new ValidationRequired();
                return validationObject.validate(value, validation);
                break;
            
            case Validations.MobileNumber:
                validationObject = new ValidationMobileNumber();
                return validationObject.validate(value, validation);
                break;
            
            case Validations.Email:
                validationObject = new ValidationEmail();
                return validationObject.validate(value, validation);
                break;
            default:
                return isValid;
                break;
        }
    }
}