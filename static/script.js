const imageInput = document.getElementById('imageInput');
const fileName = document.getElementById('fileName');
const uploadForm = document.getElementById('uploadForm');
const preview = document.getElementById('preview');
const previewImage = document.getElementById('previewImage');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const colorGrid = document.getElementById('colorGrid');

// Update file name when image is selected
imageInput.addEventListener('change', function(e) {
    if (this.files && this.files[0]) {
        fileName.textContent = this.files[0].name;
        
        // Show preview
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(this.files[0]);
    }
});

// Handle form submission
uploadForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    
    // Hide results and show loading
    results.style.display = 'none';
    loading.style.display = 'block';
    
    try {
        const response = await fetch('/analyze', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displayResults(data.colors);
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        alert('Error analyzing image: ' + error.message);
    } finally {
        loading.style.display = 'none';
    }
});

function displayResults(colors) {
    colorGrid.innerHTML = '';
    
    colors.forEach(color => {
        const card = document.createElement('div');
        card.className = 'color-card';
        
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color.hex;
        swatch.title = 'Click to copy ' + color.hex;
        swatch.addEventListener('click', () => copyToClipboard(color.hex));
        
        const info = document.createElement('div');
        info.className = 'color-info';
        
        const hex = document.createElement('div');
        hex.className = 'color-hex';
        hex.textContent = color.hex;
        
        const rgb = document.createElement('div');
        rgb.className = 'color-rgb';
        rgb.textContent = `RGB(${color.rgb[0]}, ${color.rgb[1]}, ${color.rgb[2]})`;
        
        const percentage = document.createElement('div');
        percentage.className = 'color-percentage';
        percentage.textContent = `${color.percentage}%`;
        
        info.appendChild(hex);
        info.appendChild(rgb);
        info.appendChild(percentage);
        
        card.appendChild(swatch);
        card.appendChild(info);
        
        colorGrid.appendChild(card);
    });
    
    results.style.display = 'block';
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show temporary feedback
        const feedback = document.createElement('div');
        feedback.textContent = 'Copied ' + text + '!';
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4caf50;
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.3);
            z-index: 1000;
        `;
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.remove();
        }, 2000);
    });
}
