import { readFile } from "node:fs/promises";

export async function getData(url: string) {
	const fileContent = await readFile(url, 'utf8');
	const lastChar = fileContent.split("").pop();

	const data = fileContent.split("\n");
	if (lastChar === "\n") {
		data.pop();
	}

	const enrichedData: string[][] = [];

	data.forEach((row) => {
		enrichedData.push(row.split(""));
	})

	return enrichedData;
}
