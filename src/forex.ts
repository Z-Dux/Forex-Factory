import { FactoryParser } from "./parser";

export class ForexFactory {
  async request(path: string, options?: RequestInit): Promise<Response> {
    const url = `https://forexfactory.com/${path}`;
    const response = await fetch(url, options);
    return response;
  }
  async getNews(): Promise<any> {
    const query = {
      more: "3", // page
      category: "0",
      display_format: "headlines",
      display_items: "15",
      sort_by: "latest",
      sort_period: "12h",
      stream: "false",
    };

    const response = await this.request(
      `news/block/100?${new URLSearchParams(query).toString()}`
    );
    const data = await response.json();
    return data;
  }
}

const forex = new ForexFactory();
const news = await forex.getNews();
//const parsedNews = await FactoryParser.parseNews(news);
console.log(news.items.length);