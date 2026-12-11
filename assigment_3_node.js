//Part:1
/*
1)What is the Node.js Event Loop?
res:the event loop is a process that handles the asynchronous callbacks without stopping the main thread
and it's useful for manage and organize.

2)What is Libuv and What Role Does It Play in Node.js?
res:is a library wrriten by C langauge,and helps node to manage the asynchronous operations with(Event loop.Thread Pool(fs,crypto)).

3)How Does Node.js Handle Asynchronous Operations Under the Hood?
res:at the first the v8 is written by c++ execute the code that written by js,the bindings is the connected road between js&c/c++
,then the libuv helps node to manage the asynchronous operations with(Event loop.Thread Pool((fs,crypto))).

4)What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
res:the call stack runs for example(console.log(3)),Event Queue such as timer functions(setTimeOut,SetInterval) this timer functions 
is waiting until the time is finished then run,Event Loop is to manage this operations.

5)What is the Node.js Thread Pool and How to Set the Thread Pool Size?
res:is a group of workers to execute and manage the long time operations such as(fs.readFile,crypto),and the default number of threads is 4
and we can set the thread pool size by command (UV_THREADPOOL_SIZE=8 node app.js)

6)How Does Node.js Handle Blocking and Non-Blocking Code Execution؟
res:Handle Blocking stop the main thread until the synchronous operation is finished like(fs.readFile sync),Non-Blocking doesn't stop 
the main thread like(fs.readFile).
*/
//part:2
//1:Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.post("/signUp", async (req, res) => {
  const { email } = req.body;
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  const comparison = usersFile.find((value) => {
    return value.email == email;
  });
  if (comparison) {
    res.status(409).send("the email is already exited");
  } else {
    usersFile.push(req.body);
    await fs.writeFile(usersPath, JSON.stringify(usersFile));
  }
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
//2:Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.patch("/user/:id", async (req, res) => {
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  const id = req.params.id;
  const comparison = usersFile.find((value) => {
    return value.id == id;
  });
  if (comparison == undefined) {
    return res.status(404).send("id is not found");
  }
  if (comparison && req.body.name) {
    comparison.name = req.body.name;
  }
  if (comparison && req.body.age) {
    comparison.age = req.body.age;
  }
  if (comparison && req.body.email) {
    comparison.email = req.body.email;
  }
  await fs.writeFile(usersPath, JSON.stringify(usersFile));
  res.send(`user${req.body} is updated successfully`);
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
//3:Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.patch("/user/:id", async (req, res) => {
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  const id = req.params.id;
  const comparison = usersFile.find((value) => {
    return value.id == id;
  });
  if (comparison == undefined) {
    return res.status(404).send("id is not found");
  }
  if (comparison) {
    const i = usersFile.findIndex((value, index) => {
      return value.id == id;
    });
    console.log(i);
    usersFile.splice(i, 1);
    await fs.writeFile(usersPath, JSON.stringify(usersFile));
  }
  res.send(`user of id ${id} is deleted successfully`);
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
//4:Create an API that gets a user by their name. The name will be provided as a query parameter.
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.get("/user/getByName", async (req, res) => {
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  const queryName = req.query.name;
  console.log(queryName);
  const comparison = usersFile.find((value) => {
    return value.name == queryName;
  });
  if (comparison == undefined) {
   return res.status(404).json("name is not found");
  }
  if (comparison) {
    let position = usersFile.findIndex((value) => {
      return value.name == queryName;
    });
    res.status(200).json(usersFile[position]);
  }
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
//5:Create an API that gets all users from the JSON file.
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.get("/getUser", async (req, res) => {
  res.status(200).sendFile(path.resolve(usersPath));
});
App.listen(3000, () => {
  console.log("the server is running");
});
*/
//6:Create an API that filters users by minimum age
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.get("/user/minimum", async (req, res) => {
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  const minimum_age = req.query.age;
  const comparison = usersFile.filter((value) => {
    return value.age > minimum_age;
  });
  res.status(200).json(comparison);
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
//7:Create an API that gets User by ID
/*
const express = require("express");
const fs = require("node:fs/promises");
const App = express();
const path = require("node:path");
const usersPath = path.join(__dirname, "./users_assigment3_.json");

App.use(express.json());
App.get("/user/:id", async (req, res) => {
  const usersFile = JSON.parse(
    await fs.readFile(usersPath, { encoding: "utf-8" })
  );
  console.log({ usersFile });
  res.status(200).json(
    usersFile.find((value) => {
      return value.id == req.params.id;
    })
  );
});

App.listen(3000, () => {
  console.log("the server is running");
});
*/
