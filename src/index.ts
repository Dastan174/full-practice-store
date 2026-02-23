import createApi from "./createApi";

const app = createApi();
const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server is on http://localhost:${PORT}`);
});
