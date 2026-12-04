/**
 * inference
 * annotation
 * any
 */



/**
 * arrays
 */
// let items: Array<string | number> = [1, "two", 3, "four"];

// items.push(44)
// items.push("fifty-five")

/**
 * tuples
 */
// let location: [number, number] = [40.7128, -74.0060];

// let user: [string, number] = ["Alice", 30]


/**
 * empty array
 */
// let b: readonly string[] = ["apple", "orange", "banana"];

// let embedding: number[]


/**
 * Object types
 */

// let user: {
//     name?: string,
//     email: string,
//     age?: number
// };


// user = {
//     name: "Alice",
//     email: "alice@example.com",
//     age: 30,
// }

// if (user.email)
// console.log(user.email.toUpperCase())

// if (user.age)
//     console.log(user.age + 25)



/**
 * Type aliases
 */

// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number
// }

// type Product = {
//     readonly _id: string,
//     name: string,
//     description: string,
//     price: number
// }



// let user: User

// user = {
//     _id: "123",
//     name: "Alice",
//     email: "alice@example.com",
//     age: 30,
// }

// let product: Product

// product = {
//     _id: "456",
//     name: "Laptop",
//     description: "A high-performance laptop",
//     price: 1200
// }


/**
 * functions
 */

// type SUM = (a: number, b: number) => number

// const sum: SUM = (a, b) => { return a + b }


// sum(4, "45")

// function sum(a: number, b: number): number {
//     return a + b
// }


// type User = {
//     _id: string,
//     name: string,
//     email: string,
// }


// function greet(user: User): never {
//     // console.log(`Hello, ${user.name}!`)
//     throw new Error(`Hello, ${user.name}!`)
// }


// greet({
//     _id: "123",
//     name: "Alice",
//     email: "alice@example.com"
// })

/**
 * function optional parameters
 */

// function greetUser(name: string, age?: number): void {
//     console.log(`Hello, ${name}!`)
//     if (age !== undefined) {
//         if (age > 18) {
//             console.log(`You are an adult.`)
//         } else {
//             console.log(`You are not an adult.`)
//         }
//     }
// }

// greetUser("Alice");

/**
 * function default parameters
 */
// function greetUserWithDefault(name: string, age = 18): void {
//     console.log(`Hello, ${name}!, your age is ${age}`)
// }

// greetUserWithDefault("Alice", 20);


/**
 * function rest parameters
 */

// function sumAll(...numbers: number[]): number {
//     return numbers.reduce((acc, curr) => acc + curr, 0)
// }


// console.log(sumAll(2, 4))


/**
 * Union types
 */

// type Passcode = string | number

// function logPasscode(passcode: Passcode) {
//     if (typeof passcode == "string")
//         console.log(passcode.toUpperCase())
//     else
//         console.log(passcode)
// }

/**
 * Union of literal types
 */
// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | 23

// let method: HttpMethod

// method = 'GET'
// method = "POST"
// method = "PUT"
// method = "DELETE"


// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number
// }


// type FetchData =
//     { status: 200, user: User } |
//     { status: 401, error: string }


// function getUserData(): FetchData {
//     return {
//         status: 401,
//         error: "Unauthorized"
//     }
// }


/**
 * Narrowing
 */

// type Admin = {
//     name: string,
//     deleteAll: () => void
// }

// type TeamLead = {
//     name: string,
//     manageTeam: () => void
// }

// type RegularUser = {
//     name: string,
// }

// function performAction(user: Admin | TeamLead | RegularUser): void {
//     if ("deleteAll" in user) {
//         user.deleteAll()
//     } else if ("manageTeam" in user) {
//         user.manageTeam()
//     }else {
//         console.log(`Hello, ${user.name}!`)
//     }
// }


// class Admin {
//     name: string
//     deleteAll(): void {
//         console.log(`${this.name} deleted all.`)
//     }

//     constructor(name: string) {
//         this.name = name
//     }
// }

// class Manager {
//     name: string
//     manageTeam(): void {
//         console.log(`${this.name} is managing the team.`)
//     }

//     constructor(name: string) {
//         this.name = name
//     }
// }

// class Employee {
//     name: string

//     constructor(name: string) {
//         this.name = name
//     }
// }

// function greetUser(user: Admin | Manager | Employee): void {

//     if(user instanceof Admin){
//         console.log(`Hello, Admin!`)
//     }

