let url = "https://api.rootnet.in/covid19-in/stats/latest";

// API se aane wala data store karne ke liye
let allData = [];

// for Fetch Data from API

function getData() {

// Loading message show karne ke liye
    document.getElementById("loading").innerHTML = "Loading Data...";

// Purana error message clear karne ke liye
    document.getElementById("error").innerHTML = "";

// API ko request bhejne ke liye
    fetch(url)

    .then(function(response) {

// Check karne ke liye API response sahi hai ya nahi
        if (!response.ok) {
            throw new Error("Something went wrong!");
        }

// JSON data ko JavaScript object mein convert karne ke liye
        return response.json();

    }, function(error) {

// API request fail hone par error show karne ke liye
        document.getElementById("error").innerHTML =
            "Data Load Nahi Hua! " + error.message;

        document.getElementById("loading").innerHTML = "";

        return null;
    })

    .then(function(result) {

// Agar API request fail hui toh function stop karne ke liye
        if (result === null) {
            return;
        }

// State-wise data check karne ke liye
        if (!result.data || !Array.isArray(result.data.regional)) {

            document.getElementById("error").innerHTML =
                "State-wise data nahi mila!";

            document.getElementById("loading").innerHTML = "";

            return;
        }

// State-wise data nikalne ke liye
        allData = result.data.regional;

// Table mein data show karne ke liye function call
        displayData(allData);

// Loading message hide karne ke liye
        document.getElementById("loading").innerHTML = "";

    }, function(error) {

// JSON ya response processing error handle karne ke liye
        document.getElementById("error").innerHTML =
            "Data Load Nahi Hua! " + error.message;

        document.getElementById("loading").innerHTML = "";
    });
}

// For displaying data in table
function displayData(data) {

// Table body ko select karne ke liye
    let table = document.getElementById("tableData");

// Purana data clear karne ke liye
    table.innerHTML = "";

 // Serial number count karne ke liye variable
    let count = 1;

// Ek-ek state ko access karne ke liye loop
    data.forEach(function(item) {

// State ki details nikalne ke liye
        let sno = count;
        let stateName = item.loc || "Unknown";
        let indianPatients = item.confirmedCasesIndian || 0;
        let foreignPatients = item.confirmedCasesForeign || 0;
        let recoveredPatients = item.discharged || 0;
        let deathsPatients = item.deaths || 0;
        let totalCases = item.totalConfirmed || (indianPatients + foreignPatients);

    // Table ka row create karne ke liye
        table.innerHTML += `
            <tr>
            <td>${sno}</td>
            <td>${stateName}</td>
            <td>${indianPatients}</td>
            <td>${foreignPatients}</td>
            <td>${recoveredPatients}</td>
            <td>${deathsPatients}</td>
            <td>${totalCases}</td>
            </tr>
        `;

// Serial number increase karne ke liye
        count++;
    });

// Total states show karne ke liye
    document.getElementById("total").innerHTML = data.length;
}


// Search function state se related data ko filter karne ke liye
function searchData() {

// Search box ki value ko lower case mein convert karne ke liye
    let search = document.getElementById("search").value.toLowerCase().trim();

// Matching state search karne ke liye filter function
    let filterData = allData.filter(function(item) {
        return (item.loc || "").toLowerCase().includes(search);
    });

// Filtered data table mein show karne ke liye
    displayData(filterData);
}

// Search box par event lagane ke liye
document.getElementById("search").addEventListener("input", searchData);

// API function call karne ke liye
getData();
