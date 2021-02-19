const handler = require('./index.js');


const event = {
    "target": "",
    "section": "",
    "user": "",
    "initial": false
  };


  var foo = async () => {
    let response =   await handler.handler(event);
    return response;
  }


  foo().then(res => {
      console.log(res);
  })

