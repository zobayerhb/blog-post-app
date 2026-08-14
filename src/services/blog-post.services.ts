import { env } from "@/env";

/*
    SSG => 
    ISR => 
    SSR => 
 */

interface GetBlogParams {
  isFeatured?: boolean;
  search?: string;
}
interface ServiceOptions {
  cache?: RequestCache;
  invalidated?: number;
}

const API_URL = env.API_URL;

export const blogPostServices = {
  getAllBlogPost: async (params?: GetBlogParams, options?: ServiceOptions) => {
    try {
      const url = new URL(`${API_URL}/posts`);

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            url.searchParams.append(key, value);
          }
        });
      }

      const config: RequestInit = {};

      if (options?.cache) {
        config.cache = options.cache;
      }

      if (options?.invalidated) {
        config.next = { revalidate: options.invalidated };
      }

      const data = await fetch(url.toString());
      const res = await data.json();

      return { data: res, error: null };
    } catch (err) {
      return { data: null, err: { message: "Something went wrong!" } };
    }
  },

  getBlogPostDetails: async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/posts/${id}`);

      const data = await response.json();
      return { data: data, error: null };
    } catch (err) {
      return { data: null, error: { message: "Something went wrong" } };
    }
  },
};