//     if(user instanceof Manager){
//         console.log(`Hello, Manager!`)
//     }

//     if(user instanceof Employee){
//         console.log(`Hello, Employee!`)
//     }
// }

// const user = new Manager("Alice")

// greetUser(user)



// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number,
//     address?: {
//         state: string
//     }
// }


// function greet(user?: User) {
//     console.log(user?.age ?? "hello")
// }

// greet({
//     _id: "1",
//     name: "Alice",
//     email: "alice@example.com",
//     age: 0
// })







// interface User {
//     readonly _id: string,
//     name: string,
//     email: string,
//     hashedPassword: string
// }


// interface Admin extends User {
//     role: "admin",
//     permissions: string[],
//     name: number
// }

// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     hashedPassword: string
// }

// type Admin = User & {
//     role: "admin",
//     permissions: string[],
//     name: number
// }

// let user: Admin


// user.name = "abc"





// const user = {
//     _id: "1",
//     name: "Alice",
//     role: "employee"
// } satisfies User

// const admin = {
//     _id: "2",
//     name: "Bob",
//     role: "admin"
// } satisfies User


// function fetchResponse() {
//     return JSON.parse('{"status": "ok"}') as { status: string }
// }


// const data = fetchResponse()



/**
 * keyof
 */

// interface User {
//     readonly _id: string,
//     name: string,
//     role: "admin" | "manager" | "employee"
// }

// type Keys = keyof User // "_id" | "name" | "role"

// let key: Keys


/**
 * typeof
 */

// let user = {
//     _id: "1",
//     name: "Alice",
//     role: "employee"
// }

// type User = typeof user



/**
 * const
 */

// let userNames = ["Alice", "Bob", "Charlie"] as const

// userNames.pop()


/**
 * Enum
 */

// enum Role {
//     Admin = "admin",
//     Manager = "manager",
//     Employee = "employee"
// }


// let user = {
//     _id: "1",
//     name: "Alice",
//     role: Role.Manager
// }


/**
 * Generics
 */


// function getFirstElement<T>(arr: T[]): T | undefined {
//     return arr[0]
// }

// let first = getFirstElement(["a", "b", "c", 1])


// if (typeof first === "string")
//     first?.toUpperCase()



// interface User {
//     readonly _id: string,
//     name: string,
//     role: "admin" | "manager" | "employee"
// }

// function getUserData(id: string): Promise<User> {
//     return Promise.resolve({
//         _id: id,
//         name: "Alice",
//         role: "employee"
//     })
// }

// type UserType = Awaited<ReturnType<typeof getUserData>>


/**
 * user = { _id,email,hashedPassword,name,createdAt, updatedAt }
 * 
 * req.body = { email, password, name }
 * 
 * response = { id,name,email }
 */


/**
 * Utility types 
 */


/**
 * DTO
 */
// interface User {
//     readonly _id: string,
//     email: string,
//     hashedPassword: string,
//     name?: string,
//     createdAt: Date,
//     updatedAt: Date
// }

// type UserRequestBody = Pick<User, "email" | "name" | "_id">

// type UserResponse = Omit<User, "hashedPassword" | "createdAt" | "updatedAt" | "_id" | "dob">

// type updateUser = Partial<User>

// type ReadOnlyUser = Readonly<User>

// type RequiredUser = Required<User>

// const user: RequiredUser = {
//     _id: "1",
//     email: "alice@example.com",
//     hashedPassword: "hashedpassword",
//     name: "Alice",
//     createdAt: new Date(),
//     updatedAt: new Date()
// }

// const userCache: Record<string, User> = {
//     "user_1": {
//         _id: "1",
//         email: "alice@example.com",
//         hashedPassword: "hashedpassword",
//         name: "Alice",
//         createdAt: new Date(),
//         updatedAt: new Date()
//     }
// }


// type Username = string | null | undefined | number | { firstName: string, lastName: string }

// type DefiniteUsername = NonNullable<Username>


export interface User {
    email: string,
    name: string,
    getName(): string | undefined
}



class UserClass implements User {
    readonly email: string
    name: string
    private readonly role: "admin" | "manager" | "employee"

    getName(): string | undefined {
        console.log(this.role)
        return this.name
    }

    constructor(email: string, name: string, role: "admin" | "manager" | "employee") {
        this.email = email
        this.name = name
        this.role = role
    }
}

const user = new UserClass("alice@example.com", "Alice", "admin")



