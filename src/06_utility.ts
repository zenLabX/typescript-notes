/**
 * TypeScript Doc: https://www.typescriptlang.org/docs/handbook/utility-types.html
 */

//Record
type CatName = "miffy" | "boris" | "mordred";

interface CatInfo {
    age: number;
    breed: string;
}

const cats: Record<CatName, CatInfo> = {
    miffy: { age: 10, breed: "Persian" },
    boris: { age: 5, breed: "Maine Coon" },
    mordred: { age: 16, breed: "British Shorthair" },
};

console.log('boris', cats.boris)


//Pick: 在既有 interface 底下建立新的 type
interface Todo {
    title: string;
    description: string;
    completed: boolean;
}

type TodoPreview = Pick<Todo, "title" | "completed">;

const todo: TodoPreview = {
    title: "Clean room",
    completed: false,
};

//Omit 在既有 interface 省略屬性，建立新的 type
