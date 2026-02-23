import { pool } from "../plugins/pg";
import { apiErrors } from "../utils/apiErrors";

export const getProductsService = async () => {
  const response = await pool.query(`SELECT * FROM products`);

  return response.rows;
};

interface IBody {
  title: string;
  image: string;
  price: number;
  description: string;
}

export const postProductService = async (body: IBody) => {
  const response = await pool.query(
    `
    INSERT INTO products
    (title, price, image, description)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [body.title, body.price, body.image, body.description],
  );

  return response.rows[0];
};

export const getOneProductService = async (id: number) => {
  const response = await pool.query(
    `
    SELECT * FROM products
    WHERE id=$1
    `,
    [id],
  );

  if (!response.rows[0]) {
    throw apiErrors.notFound("Product not found");
  }

  return response.rows[0];
};

export const deleteProductService = async (id: number) => {
  const response = await pool.query(
    `
    DELETE FROM products
    WHERE id=$1
    RETURNING *
    `,
    [id],
  );

  if (!response.rows[0]) {
    throw apiErrors.notFound("ID not found");
  }

  return response.rows[0];
};
