import { readFile } from "node:fs/promises";

export async function getData(path: string) {
	try {
		const fileContent = await readFile(path, { encoding: "utf8" });

		const arrayOfStrings = fileContent.trim().split("\n");

		const data = arrayOfStrings.map((row) => (row.split("")));

		return data;
	} catch (err) {
		console.error("couldn't get data");
	}
}
