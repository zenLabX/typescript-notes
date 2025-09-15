/** 重點4: unknown 斷言 */
type Data = {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

async function getData() {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    const data = await res.json() as Data
    return data
}

const data1: Data = {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
}

type Beta = {
    name: string;
}

/** 假設 data1 是動態的，可透過 unknown 組成動態型別 */
const beta = data1 as unknown as Beta;
