const { PDFParse } = require('pdf-parse');

async function run() {
  const parser = new PDFParse({ url: 'c:/Users/gibgib/Work/Diaz_CV.pdf' });
  const result = await parser.getText();
  console.log(result.text);
  await parser.destroy();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
