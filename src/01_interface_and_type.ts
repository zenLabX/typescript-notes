
/** 重點1: interface 接受型別的 merge */
interface User1 {
    name: string
}

interface User1 {
    desc: string
}

const userInfo1: User1 = {
    name: 'Lorraine Warren',
    desc: 'An expert of ghost hunting.'
}

console.log(userInfo1)

document.getElementById("name1")!.textContent = userInfo1.name;
document.getElementById("desc1")!.textContent = userInfo1.desc;

/** 重點2: type 只能宣告一個，不接受 merge */
type User2 = {
    name: string
    desc: string
}

const userInfo2: User2 = {
    name: 'Ed Warren',
    desc: 'The husband of Mrs.Warren.'
}

document.getElementById("name2")!.textContent = userInfo2.name;
document.getElementById("desc2")!.textContent = userInfo2.desc;
