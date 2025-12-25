const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

async function fetchPosts() {
  await sleep(2000); // simulate slow network
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default fetchPosts;
