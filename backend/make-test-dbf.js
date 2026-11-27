import { DBFFile } from 'dbffile';
import fs from 'fs';

const OUT = './up04.DBF';
if (fs.existsSync(OUT)) {
    console.log(OUT + ' already created, remove it first');
    process.exit(0);
}

const codes = [
    '00.36262', '00.36303', '00.36298', '00.36308', '00.28016', '00.36304',
    '00.36266', '00.36928', '00.36264', '00.36310', '00.36526', '00.36537',
    '00.36540', '00.36667', '00.36671', '00.36684', '00.35797', '00.35798',
    '00.28018',
];

const dbf = await DBFFile.create(OUT, [
    { name: 'DT_O', type: 'D', size: 8 },
    { name: 'SE_K', type: 'C', size: 10 },
    { name: 'K_S', type: 'C', size: 3 },
    { name: 'SO_K', type: 'C', size: 2 },
    { name: 'KOL', type: 'N', size: 8, decimalPlaces: 0 },
]);

const records = [];
for (const code of codes) {
    for (let i = 0; i < 10; i++) {
        records.push({
            DT_O: new Date(new Date().getFullYear(), new Date().getMonth(), 1 + Math.floor(Math.random() * 26)),
            SE_K: code,
            K_S: '403',
            SO_K: '11',
            KOL: 1 + Math.floor(Math.random() * 15),
        });
    }
}

records.push({ DT_O: new Date(2026, 8, 5), SE_K: '00.36262', K_S: '403', SO_K: '11', KOL: 99 });
records.push({ DT_O: new Date(2026, 9, 5), SE_K: '00.36262', K_S: '100', SO_K: '11', KOL: 99 });

await dbf.appendRecords(records);
console.log('Created ' + OUT + ', records: ' + records.length);