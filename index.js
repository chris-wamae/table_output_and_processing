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
        if(i !== 0)
        {
        tableData.set(e[0],e[1])
        }
    });

    displayAllValues();

    displayProcessedValues();

}

main();

//add all values to display table

function displayAllValues(){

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

function displayProcessedValues(){

    const outputTable = document.querySelector("table.output_table");

    outputTable.append(processValues("+","Alpha",
        parseInt(tableData.get("A5")),
        parseInt(tableData.get("A20"))
    ));

    outputTable.append(processValues("/","Beta",
        parseInt(tableData.get("A15")),
        parseInt(tableData.get("A7"))
    ));
    outputTable.append(processValues("*","Charlie",
        parseInt(tableData.get("A13")),
        parseInt(tableData.get("A12"))
    ));

}

function processValues(operation,name,value1,value2){

    const header = document.createElement("td");
    header.textContent = name;

    const content = document.createElement("td");

    operation == "+" ? content.textContent = (value1 + value2)
    : operation == "/" ? content.textContent = (value1 / value2)
    : operation == "*" ? content.textContent = (value1 * value2)
    : console.log("Invalid operation");

    const row = document.createElement("tr");
    row.append(header);
    row.append(content);

    return row;

}
