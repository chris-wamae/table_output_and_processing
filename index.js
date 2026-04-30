//import values from csv file and add to map
const tableData = new Map();

//get table data from file
async function main() {
    const response = await fetch('https://table-output-and-processing-wamae.netlify.app/table_input.csv');
    const text = await response.text();
    
    const rows = text.split('\n').map(row => row.split(','));
//     const rows = [
//   ['Index #', 'Value'],
//   ['A1', '41'],
//   ['A2', '18'],
//   ['A3', '21'],
//   ['A4', '63'],
//   ['A5', '2'],
//   ['A6', '53'],
//   ['A7', '5'],
//   ['A8', '57'],
//   ['A9', '60'],
//   ['A10', '93'],
//   ['A11', '28'],
//   ['A12', '3'],
//   ['A13', '90'],
//   ['A14', '39'],
//   ['A15', '80'],
//   ['A16', '88'],
//   ['A17', '49'],
//   ['A18', '60'],
//   ['A19', '26'],
//   ['A20', '28']
// ];

    //add the CSV file data to map
    rows.forEach((e,i) => {
        if(!i==0)
        {
        tableData.set(e[0],+e[1])
        }
    });

    addDisplayValues();

}

main();

//add all values to display table
function addDisplayValues(){

    const displayTable = document.querySelector("table.display_table");

    console.log(displayTable);

    tableData.forEach((value,key) => {

        const row = document.createElement("tr");

        const index = document.createElement("td");
        const data = document.createElement("td");

        index.textContent = key;
        data.textContent = value;

        row.append(index);
        row.append(data);

        displayTable.appendChild(row);

    });

}

//perfom required calculations and add values to output table
