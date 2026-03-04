"""
Valentine's Website - Flask Server for Render Deployment
Simple static file server using Flask
"""

from flask import Flask, render_template, send_from_directory
import os

app = Flask(__name__, 
            static_folder='.',
            static_url_path='',
            template_folder='.')

# Set environment
ENV = os.getenv('FLASK_ENV', 'production')
PORT = int(os.getenv('PORT', 5000))


@app.route('/')
def index():
    """Serve the main index.html file"""
    return send_from_directory('.', 'index.html')


@app.route('/<path:path>')
def serve_static(path):
    """Serve static files (CSS, JS, images, audio)"""
    if os.path.isfile(path):
        return send_from_directory('.', path)
    return send_from_directory('.', 'index.html')


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors by serving index.html (for SPA routing)"""
    return send_from_directory('.', 'index.html'), 200


if __name__ == '__main__':
    # For local development
    app.run(
        host='0.0.0.0',
        port=PORT,
        debug=(ENV == 'development')
    )
