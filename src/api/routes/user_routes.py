
from flask import Blueprint,jsonify,request
from flask_cors import CORS
from api.models import User,db
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
import cloudinary
import cloudinary.uploader
import os

user_bp= Blueprint("users", __name__, url_prefix="/users")

CORS(user_bp)

@user_bp.route("/", methods=["GET"])
@jwt_required()
def get_users():
    users = User.query.all()
    return jsonify([u.serialize()for u in users])

@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_user():
    user_id= get_jwt_identity()
    user= User.query.get(int(user_id))
    if user:
        return jsonify(user.serialize()),200
    return jsonify({"msg":"Usuario no encontrado"}),404

@user_bp.route("/", methods=["POST"])
def post_user():
   
    data =request.get_json()
    username= data.get("username")
    email= data.get("email")
    password= data.get("password")
    
    if not username or not email or not password:
        return jsonify({"msg":"Faltan datos por rellenar"})
    user_is_exist=db.session.execute(db.select(User).where(User.email==email)).scalar_one_or_none()
    if user_is_exist:
        return jsonify({"msg":"Usuario ya existe"}),400

    new_user = User(username= username, email= email, is_active=True)
    new_user.set_password(password)
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"msg":"Usuario creado" })

@user_bp.route("/", methods=["DELETE"])
@jwt_required()
def delete_user():
    user_id= get_jwt_identity()
    user= db.session.get(User,int(user_id))
    if not user :
        return jsonify("Datos no encontrados"),404
    
    db.session.delete(user)
    db.session.commit()
    return jsonify({"msg": "Usuario eliminado correctamente"})

# login del user con con verificacion y token JWT
@user_bp.route("/login", methods=["POST"])
def login_user():
    data= request.get_json()
    email=data.get("email")
    password=data.get("password")

    if not email or not password:
        return jsonify({"msg": "Faltan datos por rellenar 1"}),400
    user=db.session.execute(db.select(User).where(User.email==email)).scalar_one_or_none()
    if user is None:
        return jsonify({"msg": "Faltan datos por rellenar 2"}),400

    if user.check_password(password):
        token= create_access_token(identity= str(user.id))
        return jsonify({"msg": "ok", "token": token}),200
    else :
        return jsonify({"msg": "Faltan datos por rellenar 3"}),400

# cloudinari endpoint
# import cloudinary
# import cloudinary.uploader
@user_bp.route("/upload-img", methods=["POST"])
@jwt_required()
def upload_ing():
    user_id= get_jwt_identity()
    file =request.files.get("file")
    user= db.session.get(User, int(user_id))
    if not file:
        return jsonify({"error": "No se envio el archivo mamaguevo"}), 400
    upload_result = cloudinary.uploader.upload(file)

    user.img= upload_result["secure_url"]

    db.session.commit()
    return jsonify({"msg": "ya esta en la nube", "imageUrl": upload_result["secure_url"]}),200