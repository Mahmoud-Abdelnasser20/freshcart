"use server";

import axios, { AxiosRequestConfig } from "axios";
import { BrandResponse, SingleBrandResponse } from "../types/brands.types";

export async function getAllBrands(): Promise<BrandResponse> {
  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/brands",
      method: "GET",
    };

    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function getBrandById({
  id,
}: {
  id: string;
}): Promise<SingleBrandResponse> {
  try {
    const options = {
      url: `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      method: "GET",
    };
    const { data } = await axios.request(options);
    console.log(data);
    return data;
  } catch (error) {
    throw error;
  }
}
