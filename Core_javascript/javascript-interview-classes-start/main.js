// Design a class for employee which takes id and name in during construction of object and has a salary property
// Design a class for manager which is employee and can have department property

class Employee{
    constructor(id,name){
        if(!id || ! name){
            throw new Error('name and id are manadatory');
        }
       this.id=id;
       this.name=name;
       
    }

    setSalary(salary){
        this.salary=salary;
    }

    getsalary(){
        return this.salary;
    }
    
}

class Manager extends Employee{
    constructor(id,name){
        
        super(id,name);
    }
    setdepartment(name){
     this.department=name;
    }
    getdepartment(){
        return this.department;
    }
        
    }


const employee=new Employee(1,'johndae');
const manager=new Manager(101,'priya');
employee.setSalary(5000000);
manager.setSalary(50000000);
manager.setdepartment('manager')
console.log('employee1 is',employee);
console.log('Manager is',manager);
console.log('Employee salary:', employee.getsalary()); // Corrected the method call
console.log('Manager salary:', manager.getsalary());