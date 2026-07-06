const path = require('path');
const dotenv = require('dotenv');
const R2Provider = require('./R2Provider');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), 'config.env') });

let provider = null;

switch (process.env.STORAGE_PROVIDER) {
    case 'r2':
        provider = new R2Provider({ bucket: process.env.R2_BUCKET });
        break;
}

module.exports = provider;