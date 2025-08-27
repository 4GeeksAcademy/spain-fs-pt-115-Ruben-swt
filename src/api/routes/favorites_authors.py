from flask import Blueprint,jsonify,request
from flask_cors import CORS
from api.models import User ,Book, Author ,db
from flask_jwt_extended import  get_jwt_identity, jwt_required

favorites_bp= Blueprint("favorites_authors", __name__, url_prefix="/favorites")

CORS(favorites_bp)

@favorites_bp.route("/", methods=["GET"])
@jwt_required()
def get_favorite():
    user_id= get_jwt_identity()
    user = db.session.get(User, int(user_id))
    if not user:
        return jsonify({"msg": "Usuario no encontrado"}), 404


    favo_author =user.serialize()['favorite_author']
    favo_books=user.serialize()['favorite_books']

    return jsonify({'books': favo_books,
                    'author': favo_author}),200

##Author
@favorites_bp.route("/author/<int:author_id>", methods=["POST"])
@jwt_required()
def add_favorite_author( author_id):
    user_id= get_jwt_identity()
    user = db.session.get(User, int(user_id))
    author = db.session.get(Author, author_id)

    if not user or not author:
        return jsonify({"msg": "Usuario o autor no encontrado"}), 404

    if author in user.favo_author:
        return jsonify({"msg": "El autor ya está en favoritos"}), 400

    user.favo_author.append(author)
    db.session.commit()
    return jsonify({"msg": "Autor agregado a favoritos"}), 200

@favorites_bp.route("/author/<int:author_id>", methods=["DELETE"])
@jwt_required()
def delete_favorite_author(author_id):
    user_id= get_jwt_identity()
    user = db.session.get(User, int(user_id))
    author = db.session.get(Author, author_id)

    if not user or not author:
        return jsonify({"msg": "Usuario o autor no encontrado"}), 404

    if author not in user.favo_author:
        return jsonify({"msg": "El autor no está en favoritos"}), 400

    user.favo_author.remove(author)
    db.session.commit()
    return jsonify({"msg": "Autor eliminado de favoritos"}), 200

###Book
@favorites_bp.route("/book/<int:book_id>", methods=["POST"])
@jwt_required()
def add_favorite_book(book_id):
    user_id= get_jwt_identity()
    user = db.session.get(User, int(user_id))
    book = db.session.get(Book, book_id)

    if not user or not book:
        return jsonify({"msg": "Usuario o libro no encontrado"}), 404

    if book in user.favo_book:
        return jsonify({"msg": "El libro ya está en favoritos"}), 400

    user.favo_book.append(book)
    db.session.commit()
    return jsonify({"msg": "Libro agregado a favoritos"}), 200
   
@favorites_bp.route("/book/<int:book_id>", methods=["DELETE"])
@jwt_required()
def delete_favorite_book( book_id):
    user_id= get_jwt_identity()
    user = db.session.get(User, int(user_id))
    book = db.session.get(Book, book_id)

    if not user or not book:
        return jsonify({"msg": "Usuario o libro no encontrado"}), 404

    if book not in user.favo_book:
        return jsonify({"msg": "El libro no está en favoritos"}), 400

    user.favo_book.remove(book)
    db.session.commit()
    return jsonify({"msg": "Libro eliminado de favoritos"}), 200