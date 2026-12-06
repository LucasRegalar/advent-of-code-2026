import { ids } from './data.ts'

const result = new Map<number, number>();

ids.map((id: number) => {
	result.set(id, (result.get(id) || 0) + 1);
})

const resultArr = [...result].sort((a, b) => (b[1] - a[1]));

console.log(JSON.stringify(resultArr));
console.log("\n");
console.log("Multiplying the three biggest ints:\n")
console.log(resultArr[0][0] * resultArr[1][0] * resultArr[2][0]);

console.log("Multiplying the three lowest ints:\n")
console.log(resultArr[resultArr.length - 1][0] * resultArr[resultArr.length - 2][0] * resultArr[resultArr.length - 3][0]);
