/** 重點7: 泛型及沒用泛型的情境？ */

/** 不用泛型的話，因為參數型別不同的關係，原本要宣告好幾個 function */
// function print1(data: number) {
//     console.log('data:', data)
// }

// function print2(data: string) {
//     console.log('data:', data)
// }

// function print3(data: boolean) {
//     console.log('data:', data)
// }

function print<T>(data: T) {
    console.log('data:', data)
}

//規定 print 只能帶入 number、string、物件、number[]
print<number>(123)
print<string>('oooo')
print<object>({ foo: 'bar' })
print<number[]>([1, 2, 3])

/** 在 class 使用泛型 */
class Print<T> {
    data: T;

    constructor(d: T) {
        this.data = d;
    }
}

const p = new Print<number>(123);
console.log('print number from new Print<number>', p.data);

const p1 = new Print<string>('Mrs.Warren');
console.log('print string from new Print<string>', p1.data);

const p2 = new Print<number[]>([1,2,3]);
console.log('print number[] from new Print<number[]>', p2.data);