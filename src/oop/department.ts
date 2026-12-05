export class Department {
  private _name: string;
  private _count: number;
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
    console.log("department name set to : ", deptname);
  }

  get count() {
    return this._count;
  }

  set count(countValue: number) {
    this._count = countValue;
  }

  displayInfo() {
    console.log(`This is ${this._name} count is ${this._count}`);
  }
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
      `This is ${this._name} count is ${this._count} has people and is headed by hod ${this._hod}`,
    );
  }
}
