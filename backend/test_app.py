import json
import os
import tempfile
import unittest

import app as book_app


SAMPLE_BOOKS = [
    {
        'id': 1,
        'title': 'The Great Gatsby',
        'author': 'F. Scott Fitzgerald',
        'cover': 'https://covers.openlibrary.org/b/id/12749894-L.jpg',
        'rating': 4.2,
        'pages': 180,
        'genre': 'Classic',
        'status': 'read',
    },
    {
        'id': 2,
        'title': 'Dune',
        'author': 'Frank Herbert',
        'cover': 'https://covers.openlibrary.org/b/id/12749901-L.jpg',
        'rating': 4.3,
        'pages': 688,
        'genre': 'Sci-Fi',
        'status': 'want-to-read',
    },
]


class BookApiTestCase(unittest.TestCase):
    def setUp(self):
        self.temp_file = tempfile.NamedTemporaryFile(
            mode='w',
            suffix='.json',
            delete=False,
            encoding='utf-8',
        )
        json.dump({'books': SAMPLE_BOOKS}, self.temp_file)
        self.temp_file.close()

        self.original_data_file = book_app.DATA_FILE
        book_app.DATA_FILE = self.temp_file.name
        book_app.books[:] = book_app.load_books()
        self.client = book_app.app.test_client()

    def tearDown(self):
        book_app.DATA_FILE = self.original_data_file
        if os.path.exists(self.temp_file.name):
            os.remove(self.temp_file.name)
        book_app.books[:] = book_app.load_books()

    def test_get_books_returns_all_books(self):
        response = self.client.get('/api/books')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.get_json()), 2)

    def test_get_books_supports_search_and_genre_filters(self):
        by_query = self.client.get('/api/books?q=herbert')
        self.assertEqual(by_query.status_code, 200)
        self.assertEqual([b['id'] for b in by_query.get_json()], [2])

        by_genre = self.client.get('/api/books?genre=Classic')
        self.assertEqual(by_genre.status_code, 200)
        self.assertEqual([b['id'] for b in by_genre.get_json()], [1])

        combined_empty = self.client.get('/api/books?q=gatsby&genre=Sci-Fi')
        self.assertEqual(combined_empty.status_code, 200)
        self.assertEqual(combined_empty.get_json(), [])

    def test_get_single_book_returns_book(self):
        response = self.client.get('/api/books/1')
        self.assertEqual(response.status_code, 200)
        payload = response.get_json()
        self.assertEqual(payload['id'], 1)
        self.assertEqual(payload['title'], 'The Great Gatsby')
        self.assertEqual(payload['author'], 'F. Scott Fitzgerald')

    def test_get_single_book_not_found(self):
        response = self.client.get('/api/books/999')
        self.assertEqual(response.status_code, 404)
        self.assertEqual(response.get_json(), {'error': 'Book not found'})

    def test_update_book_status_persists_to_file(self):
        response = self.client.put('/api/books/2', json={'status': 'reading'})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()['status'], 'reading')

        reloaded = book_app.load_books()
        updated = next(b for b in reloaded if b['id'] == 2)
        self.assertEqual(updated['status'], 'reading')

    def test_update_book_rejects_invalid_payload_and_status(self):
        bad_json = self.client.put('/api/books/1', data='not-json', content_type='application/json')
        self.assertEqual(bad_json.status_code, 400)

        bad_status = self.client.put('/api/books/1', json={'status': 'archived'})
        self.assertEqual(bad_status.status_code, 400)

        missing = self.client.put('/api/books/999', json={'status': 'read'})
        self.assertEqual(missing.status_code, 404)

    def test_add_and_delete_book_preserves_unique_ids(self):
        delete_response = self.client.delete('/api/books/1')
        self.assertEqual(delete_response.status_code, 200)

        create_response = self.client.post(
            '/api/books',
            json={'title': 'Foundation', 'author': 'Isaac Asimov', 'genre': 'Sci-Fi'},
        )
        self.assertEqual(create_response.status_code, 201)
        self.assertEqual(create_response.get_json()['id'], 3)


if __name__ == '__main__':
    unittest.main()
