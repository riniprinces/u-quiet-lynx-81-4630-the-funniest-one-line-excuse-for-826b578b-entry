/**
 * Birthday-excuse entry.
 *
 * The whole programme has one job: put a single funny line into
 * /output/entry.txt (or ./entry.txt when /output is unavailable),
 * after proving the line fits the 200-character, one-line rules.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const LIMIT = 200;
const PREFERRED = "/output/entry.txt";
const FALLBACK = path.join(process.cwd(), "entry.txt");

// A calendar that did its job, a cake addressed to the wrong human,
// and a cover-up that ate the rest of the day.
const ONE_LINER = [
  "I didn't forget: my calendar pinged, I bought a cake saying",
  "'Happy Birthday, Kevin', ate it in the car when I remembered",
  "you're my sister, and spent your birthday hiding the box.",
].join(" ");

function checkRules(text: string): number {
  const size = [...text].length;
  if (size === 0) throw new Error("nothing to submit: line is empty");
  if (size > LIMIT) throw new Error(`line is ${size} chars, limit ${LIMIT}`);
  if (/[\r\n]/.test(text)) throw new Error("line breaks are not allowed");
  return size;
}

function save(text: string): string {
  for (const destination of [PREFERRED, FALLBACK]) {
    try {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, `${text}\n`, { encoding: "utf8" });
      return destination;
    } catch {
      continue; // try the next destination
    }
  }
  throw new Error("both output destinations failed");
}

const count = checkRules(ONE_LINER);
const destination = save(ONE_LINER);
process.stdout.write(`${ONE_LINER}\n`);
process.stdout.write(`(${count} of ${LIMIT} characters, saved to ${destination})\n`);
