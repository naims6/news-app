// const BASE_URL = process.env.BASE_URL;
// const NEWS_API_KEY = process.env.NEWS_API_KEY;

export const newsApi = {
  async getTopHeadlines(category: string, source: string) {
    try {
      const res = await fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=68a3d1ad73f64c4899621adc16541e60`,
      );

      if (!res.ok) {
        throw new Error("Error Occured in fetcing");
      }
      const data = await res.json();
      return data;
    } catch {
      console.log("Error fetching news");
    }
  },
};
