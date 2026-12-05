export abstract class Department {
  protected _name: string;
  protected _count: number;
  constructor(departmentName: string, deptCount: number) {
    this._name = departmentName;
    this._count = deptCount;
    console.log("Crateing depatment", departmentName);
  }

  get name() {
    return this._name;
  }

  set name(deptname: string) {
    this._name = deptname;
  }

  get count() {
    return this._count;
  }

  set count(countValue: number) {
    this._count = countValue;
  }

  abstract displayInfo(): void;
}

export class ItDepartment extends Department {
  private _hod: string;
  constructor(deptCount: number) {
    super("IT", deptCount);
    this._hod = "";
  }

  assignHod(hodName: string) {
    this._hod = hodName;
  }

  displayInfo() {
    console.log(
      `This is ${this._name} count is ${this._count} has people and is headed by ${this._hod}`,
    );
  }
}
export class FinanceDepartement extends Department {
  private _chairperson: string;
  constructor(deptCount: number, chairPersonName: string) {
    super("Finance", deptCount);
    this._chairperson = chairPersonName;
  }

  displayInfo() {
    console.log(
      `This is ${this._name} count is ${this._count} has people and is chaired by ${this._chairperson}`,
    );
  }
}

export class Company {
  private static companyName = "Code with RocketTech";
  private static type: string = "LLC";

  private constructor() {}

  static getCompnayName() {
    return this.companyName;
  }

  static getCompanyType() {
    return this.type;
  }
}

export class Legal {
  static instanceObject: Legal;

  private constructor() {}

  public static getInstance() {
    return this.instanceObject === undefined
      ? (this.instanceObject = new Legal())
      : this.instanceObject;
  }
}

export class Marketing {
  static instanceObject: Marketing;
  private static maxInstanceObject = 5;
  private static instanceCount = 0;
  private constructor() {}

  public static getInstance() {
    this.instanceCount++;
    if (this.instanceCount <= this.maxInstanceObject) {
      return new Marketing();
    } else {
      throw new Error(
        `You cannot create more instance than  ${this.instanceCount}`,
      );
    }
  }
}
