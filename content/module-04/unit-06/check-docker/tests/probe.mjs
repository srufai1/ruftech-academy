import {execFileSync} from "node:child_process";
import {existsSync} from "node:fs";
import {resolve} from "node:path";
export function sql(service,statement){
  const compose=resolve("labs/replica/docker-compose.yml");
  if(!existsSync(compose)) throw new Error("The practice Compose file is missing");
  return execFileSync("docker",["compose","-f",compose,"exec","-T",service,
    "psql","-U","postgres","-v","ON_ERROR_STOP=1","-tAqc",statement],
    {encoding:"utf8",timeout:4000,stdio:["ignore","pipe","pipe"]}).trim();
}
