let DATA = "secret information";

class User {
    constructor(name,email){
        this.name = name;
        this.email = email;
    }

    viewData(){
        console.log("data=",DATA);
    }
}

class  Admin extends User {
    constructor(name,email){
        super(name,email);
    }
    ediData(){
        DATA = "SOME NEW VALUE";
    }

}
 let student1 = new User("kj","abc@gmail.com");
 let student2 = new User("pj","xzc@gmail.com");

 let admin1 = new Admin("admin","admin@cillege.com");