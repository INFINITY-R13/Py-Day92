from flask import Flask, render_template, request, jsonify
from PIL import Image
import io
import base64
from collections import Counter

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size


def get_top_colors(image, num_colors=10):
    """Extract the most common colors from an image."""
    # Resize image for faster processing
    img = image.copy()
    img.thumbnail((200, 200))
    
    # Convert to RGB if necessary
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Get all pixels
    pixels = list(img.getdata())
    
    # Count color frequencies
    color_counts = Counter(pixels)
    
    # Get top colors
    top_colors = color_counts.most_common(num_colors)
    
    # Format results
    results = []
    total_pixels = len(pixels)
    for color, count in top_colors:
        percentage = (count / total_pixels) * 100
        hex_color = '#{:02x}{:02x}{:02x}'.format(*color)
        results.append({
            'rgb': color,
            'hex': hex_color,
            'count': count,
            'percentage': round(percentage, 2)
        })
    
    return results


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/analyze', methods=['POST'])
def analyze():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    
    file = request.files['image']
    
    if file.filename == '':
        return jsonify({'error': 'No image selected'}), 400
    
    try:
        # Read and process image
        image = Image.open(file.stream)
        
        # Get top colors
        num_colors = int(request.form.get('num_colors', 10))
        colors = get_top_colors(image, num_colors)
        
        return jsonify({'colors': colors})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)
