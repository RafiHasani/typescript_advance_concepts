import {
  Company,
  Department,
  FinanceDepartement,
  ItDepartment,
  Legal,
  Marketing,
} from "./oop/department";

const itDept = new ItDepartment(70);

const financeDept = new FinanceDepartement(80, "Sam");

const finance2 = new FinanceDepartement(90, "Rafi");

itDept.assignHod("Ahmad");

itDept.displayInfo();
financeDept.displayInfo();

console.log(Company.getCompnayName());
console.log(Company.getCompanyType());

const legal = Legal.getInstance();

const legal2 = Legal.getInstance();

console.log(legal === legal2);

try {
  const m1 = Marketing.getInstance();
  const m2 = Marketing.getInstance();
  const m3 = Marketing.getInstance();
  const m4 = Marketing.getInstance();
  const m5 = Marketing.getInstance();
  //   const m6 = Marketing.getInstance();
} catch (error) {
  console.log(error);
}
