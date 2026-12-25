exports.handler = async (event) => {
  const name = (event.queryStringParameters && event.queryStringParameters.name) || 'world';
  return { statusCode: 200, headers: { 'content-type': 'text/plain' }, body: 'marker-v2 hello ' + name };
};
