import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://webmavien.com';
const HOST = 'webmavien.com';
const KEY = 'e4f8a9c2b1d7403e9a5f6c8d2b1e4a7c';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

const blogsPath = path.join(process.cwd(), 'src', 'data', 'blogs.json');
const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));

const urls = [
  `${SITE_URL}/`,
  `${SITE_URL}/about`,
  `${SITE_URL}/about/muhammad-ahmad`,
  `${SITE_URL}/services`,
  `${SITE_URL}/services/mvp-development`,
  `${SITE_URL}/services/bubble-io-development`,
  `${SITE_URL}/services/custom-crm-development`,
  `${SITE_URL}/services/ai-integration-automation`,
  `${SITE_URL}/services/custom-ecommerce-development`,
  `${SITE_URL}/services/two-sided-marketplace-development`,
  `${SITE_URL}/services/react-nextjs-development`,
  `${SITE_URL}/services/stripe-payment-wallet-integration`,
  `${SITE_URL}/process`,
  `${SITE_URL}/casestudies`,
  `${SITE_URL}/casestudies/campuna`,
  `${SITE_URL}/casestudies/fintalio`,
  `${SITE_URL}/casestudies/fivup-ai`,
  `${SITE_URL}/casestudies/pure-clay`,
  `${SITE_URL}/casestudies/zola`,
  `${SITE_URL}/casestudies/united-mercy`,
  `${SITE_URL}/casestudies/cvb-office`,
  `${SITE_URL}/casestudies/cvb-insurance`,
  `${SITE_URL}/blog`,
  `${SITE_URL}/contact`,
  ...blogs.map((b) => `${SITE_URL}/blog/${b.slug}`),
];

async function main() {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
  });
  console.log('IndexNow status:', res.status, res.statusText);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
  console.log(`Submitted ${urls.length} URLs to IndexNow.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
