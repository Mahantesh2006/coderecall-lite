import { GROUP_1_ENRICHMENTS } from './group1';
import * as fs from 'fs';

fs.writeFileSync('./scripts/gfg_enrichment/group1_data.json', JSON.stringify(GROUP_1_ENRICHMENTS, null, 2));
console.log('Exported group 1 JSON with', Object.keys(GROUP_1_ENRICHMENTS).length, 'problems.');
