const typeConsole = (type = "log") => {
  const message = `Đây là type: ${type}`;
  
  if (type === "warn") {
    console.warn(message);
  } else if (type === "error") {
    console.error(message);
  } else {
    console.log(message);
  }
};
typeConsole("log");   // log: Đây là type: log
typeConsole("warn");  // warn:  Đây là type: warn
typeConsole("error"); // error:  Đây là type: error
typeConsole();        // log: Đây là type: log