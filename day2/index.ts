import { data } from "./data.ts"

function getDataArr() {

	const dataArr = Array.from(data);

	const translatedDataArr: number[] = [];
	const translationMap = new Map<string, number>();
	translationMap.set("r", 1);
	translationMap.set("o", 2);
	translationMap.set("y", 3);
	translationMap.set("g", 4);
	translationMap.set("b", 5);
	translationMap.set("v", 6);

	dataArr.map((letter) => {
		const number = translationMap.get(letter);
		if (number !== undefined) translatedDataArr.push(number);
	})

	return translatedDataArr;
}

function calculateDistance(numberArr: number[]) {
	let totalDistance = 0;

	numberArr.forEach((step, index) => {
		const start = 1;
		let distance: number;

		if (index === 0) {
			distance = step - start;
		} else {
			distance = step - dataArr[index - 1];
		}

		if (distance === 0) {
			totalDistance += 6;
		} else if (distance > 0) {
			totalDistance += distance;
		} else if (distance < 0) {
			totalDistance += distance + 6;
		}
	})

	return totalDistance;
}

function rearrangePath(numberArr: number[]) {
	
	numberArr.sort((a,b) => {
		if (a === 1) return -1;
		if (b === 1) return 1;
		return b - a;
	})

	return numberArr;
}

const dataArr = getDataArr();
const totalDistance = calculateDistance(rearrangePath(dataArr));

console.log(`total distance: ${totalDistance}`);
