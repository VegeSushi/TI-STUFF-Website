let data = {};

const dropdown = document.getElementById('dropdown');
const image = document.getElementById('image');
const codeBlock = document.getElementById('code');
const title = document.getElementById('title');
const downloadLink = document.getElementById('download');

// Load JSON
async function loadJSON() {
    const res = await fetch('data.json');
    data = await res.json();

    dropdown.innerHTML = '<option value="">--Select--</option>';

    for (const key in data) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = data[key].title;
        dropdown.appendChild(option);
    }
}

// On selection
dropdown.addEventListener('change', (e) => {
    const selected = e.target.value;

    // Reset
    if (!data[selected]) {
        image.style.display = 'none';
        codeBlock.innerHTML = '';
        title.textContent = '';
        downloadLink.style.display = 'none';
        return;
    }

    const item = data[selected];

    // Title
    title.textContent = item.title;

    // Image
    image.src = item.image;
    image.style.display = 'block';

    // Code display
    codeBlock.innerHTML = item.code;

    // Download link (from URL)
    if (item.file) {
        downloadLink.href = item.file;
        downloadLink.download = ''; // lets browser decide filename
        downloadLink.textContent = 'Download Program';
        downloadLink.style.display = 'block';
    } else {
        downloadLink.style.display = 'none';
    }
});

// Init
loadJSON();