// Constructor function for Employee
// Design the same classes by using only Javascript prototypes
function Employee(id, name) {
    if (!id || !name) {
        throw new Error('name and id are mandatory');
    }
    this.id = id;
    this.name = name;
}

Employee.prototype.setSalary = function(salary) {
    this.salary = salary;
};

Employee.prototype.getSalary = function() {
    return this.salary;
};

Employee.prototype.getId = function() {
    return this.id;
};

Employee.prototype.getName = function() {
    return this.name;
};

// Constructor function for Manager, inheriting from Employee
function Manager(id, name) {
    Employee.call(this, id, name);
}

Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

// Additional methods for Manager
Manager.prototype.setDepartment = function(department) {
    this.department = department;
};

Manager.prototype.getDepartment = function() {
    return this.department;
};

const employee = new Employee(1, 'johndae');
const manager = new Manager(101, 'priya');
employee.setSalary(5000000);
manager.setSalary(50000000);
manager.setDepartment('manager');

console.log('Employee 1:', employee.getName(), employee.getId());
console.log('Manager:', manager.getName(), manager.getId());
console.log('Employee salary:', employee.getSalary());
console.log('Manager salary:', manager.getSalary());
console.log('Manager department:', manager.getDepartment());
