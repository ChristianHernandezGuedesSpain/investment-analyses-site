// script.js

// This array holds all of your investment data.
const myHoldings = [
    { 
        company: 'LEGAL AND GENERAL GROUP', 
        ticker: 'LGEN', 
        sector: 'Ensurance', 
        currency: 'GBP', 
        country: 'UK', 
        purchaseDate: '2024-09-09', // This is the newest date
        purchasePrice: 2.257,
    },
    { 
        company: 'GESTAMP AUTOMOCION', 
        ticker: 'GEST', 
        sector: 'Industrials', 
        currency: 'EUR', 
        country: 'Spain', 
        purchaseDate: '2024-09-09', 
        purchasePrice: 2.555, 
    },
    { 
        company: 'BURBERRY GROUP', 
        ticker: 'BRBY', 
        sector: 'Fashion', 
        currency: 'GBP', 
        country: 'UK', 
        purchaseDate: '2024-09-09', 
        purchasePrice: 5.764, 
    },
    { 
        company: 'KYNDRYL HOLDINGS INC', 
        ticker: 'KD', 
        sector: 'Technology', 
        currency: 'USD', 
        country: 'USA', 
        purchaseDate: '2024-09-09', // This is the oldest date
        purchasePrice: 23.029, 
    },
    { 
        company: 'BMW BAYERISCHE MOTOREN WERKE AG', 
        ticker: 'BMWX', 
        sector: 'Automotive', 
        currency: 'EUR', 
        country: 'Germany', 
        purchaseDate: '2024-09-13', // This is the oldest date
        purchasePrice: 73.26, 
    },
    { 
        company: 'MERCEDES-BENZ GROUP AG', 
        ticker: 'MBG', 
        sector: 'Automotive', 
        currency: 'EUR', 
        country: 'Germany', 
        purchaseDate: '2024-09-16', // This is the oldest date
        purchasePrice: 56.5,
    }
];

/**
 * Renders the data from the `myHoldings` array into the HTML table.
 */
function renderHoldings() {
    // 1. Get the table body element.
    const tableBody = document.querySelector('#holdings-table tbody');

    // 2. Clear any existing content.
    tableBody.innerHTML = ''; 

    // 3. SORT the holdings array from newest to oldest date.
    myHoldings.sort((a, b) => {
        const dateA = new Date(a.purchaseDate);
        const dateB = new Date(b.purchaseDate);
        return dateB - dateA; // This returns a positive value if B is more recent than A, sorting B first.
    });

    // 4. Loop through each item in the now-sorted array and render the table rows.
    myHoldings.forEach(holding => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${holding.company}</td>
            <td>${holding.ticker}</td>
            <td>${holding.sector}</td>
            <td>${holding.currency}</td>
            <td>${holding.country}</td>
            <td>${holding.purchaseDate}</td>
            <td>${holding.purchasePrice.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Call the function to display the data.
renderHoldings();