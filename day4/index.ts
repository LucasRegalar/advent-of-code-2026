import { getData } from "./data.ts";

function getVariety(letterArr: string[]) {
	let chars: string[] = [];
	letterArr.forEach((letter) => {
		if (!chars.includes(letter)) {
			chars.push(letter);
		}
	})
	return chars.length - 1;
}

function solvesRow(row: string[], inputLength: number) {

	for (let positionInModulo = 1; positionInModulo <= inputLength; positionInModulo++) {
		if (!solvesMultiple(row, positionInModulo, inputLength)) {
			return false;
		}
	}

	return true;
}

function solvesMultiple(row: string[], startingIndex: number, inputLength: number) {

	let found = ["?"];

	for (let multiplier = 0; ; multiplier++) {

		const index = startingIndex - 1 + (multiplier * inputLength);

		const candidate = row[index];
		if (candidate && !found.includes(candidate)) {
			found.push(candidate);
		}

		if (found.length > 2) {
			return false
		};

		if (index + 1 >= row.length) {

			return true;
		}
	}
}

function solve(data: string[][]) {
	let count = 0;

	data.forEach((row) => {
		console.log(`row: ${row}`);
		const letterVariety = getVariety(row);

		// row with only ??? still needs one input
		if (letterVariety === 0) {
			console.log("WHAT?");
			count++;
			return;
		}

		for (let i = letterVariety; i < row.length; i++) {

			if (solvesRow(row, i)) {
				count += i;
				break;
			}

			if (i + 1 === row.length) {
				count += row.length;
				break;
			}

		}
	})

	return count;
}

const data = await getData('./data.txt');
// const count1 = solve(data);
// console.log(`total count1 is: ${count1}`);

let data2 = "";
data.forEach((row) => {
	data2 = data2 + row.join('');
})
const count2 = solve([data2.split("")]);
console.log(`total count2 is: ${count2}`);




