import { DBFFile } from 'dbffile';
import path from 'path';
import { fileURLToPath } from 'url';

const DBF_PATH = process.env.DBF_PATH
    || path.join(path.dirname(fileURLToPath(import.meta.url)), 'up04.DBF');

const MONTH = Number(process.env.PLAN_MONTH) || new Date().getMonth() + 1;

const PRODUCTS = [
    ['00.36262', 'Thermion 2 XP50 PRO', 44],
    ['00.36303', 'Thermion 2 XQ35 PRO', 47],
    ['00.36298', 'Thermion 2 LRF XP50 PRO', 46],
    ['00.36308', 'Thermion 2 DUO DXP50', 262],
    ['00.28016', 'Digex C50', 200],
    ['00.36304', 'Thermion 2 XQ50 PRO', 95],
    ['00.36266', 'Thermion 2 XG50', 54],
    ['00.36928', 'Thermion 2 DUO DXP55', 49],
    ['00.36264', 'Thermion 2 LRF XQ50 PRO', 100],
    ['00.36310', 'Thermion 2 LRF XL50', 250],
    ['00.36526', 'Talion XQ38 W', 20],
    ['00.36537', 'Talion XQ35 PRO W', 200],
    ['00.36540', 'Talion XQ35 PRO', 100],
    ['00.36667', 'Axion XM30F', 1200],
    ['00.36671', 'Axion 2 XQ35 PRO', 580],
    ['00.36684', 'Axion 2 LRF XQ35 PRO', 469],
    ['00.35797', 'Forward F455 S', 246],
    ['00.35798', 'Forward FN455 S', 216],
    ['00.28018', 'Digex C50 (940S)', 534],
];

export async function batchRead() {
    const dbf = await DBFFile.open(DBF_PATH);
    const records = await dbf.readRecords(dbf.recordCount);

    const produced = {};
    for (const r of records) {
        if (r.K_S === '403' && r.SO_K === '11' && r.KOL > 0 && r.DT_O?.getMonth() + 1 === MONTH) {
            produced[r.SE_K] = (produced[r.SE_K] || 0) + r.KOL;
        }
    }

    return PRODUCTS.map(([cecode, name, inplan], i) => ({
        name,
        cecode,
        produced: produced[cecode] || 0,
        inplan,
        timestamp: i + 1,
    }));
}