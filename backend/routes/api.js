const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');

// 路演时刻数据接口
router.get('/financing', async (req, res) => {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.dyly.com/', { waitUntil: 'networkidle2' });

    // 等待融资事件表格加载
    console.log('开始等待融资事件表格加载...');
    await page.waitForSelector('.financingEvent .border-item .el-table', { timeout: 30000 })
      .then(() => console.log('融资事件表格加载成功'))
      .catch(e => console.error('表格加载失败:', e));
    
    // 重试机制(3次)
    let retries = 3;
    let data = [];
    
    while(retries > 0) {
      console.log(`开始第${4-retries}次数据抓取尝试...`);
      try {
        data = await page.evaluate(() => {
          const tbody = document.querySelector('.financingEvent .border-item .el-table .el-table__body-wrapper.is-scrolling-none tbody');
          console.log('tbody元素:', tbody ? '存在' : '不存在');
          if (!tbody) return [];
          
          const rows = Array.from(tbody.querySelectorAll('tr'));
          console.log(`找到${rows.length}行数据`);
          
          return rows.map((row, index) => {
            const cells = row.querySelectorAll('td');
            console.log(`第${index+1}行有${cells.length}个单元格`);
            if (cells.length < 6) return null;
            
            const result = {
              project: cells[0]?.querySelector('.name-text')?.textContent.trim() || '未获取',
              region: cells[1]?.textContent.trim() || '未获取',
              round: cells[2]?.textContent.trim() || '未获取',
              amount: cells[3]?.textContent.trim() || '未获取',
              investors: Array.from(cells[4]?.querySelectorAll('.investor a') || [])
                .map(a => a.textContent.trim()).filter(Boolean).join('、') || '未披露',
              date: cells[5]?.textContent.trim() || '未获取'
            };
            
            console.log(`第${index+1}行解析结果:`, JSON.stringify(result));
            return result;
          }).filter(Boolean);
        });
        
        console.log(`本次尝试获取到${data.length}条有效数据`);
        if (data.length > 0) {
          console.log('数据抓取成功，结束重试');
          break;
        }
      } catch (e) {
        console.log(`数据抓取失败，剩余重试次数: ${retries-1}`, e);
      }
      retries--;
      await new Promise(resolve => setTimeout(resolve, 2000)); // 2秒间隔
    }
    
    console.log('最终获取数据:', JSON.stringify(data, null, 2));

    res.json(data);
  } catch (error) {
    console.error('爬取数据失败:', error);
    res.status(500).json({ error: '获取融资数据失败', details: error.message });
  } finally {
    if (browser) await browser.close();
  }
});

// 投中网机构数据接口
router.get('/institution', async (req, res) => {
  try {
    const axios = require('axios');
    const cheerio = require('cheerio');

    // 爬取投中网新闻数据
    const response = await axios.get('https://www.chinaventure.com.cn/');
    const $ = cheerio.load(response.data);
    const newsData = [];

    // 提取新闻数据
    $('#index_newstab_article01 li').each((index, element) => {
      const $li = $(element);
      const $a = $li.find('a');
      const $h1 = $a.find('h1');
      const $h2 = $a.find('h2');
      const $p = $a.find('p');

      newsData.push({
        id: index + 1,
        title: $h1.text().trim(),
        subtitle: $h2.text().trim(),
        link: 'https://www.chinaventure.com.cn' + $a.attr('href'),
        image: $a.find('img').attr('src'),
        source: $p.find('span').first().text().trim(),
        time: $p.find('span').last().text().trim()
      });
    });

    res.json(newsData);
  } catch (error) {
    res.status(500).json({ error: '获取机构数据失败' });
  }
});

// Crunchbase 海外数据接口
router.get('/overseas', async (req, res) => {
  try {
    const axios = require('axios');
    const cheerio = require('cheerio');

    // 爬取 Crunchbase 新闻数据
    const response = await axios.get('https://news.crunchbase.com/');
    const $ = cheerio.load(response.data);
    const newsData = [];

    // 提取新闻标题和链接
    $('h2 a').each((index, element) => {
      newsData.push({
        id: index + 1,
        title: $(element).text().trim(),
        link: $(element).attr('href')
      });
    });
    res.json(newsData);
  } catch (error) {
    console.error('爬取数据失败:', error);
    res.status(500).json({ error: '获取海外数据失败' });
  }
});


module.exports = router;