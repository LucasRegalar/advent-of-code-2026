import { ids } from './data.ts';

const result: { [key: number]: number } = {};

ids.map((id) => {
	if (id in result) {
		result[id]++;
	} else {
		result[id] = 1;
	}
})

const sortable: [string, number][] = [];
for (const id in result) {
	sortable.push([id, result[id]]);
}

sortable.sort((a, b) => (b[1] - a[1]));

console.log(JSON.stringify(result));

console.log("\n");

console.log(JSON.stringify(sortable));

