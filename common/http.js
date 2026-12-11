async function listen(app, port) {
  return new Promise((resolve, reject) => {
    // Express 5 also calls this callback when the server fails to start (for
    // example, when the port is already in use), passing the error.
    const listener = app.listen(port, "localhost", function (error) {
      if (error) {
        reject(error);
        return;
      }
      const { port } = listener.address();
      const url = `http://localhost:${port}`;
      resolve({
        url,
        port,
      });
    });
  });
}

class RelativeURL extends URL {
  constructor(input, base = "http://unspecified") {
    super(input, base);
  }
}

export {
  listen,
  RelativeURL,
};
