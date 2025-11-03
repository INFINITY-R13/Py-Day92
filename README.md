# Py-Day92
Image Color Palette Generator

A Flask web application that analyzes uploaded images and displays the most common colors found in them.

## Features

- Upload any image file (JPG, PNG, etc.)
- Analyze and extract the most common colors
- Display colors with HEX and RGB values
- Show percentage of each color in the image
- Click to copy color codes to clipboard
- Adjustable number of colors to extract (1-20)
- Responsive design with beautiful gradient UI

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

## Usage

1. Run the Flask application:
```bash
python app.py
```

2. Open your browser and navigate to `http://127.0.0.1:5000`

3. Upload an image and click "Analyze Colors"

4. View the most common colors with their HEX codes, RGB values, and percentages

5. Click on any color swatch to copy its HEX code to clipboard

## How It Works

The application uses PIL (Pillow) to:
1. Load and resize the uploaded image for faster processing
2. Extract all pixel colors from the image
3. Count color frequencies using Python's Counter
4. Return the top N most common colors with their statistics

## Technologies Used

- Flask - Web framework
- Pillow - Image processing
- HTML/CSS/JavaScript - Frontend
- Fetch API - Asynchronous image upload
