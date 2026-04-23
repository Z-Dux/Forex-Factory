import * as cheerio from "cheerio"
export class FactoryParser {
    static async parseNews(data: string): Promise<any> {
        // uses cheerio to get certain element
        const $ = cheerio.load(data);
        const newsItems: any[] = [];
        $('.news-block__item').each((index, element) => {
            const title = $(element).find('.news-block__title').text().trim();
            const url = $(element).find('.news-block__title a').attr('href');
            const detailsElement = $(element).find('.news-block__details')
            const time = detailsElement.find('span').text().trim();
            //const lastSpanTitle = spanElements.last().text().trim();
            
            newsItems.push({ title, url, time });
        });
        return newsItems;
    }
}