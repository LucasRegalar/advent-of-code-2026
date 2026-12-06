import { getData } from "./data.ts";

function solve() {
	let count = 0;

	if (!data) {
		console.error("DATA-ERROR: no data returned;");
		return;
	}

	// todo: add a check if all the rows are same lenght?

	const rowLength = data[0]?.length;
	const columnLength = data.length;

	console.log(`rowLength: ${rowLength}`);
	console.log(`columnLength: ${columnLength}`);

	if (!rowLength) {
		console.error("DATA-ERROR: row is empty");
		return;
	}

	/*
		1..2.	        	.1...	        	..1..
		.....        		...2.	        	3....
		.....	        	3....	        	...2.
		3..4.	        	..4..	        	.4...
		.....	        	.....		        .....
		i:         0    i:         0    i:         0     
		j:         0    j:         1    j:         2     
		
		i2:        0    i2:        1    i2:        2     
		j2:        3    j2:        3    j2:        3     

		i3:        3    i3:        2    i3:        1
		j3:        0    j3:        0    j3:        0

		i4:        3    i4:        3    i4:        3
		j4:        3    j4:        2    j4:        1

		xDistance: 3    xDistance: 2    xDistance: 1     
		yDistance: 0    yDistance: 1    yDistance: 2     
	*/


	// note: we search for trees on the top left corner as starting points ("first square on the top left")
	// columLength - 1, because we cannot find a square on the last row
	for (let i = 0; i < columnLength - 1; i++) {
		// rowLength - 1, because we cannot find a suqare on the last col
		for (let j = 0; j < rowLength - 1; j++) {

			// quest: can we simplify the undefined check?
			const row = data[i];
			if (!row) return;

			// square 1
			if (row[j] !== "#") continue;

			// note: i2 and j2 are indexes for the possible match of the "second square on the top right"
			for (let i2 = i; i2 < columnLength; i2++) {
				const row2 = data[i2];
				if (!row2) return;
				const yDistance = i2 - i;

				for (let j2 = j + 1; j2 < rowLength; j2++) {
					if (row2[j2] !== "#") continue;

					const xDistance = j2 - j;
					const row3 = data[i + xDistance]; 
					const row4 = data[i + xDistance + yDistance];
					if (!row3 || !row4) continue;
					if (row3[j - yDistance] !== "#") continue;
					if (row4[j + xDistance - yDistance] !== "#") continue;

					count++;
				}

			}
		}
	}

	console.log(`count: ${count}`);
}

const data = await getData("./data.txt");

solve();
