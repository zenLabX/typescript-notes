/** 重點5: class members:
 * public 公開
 * private 私有 (繼承時也無法訪問到)
 * protected 受保護 (只有在繼承時才能訪問到)
 */
class LiveRoom {
    roomName: string; //預設若沒有寫就是 public
    private id: string; //私有類型
    protected name: string; //受保護的類型

    // 建構子：初始化屬性
    constructor(roomName1: string, id1: string, name1: string) {
        this.roomName = roomName1;
        this.id = id1;
        this.name = name1;
    }

    getRoomInfo() {
        return this.roomName
    }
}

/** 繼承 LiveRoom */
class CarLiveRoom extends LiveRoom {
    constructor(roomName1: string, id1: string, name1: string) {
        super(roomName1, id1, name1)
    }

    // 繼承是無法拿到 private 屬性
    // getPrivateIdFromLiveRoom() {
    //     return this.id
    // }

    // 繼承可以拿到 protected 屬性
    getProtectedNameFromLiveRoom() {
        return this.name
    }
}

const room = new LiveRoom('聖獸伺服器', '001', 'karen1');
const carLiveRoom = new CarLiveRoom('直擊高速公路新手上路', '002', 'karen2')
console.log(room.getRoomInfo());
console.log('CarLiveRoom 有繼承 LiveRoom 的屬性', carLiveRoom)
// console.log('CarLiveRoom 無法直接讀取 name (protected)', carLiveRoom.name)
console.log('CarLiveRoom 可在 class 內讀取 name (protected)', carLiveRoom.getProtectedNameFromLiveRoom())

class LiveRoom2 {
    // # 宣告私有變數
    #name
    constructor(name: string) {
        this.#name = name
    }

    getName() {
        return this.#name
    }
}

const liveRoom2 = new LiveRoom2('LiveRoom2');
console.log('將看不到#的屬性', liveRoom2);

interface CarProps {
    name: string;
    age: number;
    consoleSomething: () => void;
}

/** 重點6: interface 用於 class 的 implements */
class Car implements CarProps {
    name: string;
    age: number;
    consoleSomething: () => void;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
        this.consoleSomething = () => { console.log('console and not return anything.') }
    }
}

const car = new Car('福特', 8)
console.log(car);
car.consoleSomething()