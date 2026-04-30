//import values from csv file and add to map
const tableData = new Map();

//get table data from file
async function loadCSV() {
    const response = await fetch('https://table-output-and-processing-wamae.netlify.app/table_input.csv');
    const text = await response.text();
    
    const rows = text.split('\n').map(row => row.split(','));
    console.log(rows);
}

loadCSV();

//add all values to display table
//perfom required calculations and add values to output table
console.log("script connected")