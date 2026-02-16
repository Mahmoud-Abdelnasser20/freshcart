"use server";

import axios, { AxiosRequestConfig } from "axios";
import { CategoriesResponse, SingleCategoryResponse } from "../types/Category.types";

export async function getAllCategories(): Promise<CategoriesResponse> {
  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/categories",
      method: "GET",
    };

    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function getCategoryById({
  id,
}: {
  id: string;
}): Promise<SingleCategoryResponse> {
  const options = {
    url: `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    method: "GET",
  };
  const { data } = await axios.request(options);
  return data;
}
