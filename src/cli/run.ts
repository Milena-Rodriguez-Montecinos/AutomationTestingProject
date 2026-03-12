import typings = require("commander")

typings.program
  .command("run")
  .description("run automation tests")
  .action(() => {
     console.log("running tests...")
})
