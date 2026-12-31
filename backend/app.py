from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FLASK_HOST = os.getenv('FLASK_HOST', '0.0.0.0')
FLASK_PORT = int(os.getenv('FLASK_PORT', 5001))
FLASK_DEBUG = os.getenv('FLASK_DEBUG', 'False').lower() == 'true'
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        'CORS_ORIGINS',
        'http://localhost:8080,http://localhost:5173',
    ).split(',')
    if origin.strip()
]
RAW_DATA_FILE = os.getenv('DATA_FILE', 'books.json')
DATA_FILE = (
    RAW_DATA_FILE
    if os.path.isabs(RAW_DATA_FILE)
    else os.path.join(BASE_DIR, RAW_DATA_FILE)
)
SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
VALID_STATUSES = {'read', 'reading', 'want-to-read'}

app.secret_key = SECRET_KEY

CORS(
    app,
    origins=CORS_ORIGINS,
    methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allow_headers=['Content-Type', 'Authorization', 'Access-Control-Allow-Credentials'],
    supports_credentials=True,
)


def load_books():
    try:
        with open(DATA_FILE, 'r', encoding='utf-8') as file:
            data = json.load(file)
            return data.get('books', [])
    except FileNotFoundError:
        return []


def save_books(books_data):
    with open(DATA_FILE, 'w', encoding='utf-8') as file:
        json.dump({'books': books_data}, file, indent=2)


def find_book_by_id(book_id):
    return next((book for book in books if book['id'] == book_id), None)


def get_next_book_id():
    return max((book['id'] for book in books), default=0) + 1


books = load_books()


@app.route('/api/test', methods=['GET'])
def test_cors():
    return jsonify({'message': 'CORS is working!'})


@app.route('/api/books', methods=['GET'])
def get_books():
    query = request.args.get('q', '').strip().lower()
    genre = request.args.get('genre', '').strip().lower()

    result = books
    if query:
        result = [
            book
            for book in result
            if query in book.get('title', '').lower()
            or query in book.get('author', '').lower()
        ]
    if genre and genre != 'all':
        result = [
            book
            for book in result
            if book.get('genre', '').lower() == genre
        ]

    return jsonify(result)


@app.route('/api/books/<int:book_id>', methods=['GET'])
def get_book(book_id):
    book = find_book_by_id(book_id)
    if book is None:
        return jsonify({'error': 'Book not found'}), 404
    return jsonify(book)


@app.route('/api/books', methods=['POST'])
def add_book():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'Invalid JSON payload'}), 400

    title = str(data.get('title', '')).strip()
    author = str(data.get('author', '')).strip()
    if not title or not author:
        return jsonify({'error': 'Title and author are required'}), 400

    status = data.get('status', 'want-to-read')
    if status not in VALID_STATUSES:
        return jsonify({'error': 'Invalid reading status'}), 400

    book = {
        'id': get_next_book_id(),
        'title': title,
        'author': author,
        'cover': data.get('cover', ''),
        'rating': data.get('rating', 0),
        'pages': data.get('pages', 0),
        'genre': data.get('genre', ''),
        'status': status,
    }
    books.append(book)
    save_books(books)
    return jsonify(book), 201


@app.route('/api/books/<int:book_id>', methods=['PUT'])
def update_book(book_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'Invalid JSON payload'}), 400

    if 'status' in data and data['status'] not in VALID_STATUSES:
        return jsonify({'error': 'Invalid reading status'}), 400

    book = find_book_by_id(book_id)
    if book is None:
        return jsonify({'error': 'Book not found'}), 404

    book['title'] = data.get('title', book['title'])
    book['author'] = data.get('author', book['author'])
    book['cover'] = data.get('cover', book['cover'])
    book['rating'] = data.get('rating', book['rating'])
    book['pages'] = data.get('pages', book['pages'])
    book['genre'] = data.get('genre', book['genre'])
    book['status'] = data.get('status', book['status'])
    save_books(books)
    return jsonify(book)


@app.route('/api/books/<int:book_id>', methods=['DELETE'])
def delete_book(book_id):
    for index, book in enumerate(books):
        if book['id'] == book_id:
            deleted_book = books.pop(index)
            save_books(books)
            return jsonify(deleted_book)
    return jsonify({'error': 'Book not found'}), 404


if __name__ == '__main__':
    print(f'Starting Flask server on http://{FLASK_HOST}:{FLASK_PORT}')
    print('CORS enabled for development')
    print(f'Allowed origins: {CORS_ORIGINS}')
    app.run(debug=FLASK_DEBUG, port=FLASK_PORT, host=FLASK_HOST)
