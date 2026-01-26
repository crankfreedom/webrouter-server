import { Request, RequestWithRetry } from '../utils/request.ts';
import moment from 'moment';
import * as cheerio from "cheerio";
import newsConfig from '../config/news.ts';
// import { writeString, readObject } from '../database/index.ts';

/*
国家航天局
    1. 信息发布-> 要闻动态
    2. 信息发布-> 政策公告
    3. 信息发布-> 国际合作
    3. 信息发布-> 国际航天
*/

class CnsaTask {
    private static instance: CnsaTask;
    private $: any;
    private links: { title: string, url: string }[] = [];
    constructor() {
        if (CnsaTask.instance) return CnsaTask.instance;
        CnsaTask.instance = this;
        this.$ = null;
        this.links = [];
    }
    public async run() {
        // 获取链接
        console.log('获取链接...')
        await this.queryLinks()
        console.log(`success 获取链接完成... 共 ${this.links.length} 个`);
        // 获取要闻动态
        await this.getNews()
        console.log('success 获取要闻动态完成...')
    }

    private async queryLinks() {
        const url = '/'
        const response: any = await RequestWithRetry({ baseURL: newsConfig.cnsa.host, url, method: 'GET', responseType: 'text' })
        const htmlString: string = response?.data || '';
        this.$ = cheerio.load(htmlString);
        this.links = [];
        this.$('.pcsy .w1600 .subnav a[class="subnav_a"]').each((i: number, el: any) => {
            this.links.push({ title: this.$(el).text().trim(), url: this.$(el).attr("href") || '', })
        });
        this.$ = null;
    }

    private async getNews() {
        let url = this.links.find(item => item.title === '要闻动态')?.url || '';
        if (!url) return;
        url = `${newsConfig.cnsa.host}/${url}`
        const response: any = await RequestWithRetry({ baseURL: newsConfig.cnsa.host, url, method: 'GET', responseType: 'text' })
        const htmlString: string = response?.data || '';
        this.$ = cheerio.load(htmlString);
        const newsList: { date: string, title: string, content: string }[] = [];
        this.$('.cont_ulR .cont_list_li > a > div').each((i: number, el: any) => {
            console.log('i', i)
            const date = this.$(el).find('.ejlist_cont_tit > span.ejlist_cont_tit_rq').text().trim();
            const title = this.$(el).find('.ejlist_cont_tit.m').text().trim();
            const content = this.$(el).find('.ejlist_cont_wz.m').text().trim();
            newsList.push({ date, title, content });
        });
        console.log('newsList', newsList)
        const name = `/cnsa/${moment().format('YYYY-MM-DD')}.ts`;
        //    const data = readObject(name)
        console.log('newsList', newsList)
        // writeString(name, JSON.stringify(newsList, null, 2))
        this.$ = null;
    }
}


export async function workerCnsa() {
    console.log('正在查询ansa...')
    const task = new CnsaTask();
    task.run();
}
