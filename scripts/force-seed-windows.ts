
import { runAllSeeds } from '../server/run-all-seeds';

runAllSeeds()
    .then(() => {
        console.log('✅ Done!');
        process.exit(0);
    })
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });
