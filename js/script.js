

const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=RWELBt4TbnIkrIbuldZJBdIu68yw0Q6c&q=rats&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips"


// Select elements
const gifContainer = document.getElementById('gif-container');
const fetchButton = document.querySelector('button');     // the "Fetch a GIF" button
const searchInput = document.getElementById('search-input');   // the search box

// Main function to fetch GIFs
async function fetchGifs(searchTerm = 'dogs') {
    try {
        // Clear previous GIFs
        gifContainer.innerHTML = '<p>Loading GIFs...</p>';

        // Build the URL with the search term
        const url = `https://api.giphy.com/v1/gifs/search?api_key=RWELBt4TbnIkrIbuldZJBdIu68yw0Q6c&q=${searchTerm}&limit=20`;

        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Clear loading message
        gifContainer.innerHTML = '';

        if (data.data.length === 0) {
            gifContainer.innerHTML = '<p>No GIFs found. Try a different search.</p>';
            return;
        }

        // Display each GIF
        data.data.forEach(gif => {
            const imgUrl = gif.images.original.url;
            gifContainer.innerHTML += `
                <img src="${imgUrl}" 
                     class="col-3 mb-3" 
                     alt="GIF">
            `;
        });

    } catch (error) {
        console.error('Error fetching GIFs:', error);
        gifContainer.innerHTML = `<p style="color: red;">Error loading GIFs. Please check your API key and console.</p>`;
    }
}

// Button click handler
fetchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm === '') {
        fetchGifs('dogs');        // default search if input is empty
    } else {
        fetchGifs(searchTerm);
    }
});

// Optional: Allow pressing Enter in the input field
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchButton.click();
    }
});