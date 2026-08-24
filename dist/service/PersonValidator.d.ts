import { IValidator } from "../interface/IValidator";
import Client from "../model/Client";
import Person from "../model/Person";
export default class PersonValidator implements IValidator<Client> {
    validate(person: Person): boolean;
    private validateName;
    private validateCPF;
    private validateAge;
}
//# sourceMappingURL=PersonValidator.d.ts.map